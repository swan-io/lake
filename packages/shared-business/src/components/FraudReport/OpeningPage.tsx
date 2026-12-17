import { BorderedIcon } from "@swan-io/lake/src/components/BorderedIcon";
import { Box } from "@swan-io/lake/src/components/Box";
import type { IconName } from "@swan-io/lake/src/components/Icon";
import { LakeAlert } from "@swan-io/lake/src/components/LakeAlert";
import { LakeButton } from "@swan-io/lake/src/components/LakeButton";
import { LakeHeading } from "@swan-io/lake/src/components/LakeHeading";
import { LakeText } from "@swan-io/lake/src/components/LakeText";
import { LoadingView } from "@swan-io/lake/src/components/LoadingView";
import { ResponsiveContainer } from "@swan-io/lake/src/components/ResponsiveContainer";
import { Space } from "@swan-io/lake/src/components/Space";
import { Tile } from "@swan-io/lake/src/components/Tile";
import { breakpoints, ColorVariants } from "@swan-io/lake/src/constants/design";
import { StyleSheet, View } from "react-native";
import { match } from "ts-pattern";
import type { FraudReportOpeningFailure } from "../../hooks/useFraudReportFlow";
import type { FraudReportClosedCase } from "../../utils/fraudReport/opening";
import { DRAFT_LIFETIME_DAYS } from "../../utils/fraudReport/resume";
import { t } from "../../utils/i18n";

const styles = StyleSheet.create({
  root: {
    alignSelf: "stretch",
  },
  loading: {
    minHeight: 240,
  },
});

type ClosedPage = {
  icon: IconName;
  color: ColorVariants;
  title: string;
  description: string;
  // Only a case that ended before it was submitted offers a new report
  startNew: boolean;
};

const getClosedPage = (closed: FraudReportClosedCase) =>
  match(closed)
    .returnType<ClosedPage>()
    .with("Expired", () => ({
      icon: "lake-clock",
      color: "gray",
      title: t("fraudReport.opening.expired.title"),
      description: t("fraudReport.opening.expired.description", { days: DRAFT_LIFETIME_DAYS }),
      startNew: true,
    }))
    .with("Canceled", () => ({
      icon: "lake-close",
      color: "gray",
      title: t("fraudReport.opening.canceled.title"),
      description: t("fraudReport.opening.canceled.description"),
      startNew: true,
    }))
    .with("Submitted", () => ({
      icon: "lake-check",
      color: "positive",
      title: t("fraudReport.opening.submitted.title"),
      description: t("fraudReport.opening.submitted.description"),
      startNew: false,
    }))
    .with("NotFound", () => ({
      icon: "lake-warning",
      color: "negative",
      title: t("fraudReport.opening.notFound.title"),
      description: t("fraudReport.opening.notFound.description"),
      startNew: false,
    }))
    .exhaustive();

type Props = {
  // Undefined while the case is read
  failure: FraudReportOpeningFailure | undefined;
  onRetry: () => void;
  onStartNew: () => void;
};

// What a saved link shows until its report opens. Like the intro, it has no stepper
export const OpeningPage = ({ failure, onRetry, onStartNew }: Props) => (
  <ResponsiveContainer breakpoint={breakpoints.medium} style={styles.root}>
    {({ small }) =>
      match(failure)
        .with(undefined, () => (
          // LoadingView hides its indicator: the named view is what a screen reader reads
          <View role="progressbar" aria-label={t("fraudReport.opening.loading")}>
            <LoadingView style={styles.loading} />
          </View>
        ))
        .with("LoadFailed", () => (
          <View role="alert">
            <LakeAlert variant="error" title={t("error.generic")}>
              <Box alignItems="start">
                <LakeButton size="small" mode="secondary" color="gray" onPress={onRetry}>
                  {t("fraudReport.opening.tryAgain")}
                </LakeButton>
              </Box>
            </LakeAlert>
          </View>
        ))
        .otherwise(closed => {
          const page = getClosedPage(closed);

          return (
            <Tile paddingVertical={small ? 32 : 48}>
              <Box alignItems="center">
                <BorderedIcon name={page.icon} color={page.color} size={100} padding={16} />
                <Space height={24} />

                <LakeHeading level={1} variant="h3" align="center">
                  {page.title}
                </LakeHeading>

                <Space height={4} />

                <LakeText align="center" variant="smallRegular">
                  {page.description}
                </LakeText>

                {page.startNew ? (
                  <>
                    <Space height={24} />

                    <LakeButton size="small" color="current" onPress={onStartNew}>
                      {t("fraudReport.opening.startNew")}
                    </LakeButton>
                  </>
                ) : null}
              </Box>
            </Tile>
          );
        })
    }
  </ResponsiveContainer>
);
