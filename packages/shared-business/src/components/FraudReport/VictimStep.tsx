import { Option } from "@bloodyowl/boxed";
import { Box } from "@swan-io/lake/src/components/Box";
import { LakeAlert } from "@swan-io/lake/src/components/LakeAlert";
import { LakeButton } from "@swan-io/lake/src/components/LakeButton";
import { LakeLabel } from "@swan-io/lake/src/components/LakeLabel";
import { LakeSelect } from "@swan-io/lake/src/components/LakeSelect";
import { LakeText } from "@swan-io/lake/src/components/LakeText";
import { InformationTooltip } from "@swan-io/lake/src/components/LakeTooltip";
import { RadioGroup } from "@swan-io/lake/src/components/RadioGroup";
import { Space } from "@swan-io/lake/src/components/Space";
import { Tile } from "@swan-io/lake/src/components/Tile";
import { colors } from "@swan-io/lake/src/constants/design";
import { isNotNullish, isNullishOrEmpty } from "@swan-io/lake/src/utils/nullish";
import { useEffect, useRef, useState } from "react";
import { View } from "react-native";
import type { FraudReportTransaction } from "../../utils/fraudReport/types";
import {
  FraudReportAccountMembership,
  getInitialVictimChoice,
  getOtherAccountMemberships,
  getSelectedAccountMembershipId,
  getVictimAccountMembershipId,
  getVictimChange,
  VictimAnswer,
} from "../../utils/fraudReport/victim";
import { formatNestedMessage, t } from "../../utils/i18n";
import { ConfirmModal } from "../ConfirmModal";
import {
  FraudReportFooter,
  FraudReportStepProps,
  useFraudReportSmallLayout,
} from "./FraudReportLayout";

type Props = FraudReportStepProps<"victimAccountMembershipId"> & {
  transactions: FraudReportTransaction[];
  currentAccountMembership: Option<FraudReportAccountMembership>;
  canReportForOthers: boolean;
  accountMemberships: FraudReportAccountMembership[];
  accountMembershipsLoadFailed?: boolean;
  onRetryAccountMemberships?: () => void;
};

