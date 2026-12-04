"use client";
import { LibIuhBox, LibIuhButton, LibIuhStack, LibIuhTypography, LibIuhBoldText } from "./primitives";
import WifiOffIcon from "@mui/icons-material/WifiOffOutlined";
import RefreshIcon from "@mui/icons-material/RefreshOutlined";

const boxLayoutSx = { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", py: 10, px: 3 } as const;
const stackAlignItemsMaxWidthSx = { alignItems: "center", maxWidth: 380, textAlign: "center" } as const;
const wifiOffIconFontSizeColorSx = { fontSize: 64, color: "text.disabled" } as const;
const typographyBody2LineHeightSx = { lineHeight: 1.65 } as const;
const buttonContainedBorderRadiusFontWeightSx = { borderRadius: 2.5, fontWeight: 700 } as const;

interface PageErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export default function LibIuhPageErrorState({
  title = "Không thể tải dữ liệu",
  message = "Đã xảy ra lỗi kết nối đến máy chủ. Vui lòng thử lại.",
  onRetry,
}: PageErrorStateProps) {
  return (
    <LibIuhBox sx={boxLayoutSx}>
      <LibIuhStack spacing={2.5} sx={stackAlignItemsMaxWidthSx}>
        <WifiOffIcon sx={wifiOffIconFontSizeColorSx} />
        <LibIuhStack spacing={1}>
          <LibIuhBoldText variant="h6">{title}</LibIuhBoldText>
          <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2LineHeightSx}>{message}</LibIuhTypography>
        </LibIuhStack>
        {onRetry && (
          <LibIuhButton variant="contained" onClick={onRetry} startIcon={<RefreshIcon />} sx={buttonContainedBorderRadiusFontWeightSx}>
            Thử lại
          </LibIuhButton>
        )}
      </LibIuhStack>
    </LibIuhBox>
  );
}
