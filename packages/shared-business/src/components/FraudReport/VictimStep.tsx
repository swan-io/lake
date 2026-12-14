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
import { colors, radii, spacings } from "@swan-io/lake/src/constants/design";
import { isNotNullish, isNullishOrEmpty } from "@swan-io/lake/src/utils/nullish";
import { useEffect, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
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
import { t } from "../../utils/i18n";
import { ConfirmModal } from "../ConfirmModal";
import {
  FraudReportFooter,
  FraudReportStepProps,
  useFraudReportSmallLayout,
} from "./FraudReportLayout";

const styles = StyleSheet.create({
  reportingFor: {
    flexDirection: "row",
    alignItems: "center",
    height: 40,
    paddingHorizontal: spacings[16],
    borderRadius: radii[6],
    borderWidth: 1,
    borderColor: colors.gray[50],
    backgroundColor: colors.gray[50],
  },
  name: {
    flexShrink: 0,
    maxWidth: "100%",
  },
  email: {
    flexShrink: 1,
    fontStyle: "italic",
  },
});

const NameAndEmail = ({
  name,
  email,
  nameColor = colors.gray[900],
}: {
  name: string;
  email?: string;
  nameColor?: string;
}) => (
  <>
    <LakeText color={nameColor} numberOfLines={1} style={styles.name}>
      {name}
    </LakeText>

    {isNullishOrEmpty(email) ? null : (
      <>
        <Space width={8} />

        <LakeText
          variant="smallRegular"
          color={colors.gray[600]}
          numberOfLines={1}
          style={styles.email}
        >
          {email}
        </LakeText>
      </>
    )}
  </>
);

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

  const memberError =
    showErrors && selectedId.isNone() ? t("fraudReport.victim.memberRequired") : undefined;

  const answerItems: { name: string; value: VictimAnswer }[] = [
    { name: t("common.yes"), value: "Myself" },
    { name: t("common.no"), value: "SomeoneElse" },
  ];

  const memberItems = getOtherAccountMemberships({
    currentAccountMembership,
    accountMemberships: listedMemberships,
  }).map(({ id, name, email }) => ({
    name,
    value: id,
    email,
    searchTerms: isNullishOrEmpty(email) ? undefined : [email],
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
          <InformationTooltip
            text={t("fraudReport.victim.memberHelp")}
            focusable={true}
            width={180}
          />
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
            <Box direction="row" alignItems="center">
              <NameAndEmail
                name={item.name}
                email={item.email}
                nameColor={isSelected ? colors.gray[800] : colors.gray[900]}
              />
            </Box>
          )}
          renderValue={item => <NameAndEmail name={item.name} email={item.email} />}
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
                readOnlyColor={colors.gray[700]}
                extra={
                  small
                    ? undefined
                    : () => (
                        <>
                          <Space width={12} />

                          <InformationTooltip
                            text={t("fraudReport.victim.yourselfHelp")}
                            focusable={true}
                            width={180}
                          />
                        </>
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
                      direction={small ? "column" : "row"}
                      items={answerItems}
                      value={choice.answer.toUndefined()}
                      onValueChange={answer => {
                        setShowErrors(false);
                        setChoice(previous => ({ ...previous, answer: Option.Some(answer) }));
                      }}
                    />
                  )}
                />

                {choice.answer.toUndefined() === "Myself" ? (
                  <LakeLabel
                    type="view"
                    label={t("fraudReport.victim.yourselfLabel")}
                    readOnlyColor={colors.gray[700]}
                    render={() => (
                      <View style={styles.reportingFor}>
                        <NameAndEmail name={current.name} email={current.email} />
                      </View>
                    )}
                  />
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
            None: () => memberRef.current?.focus(),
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
