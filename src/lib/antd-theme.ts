"use client";


import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { theme as antdTheme } from "antd";
import type { ThemeConfig } from "antd";

const { darkAlgorithm, defaultAlgorithm } = antdTheme;

export function getAntdTheme(isDark: boolean): ThemeConfig {
  return {
    algorithm: isDark ? darkAlgorithm : defaultAlgorithm,
    token: {
      colorPrimary: LIB_IUH_COLORS.primary,
      colorSuccess: isDark ? LIB_IUH_LEGACY_COLORS["#4A8C5C"] : LIB_IUH_LEGACY_COLORS["#226B42"],
      colorWarning: isDark ? LIB_IUH_COLORS.warning : LIB_IUH_LEGACY_COLORS["#B45309"],
      colorError: isDark ? LIB_IUH_LEGACY_COLORS["#EF4444"] : LIB_IUH_LEGACY_COLORS["#B42318"],
      colorInfo: isDark ? LIB_IUH_LEGACY_COLORS["#60A5FA"] : LIB_IUH_LEGACY_COLORS["#1D4ED8"],
      colorBgContainer: isDark ? LIB_IUH_COLORS.darkPaper : LIB_IUH_COLORS.white,
      colorBgElevated: isDark ? LIB_IUH_COLORS.darkPaper : LIB_IUH_COLORS.white,
      colorBgLayout: isDark ? LIB_IUH_COLORS.darkBackground : LIB_IUH_COLORS.background,
      colorText: isDark ? LIB_IUH_COLORS.darkText : LIB_IUH_COLORS.text,
      colorTextSecondary: isDark ? LIB_IUH_COLORS.darkSecondary : LIB_IUH_COLORS.textSecondary,
      colorBorder: isDark ? LIB_IUH_COLORS.darkBorder : LIB_IUH_COLORS.borderStrong,
      colorBorderSecondary: isDark ? LIB_IUH_COLORS.darkBorder : LIB_IUH_COLORS.border,
      borderRadius: 4,
      fontFamily: "Wix Madefor Display, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
      fontSize: 14,
      colorLink: LIB_IUH_COLORS.primary,
      colorLinkHover: isDark ? LIB_IUH_COLORS.warning : LIB_IUH_LEGACY_COLORS["#B22222"],
      controlHeight: 36,
      wireframe: false,
    },
    components: {
      Table: {
        headerBg: isDark ? LIB_IUH_LEGACY_COLORS["#252A3A"] : LIB_IUH_LEGACY_COLORS["#F9FAFB"],
        headerColor: isDark ? LIB_IUH_LEGACY_COLORS["#B8B0A4"] : LIB_IUH_COLORS.darkBorder,
        headerSortActiveBg: isDark ? LIB_IUH_LEGACY_COLORS["#2E3345"] : LIB_IUH_COLORS.darkText,
        headerSortHoverBg: isDark ? LIB_IUH_LEGACY_COLORS["#2E3345"] : LIB_IUH_COLORS.darkText,
        rowHoverBg: isDark ? "rgba(48, 79, 254, 0.08)" : "rgba(48, 79, 254, 0.04)",
        rowSelectedBg: isDark ? "rgba(48, 79, 254, 0.15)" : "rgba(48, 79, 254, 0.08)",
        rowSelectedHoverBg: isDark ? "rgba(48, 79, 254, 0.2)" : "rgba(48, 79, 254, 0.12)",
        borderColor: isDark ? LIB_IUH_LEGACY_COLORS["#2E3345"] : LIB_IUH_LEGACY_COLORS["#E4E7EC"],
        stickyScrollBarBg: isDark ? LIB_IUH_LEGACY_COLORS["#2E3345"] : LIB_IUH_LEGACY_COLORS["#D0D7E2"],
        stickyScrollBarBorderRadius: 4,
      },
      Form: {
        labelColor: isDark ? LIB_IUH_LEGACY_COLORS["#B8B0A4"] : LIB_IUH_COLORS.darkBorder,
      },
      Button: {
        primaryShadow: "0 2px 0 rgba(48, 79, 254, 0.1)",
        defaultShadow: "0 2px 0 rgba(0,0,0,0.02)",
        fontWeight: 600,
      },
      Input: {
        activeBorderColor: LIB_IUH_COLORS.primary,
        hoverBorderColor: isDark ? LIB_IUH_LEGACY_COLORS["#B22222"] : LIB_IUH_COLORS.primary,
      },
      Select: {
        optionSelectedBg: isDark ? "rgba(48, 79, 254, 0.15)" : "rgba(48, 79, 254, 0.08)",
      },
      Steps: {
        colorPrimary: LIB_IUH_COLORS.primary,
      },
      Notification: {
        colorInfo: isDark ? LIB_IUH_LEGACY_COLORS["#1C2030"] : LIB_IUH_COLORS.white,
      },
    },
  };
}
