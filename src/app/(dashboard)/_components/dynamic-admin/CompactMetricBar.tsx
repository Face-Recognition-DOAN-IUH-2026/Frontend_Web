"use client";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhBox, LibIuhPaper, LibIuhSkeleton, LibIuhTypography } from "@/shared/primitives";
import React from "react";
import { useTheme } from "@mui/material";
import { ALL_RESOURCES } from "@/lib/types";

const typographyCaptionColorFontWeightSx = { color: LIB_IUH_LEGACY_COLORS["#059669"], fontWeight: 700 } as const;
const typographyCaptionColorFontWeightSx2 = { color: LIB_IUH_LEGACY_COLORS["#D97706"], fontWeight: 700 } as const;

const boxLayoutSx = { display: "flex", alignItems: "baseline", gap: 1, mt: 0.5 } as const;
const boxPSx = { p: 2 } as const;

export interface CompactMetricBarProps {
  loading: boolean;
  selectedRole: string;
  metrics: {
    totalRoles: number;
    allowedPagesCount: number;
    totalRoutes: number;
    activeCrudActionsCount: number;
    totalStaff: number;
  };
}

export function CompactMetricBar({
  loading,
  selectedRole,
  metrics,
}: CompactMetricBarProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <LibIuhPaper
      elevation={0}
      sx={{
        my: 2.5,
        borderRadius: "4px",
        border: "1px solid",
        borderColor: isDark ? "divider" : LIB_IUH_LEGACY_COLORS["#E2E8F0"],
        bgcolor: isDark ? "background.paper" : LIB_IUH_COLORS.white,
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
      }}
    >
      {/* Metric 1 */}
      <LibIuhBox
        sx={{
          p: 2,
          borderRight: { sm: "1px solid", xs: "none" },
          borderBottom: { xs: "1px solid", md: "none" },
          borderColor: isDark ? "divider" : LIB_IUH_LEGACY_COLORS["#E2E8F0"],
        }}
      >
        <LibIuhTypography
          variant="caption"
          sx={{
            fontFamily: "'Wix Madefor Display', sans-serif",
            color: isDark ? LIB_IUH_LEGACY_COLORS["#94A3B8"] : LIB_IUH_LEGACY_COLORS["#64748B"],
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            fontSize: "0.72rem",
          }}
        >
          Nhóm chức vụ thư viện
        </LibIuhTypography>
        <LibIuhBox sx={boxLayoutSx}>
          <LibIuhTypography
            sx={{
              fontFamily: "'Wix Madefor Display', sans-serif",
              fontWeight: 700,
              fontSize: "1.75rem",
              color: isDark ? LIB_IUH_LEGACY_COLORS["#F8FAFC"] : LIB_IUH_LEGACY_COLORS["#0F172A"],
              lineHeight: 1,
            }}
          >
            {loading ? <LibIuhSkeleton width={40} /> : metrics.totalRoles}
          </LibIuhTypography>
          <LibIuhTypography
            variant="caption"
            sx={{ color: theme.palette.primary.main, fontWeight: 700 }}
          >
            nhóm
          </LibIuhTypography>
        </LibIuhBox>
      </LibIuhBox>

      {/* Metric 2 */}
      <LibIuhBox
        sx={{
          p: 2,
          borderRight: { md: "1px solid", xs: "none" },
          borderBottom: { xs: "1px solid", md: "none" },
          borderColor: isDark ? "divider" : LIB_IUH_LEGACY_COLORS["#E2E8F0"],
        }}
      >
        <LibIuhTypography
          variant="caption"
          sx={{
            fontFamily: "'Wix Madefor Display', sans-serif",
            color: isDark ? LIB_IUH_LEGACY_COLORS["#94A3B8"] : LIB_IUH_LEGACY_COLORS["#64748B"],
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            fontSize: "0.72rem",
          }}
        >
          Màn hình mở cho [{selectedRole}]
        </LibIuhTypography>
        <LibIuhBox sx={boxLayoutSx}>
          <LibIuhTypography
            sx={{
              fontFamily: "'Wix Madefor Display', sans-serif",
              fontWeight: 700,
              fontSize: "1.75rem",
              color: isDark ? LIB_IUH_LEGACY_COLORS["#F8FAFC"] : LIB_IUH_LEGACY_COLORS["#0F172A"],
              lineHeight: 1,
            }}
          >
            {loading ? (
              <LibIuhSkeleton width={50} />
            ) : (
              `${metrics.allowedPagesCount}/${metrics.totalRoutes}`
            )}
          </LibIuhTypography>
          <LibIuhTypography variant="caption" sx={typographyCaptionColorFontWeightSx}>
            màn hình
          </LibIuhTypography>
        </LibIuhBox>
      </LibIuhBox>

      {/* Metric 3 */}
      <LibIuhBox
        sx={{
          p: 2,
          borderRight: { sm: "1px solid", xs: "none" },
          borderBottom: { xs: "1px solid", sm: "none" },
          borderColor: isDark ? "divider" : LIB_IUH_LEGACY_COLORS["#E2E8F0"],
        }}
      >
        <LibIuhTypography
          variant="caption"
          sx={{
            fontFamily: "'Wix Madefor Display', sans-serif",
            color: isDark ? LIB_IUH_LEGACY_COLORS["#94A3B8"] : LIB_IUH_LEGACY_COLORS["#64748B"],
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            fontSize: "0.72rem",
          }}
        >
          Quyền thao tác nghiệp vụ
        </LibIuhTypography>
        <LibIuhBox sx={boxLayoutSx}>
          <LibIuhTypography
            sx={{
              fontFamily: "'Wix Madefor Display', sans-serif",
              fontWeight: 700,
              fontSize: "1.75rem",
              color: isDark ? LIB_IUH_LEGACY_COLORS["#F8FAFC"] : LIB_IUH_LEGACY_COLORS["#0F172A"],
              lineHeight: 1,
            }}
          >
            {loading ? (
              <LibIuhSkeleton width={50} />
            ) : (
              `${metrics.activeCrudActionsCount}/${ALL_RESOURCES.length * 4}`
            )}
          </LibIuhTypography>
          <LibIuhTypography variant="caption" sx={typographyCaptionColorFontWeightSx2}>
            thao tác
          </LibIuhTypography>
        </LibIuhBox>
      </LibIuhBox>

      {/* Metric 4 */}
      <LibIuhBox sx={boxPSx}>
        <LibIuhTypography
          variant="caption"
          sx={{
            fontFamily: "'Wix Madefor Display', sans-serif",
            color: isDark ? LIB_IUH_LEGACY_COLORS["#94A3B8"] : LIB_IUH_LEGACY_COLORS["#64748B"],
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            fontSize: "0.72rem",
          }}
        >
          Nhân sự thư viện
        </LibIuhTypography>
        <LibIuhBox sx={boxLayoutSx}>
          <LibIuhTypography
            sx={{
              fontFamily: "'Wix Madefor Display', sans-serif",
              fontWeight: 700,
              fontSize: "1.75rem",
              color: isDark ? LIB_IUH_LEGACY_COLORS["#F8FAFC"] : LIB_IUH_LEGACY_COLORS["#0F172A"],
              lineHeight: 1,
            }}
          >
            {loading ? <LibIuhSkeleton width={40} /> : metrics.totalStaff}
          </LibIuhTypography>
          <LibIuhTypography variant="caption" sx={{ color: isDark ? LIB_IUH_LEGACY_COLORS["#94A3B8"] : LIB_IUH_LEGACY_COLORS["#64748B"] }}>
            nhân viên
          </LibIuhTypography>
        </LibIuhBox>
      </LibIuhBox>
    </LibIuhPaper>
  );
}
