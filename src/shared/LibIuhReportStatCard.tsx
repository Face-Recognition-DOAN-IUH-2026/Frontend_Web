"use client";



import { LibIuhBox, LibIuhTypography, LibIuhAvatar, LibIuhFlexibleBox } from "@/shared/primitives";
import { alpha } from "@mui/material";

const boxPSx = { p: 2.5 } as const;
const boxLayoutSx = { display: "flex", alignItems: "flex-start", justifyContent: "space-between" } as const;
const boxLayoutSx2 = { display: "flex", alignItems: "flex-start", gap: 1.5 } as const;
const typographyCaptionFontWeightTextTransformSx = {
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: 0.5,
} as const;
const typographyH4FontWeightLineHeightSx = { fontWeight: 700, lineHeight: 1.2 } as const;
const boxMtSx = { mt: 1.5 } as const;
const boxHeightBorderRadiusSx = {
  height: 3,
  borderRadius: 2,
  background: "action.hover",
  overflow: "hidden",
} as const;

export interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  gradient: string;
  delta?: string;
  deltaColor?: "success" | "error" | "warning" | "info" | "default";
  pct?: number;
  index?: number;
  sx?: object;
}

export default function LibIuhReportStatCard({
  label,
  value,
  icon,
  gradient,
  delta,
  deltaColor = "default",
  pct,
  index = 0,
  sx,
}: StatCardProps) {
  const isError = deltaColor === "error";
  const isSuccess = deltaColor === "success";
  const isWarning = deltaColor === "warning";

  return (
    <LibIuhBox
      sx={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 1,
        border: `1px solid`,
        borderColor: isError ? "error.main" : isSuccess ? "success.main" : "divider",
        borderWidth: isError || isSuccess ? 2 : 1,
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": { transform: "translateY(-2px)", boxShadow: 4 },
        animation: `fadeInUp 0.4s ease-out`,
        animationDelay: `${index * 0.07}s`,
        animationFillMode: "both",
        ...sx,
      }}
    >
      <LibIuhBox
        sx={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 80,
          height: 80,
          background: gradient,
          opacity: 0.12,
          borderRadius: "0 12px 0 80px",
        }}
      />
      <LibIuhBox sx={boxPSx}>
        <LibIuhBox sx={boxLayoutSx}>
          <LibIuhBox sx={boxLayoutSx2}>
            <LibIuhAvatar
              sx={{
                background: gradient,
                width: 44,
                height: 44,
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              }}
            >
              {icon}
            </LibIuhAvatar>
            <LibIuhFlexibleBox>
              <LibIuhTypography
                variant="caption"
                color="text.secondary"
                sx={typographyCaptionFontWeightTextTransformSx}
              >
                {label}
              </LibIuhTypography>
              <LibIuhTypography variant="h4" sx={typographyH4FontWeightLineHeightSx}>
                {value}
              </LibIuhTypography>
            </LibIuhFlexibleBox>
          </LibIuhBox>
        </LibIuhBox>
        {(pct !== undefined || delta) && (
          <LibIuhBox sx={boxMtSx}>
            {pct !== undefined && (
              <>
                <LibIuhBox
                  sx={boxHeightBorderRadiusSx}
                >
                  <LibIuhBox
                    sx={{
                      width: `${Math.min(100, Math.max(0, pct))}%`,
                      height: "100%",
                      background: gradient,
                      borderRadius: 2,
                      transition: "width 0.5s ease-out",
                    }}
                  />
                </LibIuhBox>
              </>
            )}
            {delta && (
              <LibIuhTypography
                variant="caption"
                sx={{
                  mt: 0.5,
                  color: isError
                    ? "error.main"
                    : isSuccess
                    ? "success.main"
                    : isWarning
                    ? "warning.main"
                    : "text.secondary",
                  fontWeight: 600,
                  fontSize: "0.72rem",
                }}
              >
                {delta}
              </LibIuhTypography>
            )}
          </LibIuhBox>
        )}
      </LibIuhBox>
    </LibIuhBox>
  );
}