import { BorderedIcon } from "@swan-io/lake/src/components/BorderedIcon";
import { Box } from "@swan-io/lake/src/components/Box";
import { LakeButton } from "@swan-io/lake/src/components/LakeButton";
import { LakeHeading } from "@swan-io/lake/src/components/LakeHeading";
import { LakeText } from "@swan-io/lake/src/components/LakeText";
import { Space } from "@swan-io/lake/src/components/Space";
import { Tile } from "@swan-io/lake/src/components/Tile";
import { t } from "../../utils/i18n";
import { useFraudReportSmallLayout } from "./FraudReportLayout";

type Props = {
  loading?: boolean;
  onRetry: () => void;
};

export const RejectedStep = ({ loading, onRetry }: Props) => {
  const small = useFraudReportSmallLayout();

  return (
    <Tile paddingVertical={small ? 32 : 48}>
      <Box alignItems="center">
        <BorderedIcon name="lake-denied" color="negative" size={100} padding={16} />
        <Space height={24} />

        <Box>
          <LakeHeading level={3} variant="h3" align="center">
            {t("fraudReport.rejected.title")}
          </LakeHeading>

          <Space height={4} />

          <LakeText align="center" variant="smallRegular">
            {t("fraudReport.rejected.description")}
          </LakeText>

          <Space height={24} />

          <LakeButton
            mode="secondary"
            color="gray"
            size="small"
            ariaLabel={loading === true ? t("fraudReport.rejected.tryAgain") : undefined}
            loading={loading}
            onPress={onRetry}
          >
            {t("fraudReport.rejected.tryAgain")}
          </LakeButton>
        </Box>
      </Box>
    </Tile>
  );
};
