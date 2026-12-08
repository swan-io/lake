import { BulletList } from "@swan-io/lake/src/components/BulletList";
import { LakeButton, LakeButtonGroup } from "@swan-io/lake/src/components/LakeButton";
import { LakeHeading } from "@swan-io/lake/src/components/LakeHeading";
import { LakeText } from "@swan-io/lake/src/components/LakeText";
import { ResponsiveContainer } from "@swan-io/lake/src/components/ResponsiveContainer";
import { Space } from "@swan-io/lake/src/components/Space";
import { Tile } from "@swan-io/lake/src/components/Tile";
import { breakpoints, colors } from "@swan-io/lake/src/constants/design";
import { ReactNode } from "react";
import { StyleSheet } from "react-native";
import { DRAFT_LIFETIME_DAYS } from "../../utils/fraudReport/resume";
import { MAX_TRANSACTIONS } from "../../utils/fraudReport/transactions";
import { formatNestedMessage, t } from "../../utils/i18n";

const styles = StyleSheet.create({
  root: {
    alignSelf: "stretch",
  },
});

const bold = (chunks: ReactNode) => (
  <LakeText variant="smallMedium" color={colors.gray[500]}>
    {chunks}
  </LakeText>
);

type Props = {
  onStart: () => void;
  onCancel: () => void;
};

export const IntroStep = ({ onStart, onCancel }: Props) => (
  // The intro has no stepper, so it renders outside FraudReportLayout and measures the width itself
  <ResponsiveContainer breakpoint={breakpoints.medium} style={styles.root}>
    {({ small }) => (
      <>
        <LakeHeading level={1} variant="h1" color={colors.gray[700]}>
          {t("fraudReport.intro.title")}
        </LakeHeading>

        <Space height={small ? 4 : 8} />

        <LakeText variant="smallRegular">{t("fraudReport.intro.description")}</LakeText>

        <Space height={small ? 32 : 48} />

        <Tile>
          <LakeHeading level={2} variant="h3">
            {t("fraudReport.intro.rulesTitle")}
          </LakeHeading>

          <Space height={24} />

          <BulletList
            variant="smallRegular"
            color={colors.gray[500]}
            items={[
              formatNestedMessage("fraudReport.intro.rule.oneVictim", { bold }),
              formatNestedMessage("fraudReport.intro.rule.transactions", {
                bold,
                max: MAX_TRANSACTIONS,
              }),
              formatNestedMessage("fraudReport.intro.rule.refund", { bold }),
              formatNestedMessage("fraudReport.intro.rule.deadline", {
                bold,
                days: DRAFT_LIFETIME_DAYS,
              }),
              formatNestedMessage("fraudReport.intro.rule.saved", { bold }),
              formatNestedMessage("fraudReport.intro.rule.policeReport", { bold }),
            ]}
          />

          <Space height={32} />

          <LakeText variant="medium" color={colors.gray[500]}>
            {t("fraudReport.intro.falseInformation")}
          </LakeText>
        </Tile>

        <Space height={small ? 16 : 32} />

        <LakeButtonGroup paddingBottom={0}>
          <LakeButton
            mode="secondary"
            color="gray"
            size={small ? "small" : "large"}
            grow={small}
            onPress={onCancel}
          >
            {t("common.cancel")}
          </LakeButton>

          <LakeButton
            color="current"
            size={small ? "small" : "large"}
            grow={small}
            onPress={onStart}
          >
            {t("fraudReport.intro.start")}
          </LakeButton>
        </LakeButtonGroup>
      </>
    )}
  </ResponsiveContainer>
);
