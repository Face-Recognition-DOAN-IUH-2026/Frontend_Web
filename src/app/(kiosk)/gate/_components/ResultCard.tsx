"use client";




import { LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAvatar, LibIuhBox, LibIuhChip, LibIuhCircularProgress, LibIuhStack, LibIuhTypography } from "@/shared/primitives";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";
import CancelIcon from "@mui/icons-material/Cancel";
import LoginIcon from "@mui/icons-material/LoginOutlined";
import LogoutIcon from "@mui/icons-material/LogoutOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import PulseAnimation from "./PulseAnimation";

const shieldOutlinedIconFontSizeColorSx = { fontSize: 16, color: LIB_IUH_LEGACY_COLORS["#10B981"] } as const;
const typographyCaptionFontWeightColorSx = { fontWeight: 700, color: LIB_IUH_LEGACY_COLORS["#059669"] } as const;

const checkCircleIconFontSizeSx = { fontSize: 64 } as const;
const circularProgressColorSx = { color: "primary.main" } as const;
const boxLayoutSx = {
  position: "absolute",
  inset: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  pointerEvents: "none",
} as const;
const boxPositionZIndexSx = { position: "relative", zIndex: 1 } as const;
const boxMbSx = { mb: 1.5 } as const;
const loginIconFontSizeSx = { fontSize: 16 } as const;
const boxMbSx2 = { mb: 2 } as const;
const stackAlignItemsJustifyContentSx = { alignItems: "center", justifyContent: "center", mb: 1 } as const;
const boxTextAlignSx = { textAlign: "left" } as const;
const typographyH6FontWeightLineHeightSx = { fontWeight: 700, lineHeight: 1.2 } as const;
const typographyBody2FontFamilyFontWeightSx = {
  fontFamily: "'JetBrains Mono', monospace",
  fontWeight: 700,
  color: "primary.main",
  letterSpacing: 1,
} as const;
const typographyBody2MtSx = { mt: 0.5 } as const;
const stackAlignItemsJustifyContentSx2 = { alignItems: "center", justifyContent: "center", mt: 1 } as const;

export interface ResultCardProps {
  status: "success" | "error" | "unregistered" | "processing";
  patronInfo?: {
    fullName: string;
    mssv: string;
    faculty?: string;
  };
  message?: string;
  accessType?: "entry" | "exit";
  confidence?: number | null;
}

type PulseColor = "emerald" | "red" | "blue" | "none";

const statusConfig: Record<
  string,
  {
    borderColor: string;
    bgColor: string;
    pulseColor: PulseColor;
    iconColor: string;
    icon: React.ReactNode;
  }
> = {
  success: {
    borderColor: LIB_IUH_LEGACY_COLORS["#10B981"],
    bgColor: "rgba(16, 185, 129, 0.08)",
    pulseColor: "emerald",
    iconColor: LIB_IUH_LEGACY_COLORS["#10B981"],
    icon: <CheckCircleIcon sx={checkCircleIconFontSizeSx} />,
  },
  error: {
    borderColor: LIB_IUH_LEGACY_COLORS["#EF4444"],
    bgColor: "rgba(239, 68, 68, 0.08)",
    pulseColor: "red",
    iconColor: LIB_IUH_LEGACY_COLORS["#EF4444"],
    icon: <ErrorIcon sx={checkCircleIconFontSizeSx} />,
  },
  unregistered: {
    borderColor: LIB_IUH_LEGACY_COLORS["#F59E0B"],
    bgColor: "rgba(245, 158, 11, 0.08)",
    pulseColor: "blue",
    iconColor: LIB_IUH_LEGACY_COLORS["#F59E0B"],
    icon: <CancelIcon sx={checkCircleIconFontSizeSx} />,
  },
  processing: {
    borderColor: "primary.main",
    bgColor: "rgba(48, 79, 254, 0.05)",
    pulseColor: "none",
    iconColor: "primary.main",
    icon: <LibIuhCircularProgress size={52} sx={circularProgressColorSx} />,
  },
};

const messageColors: Record<string, string> = {
  success: LIB_IUH_LEGACY_COLORS["#059669"],
  error: LIB_IUH_LEGACY_COLORS["#DC2626"],
  unregistered: LIB_IUH_LEGACY_COLORS["#D97706"],
  processing: "text.secondary",
};

