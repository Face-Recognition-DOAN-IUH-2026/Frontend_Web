"use client";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAvatar, LibIuhBox, LibIuhChip, LibIuhLinearProgress, LibIuhPaper, LibIuhStack, LibIuhTypography, LibIuhCenteredStack } from "@/shared/primitives";
import Link from "next/link";
import { alpha, useTheme } from "@mui/material";
import { fadeInUp } from "@/lib/animations";
import type { SvgIconComponent } from "@mui/icons-material";

const stackAlignItemsJustifyContentSx = { alignItems: "center", justifyContent: "space-between", mb: 1.5 } as const;
const typographyBody1FontWeightTextTransformSx = {
  fontWeight: 400,
  textTransform: "none",
  letterSpacing: 0,
  color: "text.secondary",
  fontSize: 16,
} as const;
const typographyH4FontFamilyFontWeightSx = {
  fontFamily: "'Wix Madefor Display', -apple-system, sans-serif",
  fontWeight: 500,
  letterSpacing: 0,
  lineHeight: 1.5,
  mb: 0.5,
  color: "text.primary",
} as const;

interface MuiStatCardProps {
  label: string;
  value: number | string;
  icon: SvgIconComponent;
  /** gradient string — dùng để tô màu icon avatar và progress bar */
  gradient: string;
  pct?: number;
  index?: number;
  /** Optional: delta / trend text (e.g. "+12 hôm nay") */
  delta?: string;
  deltaColor?: "success" | "warning" | "error" | "default";
  /** Optional: navigation link */
  href?: string;
}

/**
 * Modern Aesthetic KPI Stat Card — Chuẩn Impeccable Design.
 * Tối ưu tỷ lệ tương phản, typography Wix Madefor Display và micro-interactions.
 */
export default function LibIuhStatCard({
  label,
  value,
  icon: Icon,
  gradient,
  pct,
  index = 0,
  delta,
  deltaColor = "default",
  href,
}: MuiStatCardProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  // Parse accent color from gradient string and adapt for dark mode contrast
  const accentColor = (() => {
    const match = gradient.match(/#[0-9A-Fa-f]{6}/);
    const raw = match ? match[0].toUpperCase() : theme.palette.primary.main;
    if (isDark) {
      if (raw === LIB_IUH_COLORS.text || raw === LIB_IUH_COLORS.textSecondary || raw === LIB_IUH_LEGACY_COLORS["#1E40AF"]) return LIB_IUH_LEGACY_COLORS["#38BDF8"]; // Sky cyan for navy
      if (raw === LIB_IUH_COLORS.primary || raw === LIB_IUH_COLORS.primaryDark || raw === LIB_IUH_COLORS.primaryDark) return LIB_IUH_LEGACY_COLORS["#F87171"]; // Coral red for dark red
      if (raw === LIB_IUH_COLORS.warning || raw === LIB_IUH_COLORS.warning) return LIB_IUH_LEGACY_COLORS["#FBBF24"]; // Bright amber for gold
      if (raw === LIB_IUH_LEGACY_COLORS["#059669"] || raw === LIB_IUH_LEGACY_COLORS["#047857"]) return LIB_IUH_LEGACY_COLORS["#34D399"]; // Mint emerald
      if (raw === LIB_IUH_LEGACY_COLORS["#475569"] || raw === LIB_IUH_LEGACY_COLORS["#334155"]) return LIB_IUH_LEGACY_COLORS["#94A3B8"]; // Slate
      if (raw === LIB_IUH_LEGACY_COLORS["#DC2626"]) return LIB_IUH_LEGACY_COLORS["#F87171"]; // Bright red
    }
    return raw;
  })();

  const deltaColors = {
    success: isDark ? LIB_IUH_LEGACY_COLORS["#34D399"] : LIB_IUH_LEGACY_COLORS["#059669"],
    warning: isDark ? LIB_IUH_LEGACY_COLORS["#FBBF24"] : LIB_IUH_LEGACY_COLORS["#D97706"],
    error:   isDark ? LIB_IUH_LEGACY_COLORS["#F87171"] : LIB_IUH_LEGACY_COLORS["#DC2626"],
    default: "text.secondary",
  };

  return (
    <LibIuhPaper
      component={href ? Link : "div"}
      href={href}
      variant="outlined"
      sx={{
        borderRadius: 1,
        p: 2,
        position: "relative",
        overflow: "hidden",
        textDecoration: "none",
        display: "block",
        cursor: href ? "pointer" : "default",
        bgcolor: isDark ? alpha(theme.palette.background.paper, 0.8) : "background.paper",
        backdropFilter: "none",
        borderColor: "divider",
        transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
        animation: `${fadeInUp} 0.4s ease-out both`,
        animationDelay: `${index * 0.05}s`,
        "&:hover": {
          transform: "none",
          borderColor: accentColor,
          boxShadow: "none",
        },
      }}
    >
      {/* Icon + Label row with optional right percentage chip */}
      <LibIuhStack direction="row" sx={stackAlignItemsJustifyContentSx}>
        <LibIuhCenteredStack direction="row" spacing={1.25}>
          <LibIuhAvatar
            sx={{
              bgcolor: alpha(accentColor, isDark ? 0.22 : 0.12),
              width: 38,
              height: 38,
              borderRadius: 2,
              boxShadow: "none",
            }}
          >
            <Icon sx={{ color: accentColor, fontSize: 20 }} />
          </LibIuhAvatar>
          <LibIuhTypography
            variant="body1"
            sx={typographyBody1FontWeightTextTransformSx}
          >
            {label}
          </LibIuhTypography>
        </LibIuhCenteredStack>

        {pct != null && (
          <LibIuhChip
            size="small"
            label={`${Math.round(pct)}%`}
            sx={{
              height: 20,
              fontSize: 14,
              fontWeight: 600,
              fontFamily: "'Wix Madefor Display', monospace",
              bgcolor: alpha(accentColor, isDark ? 0.2 : 0.1),
              color: accentColor,
              border: `1px solid ${alpha(accentColor, 0.25)}`,
            }}
          />
        )}
      </LibIuhStack>

      {/* Main KPI Value */}
      <LibIuhTypography
        variant="h4"
        sx={typographyH4FontFamilyFontWeightSx}
      >
        {typeof value === "number" ? value.toLocaleString("vi-VN") : value}
      </LibIuhTypography>

      {/* Delta / trend text */}
      {delta && (
        <LibIuhTypography
          variant="caption"
          sx={{
            color: deltaColors[deltaColor],
            fontWeight: 600,
            display: "block",
            lineHeight: 1.3,
            mt: 0.5,
          }}
        >
          {delta}
        </LibIuhTypography>
      )}

      {/* Modern Pill Progress bar */}
      {pct != null && (
        <LibIuhLinearProgress
          variant="determinate"
          value={Math.min(pct, 100)}
          sx={{
            height: 5,
            borderRadius: 99,
            bgcolor: alpha(accentColor, isDark ? 0.15 : 0.1),
            mt: delta ? 1 : 1.25,
            "& .MuiLinearProgress-bar": {
              bgcolor: accentColor,
              borderRadius: 99,
            },
          }}
        />
      )}
    </LibIuhPaper>
  );
}
