"use client";



import { LIB_IUH_COLORS } from "@/constants/colors";
import { LibIuhBox, LibIuhPaper, LibIuhTypography } from "@/shared/primitives";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { alpha, useTheme } from "@mui/material";
import ChartIcon from "@mui/icons-material/BarChartOutlined";
import AttachMoneyIcon from "@mui/icons-material/AttachMoneyOutlined";
import MenuBookIcon from "@mui/icons-material/MenuBookOutlined";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUserOutlined";
import RadioIcon from "@mui/icons-material/SettingsInputAntennaOutlined";

const chartIconFontSizeSx = { fontSize: 18 } as const;
const typographyBody2FontWeightFontSizeSx = { fontWeight: "inherit", fontSize: "inherit", color: "inherit" } as const;

export interface TabItem {
  label: string;
  href: string;
  icon?: React.ReactElement;
}

interface TabNavigationProps {
  tabs: TabItem[];
  variant?: "outlined" | "filled";
  sx?: object;
}

const DEFAULT_ICONS: Record<string, React.ReactElement> = {
  "/stats": <ChartIcon sx={chartIconFontSizeSx} />,
  "/stats/finance": <AttachMoneyIcon sx={chartIconFontSizeSx} />,
  "/stats/inventory": <MenuBookIcon sx={chartIconFontSizeSx} />,
  "/stats/recognition": <VerifiedUserIcon sx={chartIconFontSizeSx} />,
  "/stats/realtime": <RadioIcon sx={chartIconFontSizeSx} />,
};

export default function LibIuhTabNavigation({ tabs, sx }: TabNavigationProps) {
  const pathname = usePathname();
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <LibIuhPaper
      elevation={0}
      variant="outlined"
      sx={{
        p: 0.75,
        borderRadius: 1,
        bgcolor: isDark ? alpha(theme.palette.background.paper, 0.7) : "background.paper",
        display: "inline-flex",
        flexWrap: "wrap",
        gap: 0.75,
        width: "fit-content",
        maxWidth: "100%",
        borderColor: "divider",
        ...sx,
      }}
    >
      {tabs.map((tab) => {
        const isActive =
          tab.href === "/stats"
            ? pathname === "/stats"
            : pathname === tab.href || pathname.startsWith(tab.href + "/");

        const icon = tab.icon || DEFAULT_ICONS[tab.href];

        return (
          <LibIuhBox
            key={tab.href}
            component={Link}
            href={tab.href}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              px: 2,
              py: 0.85,
              borderRadius: 2,
              textDecoration: "none",
              fontSize: "0.85rem",
              fontWeight: isActive ? 700 : 600,
              color: isActive ? LIB_IUH_COLORS.white : "text.secondary",
              bgcolor: isActive
                ? isDark ? theme.palette.primary.main : LIB_IUH_COLORS.primary
                : "transparent",
              boxShadow: isActive
                ? isDark ? "0 2px 8px rgba(0,0,0,0.4)" : "0 2px 8px rgba(48, 79, 254, 0.25)"
                : "none",
              transition: "all 0.2s ease-in-out",
              "&:hover": {
                bgcolor: isActive
                  ? isDark ? theme.palette.primary.dark : LIB_IUH_COLORS.primaryDark
                  : isDark ? alpha(LIB_IUH_COLORS.white, 0.06) : alpha(theme.palette.primary.main, 0.05),
                color: isActive ? LIB_IUH_COLORS.white : "text.primary",
              },
            }}
          >
            {icon && (
              <LibIuhBox
                sx={{
                  display: "flex",
                  alignItems: "center",
                  color: isActive ? LIB_IUH_COLORS.white : "inherit",
                }}
              >
                {icon}
              </LibIuhBox>
            )}
            <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFontSizeSx}>
              {tab.label}
            </LibIuhTypography>
          </LibIuhBox>
        );
      })}
    </LibIuhPaper>
  );
}