export const VictimStep = ({
  currentAccountMembership,
  canReportForOthers,
  accountMemberships,
  accountMembershipsLoadFailed = false,
  onRetryAccountMemberships,
  transactions,
  values,
  onNext,
}: Props) => {
  const small = useFraudReportSmallLayout();
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [showErrors, setShowErrors] = useState(false);
  const answerRef = useRef<View>(null);
  const memberRef = useRef<View>(null);
  const loadFailedRef = useRef(accountMembershipsLoadFailed);
  const listedMemberships = accountMembershipsLoadFailed ? [] : accountMemberships;

  const [choice, setChoice] = useState(() =>
    getInitialVictimChoice({
      currentAccountMembership,
      victimAccountMembershipId: values.victimAccountMembershipId,
    }),
  );

  const selectedId = getSelectedAccountMembershipId({
    currentAccountMembership,
    accountMemberships: listedMemberships,
    choice,
  });

  const victim = getVictimAccountMembershipId({
    currentAccountMembership,
    accountMemberships: listedMemberships,
    canReportForOthers,
    choice,
  });

  useEffect(() => {
    const focusFellToPage =
      document.activeElement == null || document.activeElement === document.body;

    if (loadFailedRef.current !== accountMembershipsLoadFailed && focusFellToPage) {
      memberRef.current?.focus();
    }

    loadFailedRef.current = accountMembershipsLoadFailed;
  }, [accountMembershipsLoadFailed]);

  const reportsForThemselvesOnly = currentAccountMembership.isSome() && !canReportForOthers;

  const answerError =
    showErrors && choice.answer.isNone() ? t("fraudReport.victim.forYourselfRequired") : undefined;

  const memberError =
    showErrors && selectedId.isNone() ? t("fraudReport.victim.memberRequired") : undefined;

  const answerItems: { name: string; value: VictimAnswer }[] = [
    { name: t("common.yes"), value: "Myself" },
    { name: t("common.no"), value: "SomeoneElse" },
  ];

  const memberItems = getOtherAccountMemberships({
    currentAccountMembership,
    accountMemberships: listedMemberships,
  }).map(({ id, name, phoneNumber }) => ({
    name,
    value: id,
    phoneNumber,
    searchTerms: isNullishOrEmpty(phoneNumber)
      ? undefined
      : [phoneNumber, phoneNumber.replace(/\s/g, "")],
  }));

  const memberPicker = accountMembershipsLoadFailed ? (
    <View ref={memberRef} role="alert" tabIndex={-1}>
      <LakeAlert variant="error" title={t("fraudReport.victim.membersLoadError")}>
        {isNotNullish(onRetryAccountMemberships) ? (
          <Box alignItems="start">
            <LakeButton
              size="small"
              mode="secondary"
              color="gray"
              onPress={() => {
                setShowErrors(false);
                onRetryAccountMemberships();
              }}
            >
              {t("fraudReport.victim.tryAgain")}
            </LakeButton>
          </Box>
        ) : null}
      </LakeAlert>
    </View>
  ) : (
    <LakeLabel
      label={t("fraudReport.victim.memberLabel")}
      help={
        small || currentAccountMembership.isNone() ? undefined : (
          <InformationTooltip text={t("fraudReport.victim.memberHelp")} focusable={true} />
        )
      }
      render={id => (
        <LakeSelect
          ref={memberRef}
          id={id}
          items={memberItems}
          hasSearch={true}
          searchPlaceholder={t("fraudReport.victim.searchMember")}
          renderItem={(item, isSelected) => (
            <Box direction="column">
              <LakeText color={isSelected ? colors.gray[800] : colors.gray[900]} numberOfLines={1}>
                {item.name}
              </LakeText>

              {isNullishOrEmpty(item.phoneNumber) ? null : (
                <LakeText variant="smallRegular" color={colors.gray[600]}>
                  {item.phoneNumber}
                </LakeText>
              )}
            </Box>
          )}
          value={selectedId.toUndefined()}
          error={memberError}
          onValueChange={value =>
            setChoice(previous => ({ ...previous, selectedId: Option.Some(value) }))
          }
        />
      )}
    />
  );

  return (
    <>
      <Tile
        title={
          reportsForThemselvesOnly
            ? t("fraudReport.victim.confirmTitle")
            : t("fraudReport.victim.title")
        }
        description={t("fraudReport.victim.description")}
      >
        {currentAccountMembership.match({
          None: () => memberPicker,
          Some: current =>
            reportsForThemselvesOnly ? (
              <LakeLabel
                type="view"
                label={t("fraudReport.victim.yourselfLabel")}
                help={
                  small ? undefined : (
                    <InformationTooltip
                      text={t("fraudReport.victim.yourselfHelp")}
                      focusable={true}
                    />
                  )
                }
                render={() => <LakeText color={colors.gray[900]}>{current.name}</LakeText>}
              />
            ) : (
              <>
                <LakeLabel
                  type="radioGroup"
                  label={t("fraudReport.victim.forYourself")}
                  render={() => (
                    <RadioGroup
                      ref={answerRef}
                      direction={small ? "column" : "row"}
                      items={answerItems}
                      error={answerError}
                      value={choice.answer.toUndefined()}
                      onValueChange={answer => {
                        setShowErrors(false);
                        setChoice(previous => ({ ...previous, answer: Option.Some(answer) }));
                      }}
                    />
                  )}
                />

                {choice.answer.toUndefined() === "Myself" ? (
                  <>
                    <Space height={16} />

                    <LakeText variant="medium" color={colors.gray[700]}>
                      {formatNestedMessage("fraudReport.victim.reportingFor", {
                        name: current.name,
                        highlight: chunks => (
                          <LakeText variant="medium" color={colors.current[500]}>
                            {chunks}
                          </LakeText>
                        ),
                      })}
                    </LakeText>
                  </>
                ) : null}

                {choice.answer.toUndefined() === "SomeoneElse" ? memberPicker : null}
              </>
            ),
        })}
      </Tile>

      <FraudReportFooter
        onNext={() => {
          setShowErrors(true);

          victim.match({
            None: () => (memberRef.current ?? answerRef.current)?.focus(),
            Some: victimAccountMembershipId => {
              const { removed } = getVictimChange({
                transactions,
                previousVictimAccountMembershipId: values.victimAccountMembershipId,
                victimAccountMembershipId,
              });

              if (removed.length > 0) {
                setConfirmVisible(true);
              } else {
                onNext({ victimAccountMembershipId });
              }
            },
          });
        }}
      />

      <ConfirmModal
        visible={confirmVisible}
        icon="warning-regular"
        color="warning"
        title={t("fraudReport.victim.changeTitle")}
        message={
          transactions.some(({ rail }) => rail === "Transfer")
            ? t("fraudReport.victim.changeMessage")
            : t("fraudReport.victim.changeMessageCardsOnly")
        }
        confirmText={t("fraudReport.victim.changeConfirm")}
        onCancel={() => {
          setConfirmVisible(false);
          setShowErrors(false);
          setChoice(
            getInitialVictimChoice({
              currentAccountMembership,
              victimAccountMembershipId: values.victimAccountMembershipId,
            }),
          );
        }}
        onConfirm={() => {
          setConfirmVisible(false);
          victim.tapSome(victimAccountMembershipId => onNext({ victimAccountMembershipId }));
        }}
      />
    </>
  );
};
