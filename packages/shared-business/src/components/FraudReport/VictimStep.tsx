import { Option } from "@bloodyowl/boxed";
import { Box } from "@swan-io/lake/src/components/Box";
import { LakeLabel } from "@swan-io/lake/src/components/LakeLabel";
import { LakeSelect } from "@swan-io/lake/src/components/LakeSelect";
import { LakeText } from "@swan-io/lake/src/components/LakeText";
import { InformationTooltip } from "@swan-io/lake/src/components/LakeTooltip";
import { RadioGroup } from "@swan-io/lake/src/components/RadioGroup";
import { Space } from "@swan-io/lake/src/components/Space";
import { Tile } from "@swan-io/lake/src/components/Tile";
import { colors } from "@swan-io/lake/src/constants/design";
import { isNullishOrEmpty } from "@swan-io/lake/src/utils/nullish";
import { useRef, useState } from "react";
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
import { formatNestedMessage, t } from "../../utils/i18n";
import { ConfirmModal } from "../ConfirmModal";
import {
  FraudReportFooter,
  FraudReportStepProps,
  useFraudReportSmallLayout,
} from "./FraudReportLayout";

const styles = StyleSheet.create({
  column: {
    flexBasis: 0,
    flexGrow: 1,
  },
});

type Props = FraudReportStepProps<"victimAccountMembershipId"> & {
  transactions: FraudReportTransaction[];
  currentAccountMembership: Option<FraudReportAccountMembership>;
  canReportForOthers: boolean;
  accountMemberships: FraudReportAccountMembership[];
};

export const VictimStep = ({
  currentAccountMembership,
  canReportForOthers,
  accountMemberships,
  transactions,
  values,
  onNext,
}: Props) => {
  const small = useFraudReportSmallLayout();
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [showErrors, setShowErrors] = useState(false);
  const answerRef = useRef<View>(null);
  const memberRef = useRef<View>(null);

  const [choice, setChoice] = useState(() =>
    getInitialVictimChoice({
      currentAccountMembership,
      victimAccountMembershipId: values.victimAccountMembershipId,
    }),
  );

  const selectedId = getSelectedAccountMembershipId({
    currentAccountMembership,
    accountMemberships,
    choice,
  });

  const victim = getVictimAccountMembershipId({
    currentAccountMembership,
    accountMemberships,
    canReportForOthers,
    choice,
  });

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
    accountMemberships,
  }).map(({ id, name, phoneNumber }) => ({
    name,
    value: id,
    phoneNumber,
    searchTerms: isNullishOrEmpty(phoneNumber)
      ? undefined
      : [phoneNumber, phoneNumber.replace(/\s/g, "")],
  }));

  const memberPicker = (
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
              <Box direction={small ? "column" : "row"}>
                <View style={!small && styles.column}>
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
                </View>

                {choice.answer.toUndefined() === "SomeoneElse" ? (
                  <>
                    <Space width={24} />
                    <View style={!small && styles.column}>{memberPicker}</View>
                  </>
                ) : null}
              </Box>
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
