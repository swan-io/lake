import { BorderedIcon } from "@swan-io/lake/src/components/BorderedIcon";
import { Box } from "@swan-io/lake/src/components/Box";
import { LakeHeading } from "@swan-io/lake/src/components/LakeHeading";
import { LakeText } from "@swan-io/lake/src/components/LakeText";
import { Space } from "@swan-io/lake/src/components/Space";
import { Tile } from "@swan-io/lake/src/components/Tile";
import { colors } from "@swan-io/lake/src/constants/design";
import { t } from "../../utils/i18n";
import { useFraudReportSmallLayout } from "./FraudReportLayout";

export const SubmittedStep = () => {
  const small = useFraudReportSmallLayout();

  return (
    <Tile paddingVertical={small ? 32 : 48}>
      <Box alignItems="center">
        <BorderedIcon name="lake-check" color="positive" size={100} padding={16} />
        <Space height={24} />

        <LakeHeading level={3} variant="h3" color={colors.gray[700]} align="center">
          {t("fraudReport.submitted.title")}
        </LakeHeading>

        <Space height={4} />

        <LakeText align="center" variant="smallRegular">
          {t("fraudReport.submitted.description")}
        </LakeText>
      </Box>
    </Tile>
  );
};
