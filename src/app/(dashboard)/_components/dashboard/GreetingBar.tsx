"use client";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhBox, LibIuhChip, LibIuhIconButton, LibIuhStack, LibIuhTooltip, LibIuhTypography, LibIuhCenteredStack } from "@/shared/primitives";
import { useEffect, useState } from "react";
import { alpha, useTheme } from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import WbSunnyOutlinedIcon from "@mui/icons-material/WbSunnyOutlined";
import NightlightOutlinedIcon from "@mui/icons-material/NightlightOutlined";
import WbTwilightOutlinedIcon from "@mui/icons-material/WbTwilightOutlined";
import SensorIcon from "@mui/icons-material/SensorsOutlined";
import { fadeInUp } from "@/lib/animations";

const wbSunnyOutlinedIconFontSizeColorSx = { fontSize: 20, color: LIB_IUH_LEGACY_COLORS["#F59E0B"] } as const;
const wbTwilightOutlinedIconFontSizeColorSx = { fontSize: 20, color: LIB_IUH_LEGACY_COLORS["#F97316"] } as const;
const nightlightOutlinedIconFontSizeColorSx = { fontSize: 20, color: LIB_IUH_COLORS.warning } as const;

const typographySubtitle1FontWeightColorSx = {
  fontWeight: 700,
  color: "text.primary",
  lineHeight: 1.2,
  fontFamily: "'Wix Madefor Display', -apple-system, sans-serif",
} as const;
const typographyCaptionLayoutSx = { textTransform: "capitalize", display: "flex", alignItems: "center", gap: 0.75 } as const;
const boxWidthHeightSx = { width: 3, height: 3, borderRadius: "50%", bgcolor: "text.disabled" } as const;
const spanFontFamilyFontWeightStyle = { fontFamily: "'JetBrains Mono', monospace", fontWeight: 600 } as const;
const stackAlignItemsWidthSx = {
  alignItems: "center",
  width: { xs: "100%", sm: "auto" },
  justifyContent: { xs: "space-between", sm: "flex-end" },
} as const;
const boxPositionWidthSx = { position: "relative", width: 10, height: 10, mr: 0.5 } as const;
const boxWidthHeightSx2 = {
  width: 14,
  height: 14,
  borderRadius: "50%",
  bgcolor: "rgba(16, 185, 129, 0.35)",
  position: "absolute",
  top: -2,
  left: -2,
  animation: "pulseRing 2s infinite ease-out",
  "@keyframes pulseRing": {
    "0%": { transform: "scale(0.8)", opacity: 1 },
    "100%": { transform: "scale(2.2)", opacity: 0 },
  },
} as const;

interface GreetingBarProps {
  userName: string;
  onRefresh: () => void;
  liveConnected: boolean;
}

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return { text: "Chào buổi sáng", icon: <WbSunnyOutlinedIcon sx={wbSunnyOutlinedIconFontSizeColorSx} /> };
  if (hour >= 12 && hour < 18) return { text: "Chào buổi chiều", icon: <WbTwilightOutlinedIcon sx={wbTwilightOutlinedIconFontSizeColorSx} /> };
  return { text: "Chào buổi tối", icon: <NightlightOutlinedIcon sx={nightlightOutlinedIconFontSizeColorSx} /> };
}

export default function GreetingBar({ userName, onRefresh, liveConnected }: GreetingBarProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [timeStr, setTimeStr] = useState<string>("");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const greeting = getTimeGreeting();

  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      setTimeStr(d.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleRefreshClick = () => {
    setIsRefreshing(true);
    onRefresh();
    setTimeout(() => setIsRefreshing(false), 800);
  };

  const today = new Date().toLocaleDateString("vi-VN", {
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  return (
    <LibIuhBox
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        alignItems: { xs: "flex-start", sm: "center" },
        justifyContent: "space-between",
        gap: 2,
        p: { xs: 2, sm: 2.5 },
        borderRadius: 1,
        border: "1px solid",
        borderColor: isDark ? alpha(theme.palette.divider, 0.4) : alpha(theme.palette.primary.main, 0.1),
        bgcolor: isDark ? alpha(theme.palette.background.paper, 0.7) : "background.paper",
        backdropFilter: "blur(12px)",
        boxShadow: isDark ? "0 4px 20px rgba(0,0,0,0.3)" : "0 4px 20px rgba(0,0,0,0.03)",
        animation: `${fadeInUp} 0.4s ease-out`,
      }}
    >
      <LibIuhCenteredStack direction="row" spacing={1.5}>
        <LibIuhBox
          sx={{
            width: 44,
            height: 44,
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: isDark ? alpha(theme.palette.primary.main, 0.15) : alpha(theme.palette.primary.main, 0.08),
            border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
          }}
        >
          {greeting.icon}
        </LibIuhBox>
        <LibIuhBox>
          <LibIuhTypography
            variant="subtitle1"
            sx={typographySubtitle1FontWeightColorSx}
          >
            {greeting.text}, {userName}!
          </LibIuhTypography>
          <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionLayoutSx}>
            <span>{today}</span>
            {timeStr && (
              <>
                <LibIuhBox component="span" sx={boxWidthHeightSx} />
                <span style={spanFontFamilyFontWeightStyle}>{timeStr}</span>
              </>
            )}
          </LibIuhTypography>
        </LibIuhBox>
      </LibIuhCenteredStack>

      <LibIuhStack
        direction="row"
        spacing={1.25}
        sx={stackAlignItemsWidthSx}
      >
        <LibIuhChip
          icon={
            <LibIuhBox sx={boxPositionWidthSx}>
              <LibIuhBox
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  bgcolor: liveConnected ? LIB_IUH_LEGACY_COLORS["#10B981"] : LIB_IUH_LEGACY_COLORS["#94A3B8"],
                  position: "absolute",
                  top: 1,
                  left: 1,
                }}
              />
              {liveConnected && (
                <LibIuhBox
                  sx={boxWidthHeightSx2}
                />
              )}
            </LibIuhBox>
          }
          label={liveConnected ? "WebSocket Trực Tiếp" : "Tự động đồng bộ"}
          size="small"
          sx={{
            bgcolor: liveConnected
              ? isDark ? "rgba(16, 185, 129, 0.15)" : "rgba(16, 185, 129, 0.1)"
              : "action.hover",
            color: liveConnected ? LIB_IUH_LEGACY_COLORS["#10B981"] : "text.secondary",
            border: "1px solid",
            borderColor: liveConnected ? "rgba(16, 185, 129, 0.3)" : "divider",
            fontWeight: 700,
            fontSize: "0.74rem",
            px: 0.5,
          }}
        />
        <LibIuhTooltip title="Làm mới toàn bộ dữ liệu">
          <LibIuhIconButton
            onClick={handleRefreshClick}
            size="small"
            sx={{
              border: "1px solid",
              borderColor: "divider",
              transition: "transform 0.5s ease",
              transform: isRefreshing ? "rotate(360deg)" : "none",
              "&:hover": { bgcolor: "action.hover" },
            }}
          >
            <RefreshIcon fontSize="small" />
          </LibIuhIconButton>
        </LibIuhTooltip>
      </LibIuhStack>
    </LibIuhBox>
  );
}