export default function ResultCard({
  status,
  patronInfo,
  message,
  accessType,
  confidence,
}: ResultCardProps) {
  const config = statusConfig[status];

  return (
    <LibIuhBox
      sx={{
        position: "relative",
        border: 2,
        borderColor: config.borderColor,
        bgcolor: config.bgColor,
        backdropFilter: "blur(12px)",
        borderRadius: 3.5,
        p: { xs: 2.5, sm: 3 },
        textAlign: "center",
        transition: "all 0.3s ease",
        boxShadow:
          status === "success"
            ? "0 8px 30px rgba(16, 185, 129, 0.2)"
            : status === "error"
            ? "0 8px 30px rgba(239, 68, 68, 0.2)"
            : "0 4px 20px rgba(0, 0, 0, 0.08)",
      }}
    >
      {config.pulseColor !== "none" && (
        <LibIuhBox
          sx={boxLayoutSx}
        >
          <PulseAnimation color={config.pulseColor} />
        </LibIuhBox>
      )}

      <LibIuhBox sx={boxPositionZIndexSx}>
        {accessType && (
          <LibIuhBox sx={boxMbSx}>
            <LibIuhChip
              size="small"
              icon={
                accessType === "entry" ? (
                  <LoginIcon sx={loginIconFontSizeSx} />
                ) : (
                  <LogoutIcon sx={loginIconFontSizeSx} />
                )
              }
              label={accessType === "entry" ? "CỔNG VÀO THƯ VIỆN" : "CỔNG RA THƯ VIỆN"}
              sx={{
                bgcolor: accessType === "entry" ? "rgba(16,185,129,0.15)" : "rgba(59,130,246,0.15)",
                color: accessType === "entry" ? LIB_IUH_LEGACY_COLORS["#059669"] : LIB_IUH_LEGACY_COLORS["#2563EB"],
                border: "1px solid",
                borderColor: accessType === "entry" ? "rgba(16,185,129,0.3)" : "rgba(59,130,246,0.3)",
                fontWeight: 700,
                fontSize: "0.72rem",
                letterSpacing: 0.5,
              }}
            />
          </LibIuhBox>
        )}

        <LibIuhBox sx={{ display: "flex", justifyContent: "center", mb: 1.5, color: config.iconColor }}>
          {config.icon}
        </LibIuhBox>

        {patronInfo && (
          <LibIuhBox sx={boxMbSx2}>
            <LibIuhStack direction="row" spacing={1.5} sx={stackAlignItemsJustifyContentSx}>
              <LibIuhAvatar
                sx={{
                  bgcolor: status === "success" ? LIB_IUH_LEGACY_COLORS["#10B981"] : "primary.main",
                  color: "white",
                  fontWeight: 700,
                  width: 44,
                  height: 44,
                  fontSize: "1.1rem",
                }}
              >
                {patronInfo.fullName.slice(0, 1).toUpperCase()}
              </LibIuhAvatar>
              <LibIuhBox sx={boxTextAlignSx}>
                <LibIuhTypography variant="h6" sx={typographyH6FontWeightLineHeightSx}>
                  {patronInfo.fullName}
                </LibIuhTypography>
                <LibIuhTypography
                  variant="body2"
                  sx={typographyBody2FontFamilyFontWeightSx}
                >
                  {patronInfo.mssv}
                </LibIuhTypography>
              </LibIuhBox>
            </LibIuhStack>

            {patronInfo.faculty && (
              <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2MtSx}>
                {patronInfo.faculty}
              </LibIuhTypography>
            )}

            {confidence != null && (
              <LibIuhStack
                direction="row"
                spacing={0.75}
                sx={stackAlignItemsJustifyContentSx2}
              >
                <ShieldOutlinedIcon sx={shieldOutlinedIconFontSizeColorSx} />
                <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx}>
                  Độ tin cậy nhận diện: {Math.round(confidence * 100)}%
                </LibIuhTypography>
              </LibIuhStack>
            )}
          </LibIuhBox>
        )}

        {message && (
          <LibIuhTypography
            variant="subtitle1"
            sx={{
              fontWeight: 700,
              color: messageColors[status],
              letterSpacing: 0.25,
            }}
          >
            {message}
          </LibIuhTypography>
        )}
      </LibIuhBox>
    </LibIuhBox>
  );
}
