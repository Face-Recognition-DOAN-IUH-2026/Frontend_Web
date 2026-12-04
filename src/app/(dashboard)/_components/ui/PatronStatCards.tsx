"use client";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAvatar, LibIuhBox, LibIuhLinearProgress, LibIuhPaper, LibIuhStack, LibIuhTypography } from "@/shared/primitives";
import { useMemo } from "react";
import { alpha } from "@mui/material";
import { AreaChart, Area, ResponsiveContainer } from "recharts";
import { fadeInUp } from "@/lib/animations";
import PeopleIcon from "@mui/icons-material/PeopleOutlined";
import PersonIcon from "@mui/icons-material/PersonOutlined";
import UpdateIcon from "@mui/icons-material/UpdateOutlined";
import FaceIcon from "@mui/icons-material/FaceRetouchingNaturalOutlined";
import type { PatronPublic } from "@/lib/types";
import type { FilterValue } from "@/app/(dashboard)/patrons/page";

const itemiconColorFontSizeSx = { color: LIB_IUH_LEGACY_COLORS["#FFF"], fontSize: 22 } as const;

const boxHeightWidthSx = { height: 36, width: "100%", minWidth: 0, mt: 1, mx: -0.5 } as const;
const boxLayoutSx = { display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }, gap: 2 } as const;
const stackAlignItemsMbSx = { alignItems: "center", mb: 1 } as const;
const typographyCaptionFontWeightTextTransformSx = { fontWeight: 600, textTransform: "uppercase", color: "text.secondary", letterSpacing: 0.5 } as const;
const typographyH4FontWeightMbSx = { fontWeight: 700, mb: 0.5 } as const;

interface PatronStatCardsProps {
  patrons: PatronPublic[];
  selectedFilter?: FilterValue;
  onSelectFilter?: (filter: FilterValue) => void;
}

const STAT_GRADIENT = {
  total: `linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_COLORS.textSecondary} 100%)`,
  active: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#059669"]} 0%, ${LIB_IUH_LEGACY_COLORS["#047857"]} 100%)`,
  expired: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#D97706"]} 0%, ${LIB_IUH_LEGACY_COLORS["#B45309"]} 100%)`,
  face: `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_COLORS.primaryDark} 100%)`,
};

function Sparkline({ data, color, id }: { data: number[]; color: string; id: string }) {
  if (data.every((v) => v === 0)) return null;
  return (
    <LibIuhBox sx={boxHeightWidthSx}>
      <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={36}>
        <AreaChart data={data.map((v) => ({ v }))} margin={{ top: 2, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={`spark-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.4} />
              <stop offset="100%" stopColor={color} stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="v"
            stroke={color}
            strokeWidth={2}
            fill={`url(#spark-${id})`}
            fillOpacity={1}
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </LibIuhBox>
  );
}

export default function PatronStatCards({ patrons, selectedFilter, onSelectFilter }: PatronStatCardsProps) {
  const stats = useMemo(() => {
    const activeCount = patrons.filter((p) => p.status === "active").length;
    const expiredCount = patrons.filter((p) => p.status === "inactive" || (!!p.membership_expiry && new Date(p.membership_expiry) < new Date())).length;
    const faceCount = patrons.filter((p) => p.has_face).length;

    const now = new Date();
    const dailyData: number[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
      const count = patrons.filter((p) => p.created_at?.startsWith(dateStr)).length;
      dailyData.push(count);
    }

    return { activeCount, expiredCount, faceCount, dailyData };
  }, [patrons]);

  const items: {
    label: string;
    value: number;
    gradient: string;
    icon: any;
    pct: number;
    sparkColor: string;
    filterKey: FilterValue;
  }[] = [
    { label: "Tổng độc giả", value: patrons.length, gradient: STAT_GRADIENT.total, icon: PeopleIcon, pct: 100, sparkColor: LIB_IUH_COLORS.text, filterKey: "all" },
    { label: "Hoạt động", value: stats.activeCount, gradient: STAT_GRADIENT.active, icon: PersonIcon, pct: patrons.length ? Math.round((stats.activeCount / patrons.length) * 100) : 0, sparkColor: LIB_IUH_LEGACY_COLORS["#059669"], filterKey: "active" },
    { label: "Hết hạn / Khóa", value: stats.expiredCount, gradient: STAT_GRADIENT.expired, icon: UpdateIcon, pct: patrons.length ? Math.round((stats.expiredCount / patrons.length) * 100) : 0, sparkColor: LIB_IUH_LEGACY_COLORS["#D97706"], filterKey: "expired" },
    { label: "Có khuôn mặt", value: stats.faceCount, gradient: STAT_GRADIENT.face, icon: FaceIcon, pct: patrons.length ? Math.round((stats.faceCount / patrons.length) * 100) : 0, sparkColor: LIB_IUH_COLORS.primary, filterKey: "has_face" },
  ];

  return (
    <LibIuhBox sx={boxLayoutSx}>
      {items.map((item, idx) => {
        const isSelected = selectedFilter === item.filterKey;
        return (
          <LibIuhPaper
            key={item.label}
            variant="outlined"
            onClick={() => onSelectFilter?.(item.filterKey)}
            sx={{
              borderRadius: 1,
              position: "relative",
              overflow: "hidden",
              p: 2.25,
              cursor: onSelectFilter ? "pointer" : "default",
              transition: "all 0.25s ease",
              animation: `${fadeInUp} 0.5s ease-out`,
              animationDelay: `${idx * 0.07}s`,
              animationFillMode: "both",
              borderColor: isSelected ? item.sparkColor : "divider",
              borderWidth: isSelected ? 2 : 1,
              bgcolor: isSelected ? alpha(item.sparkColor, 0.04) : "background.paper",
              boxShadow: isSelected
                ? `0 4px 16px ${alpha(item.sparkColor, 0.2)}`
                : "none",
              "&:hover": {
                transform: "translateY(-3px)",
                boxShadow: `0 8px 24px ${alpha(item.sparkColor, 0.18)}`,
                borderColor: item.sparkColor,
              },
            }}
          >
            <LibIuhBox sx={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, borderRadius: "50%", background: item.gradient, opacity: isSelected ? 0.2 : 0.12, pointerEvents: "none" }} />
          <LibIuhStack direction="row" spacing={1.5} sx={stackAlignItemsMbSx}>
            <LibIuhAvatar sx={{ background: item.gradient, width: 44, height: 44 }}>
              <item.icon sx={itemiconColorFontSizeSx} />
            </LibIuhAvatar>
            <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightTextTransformSx}>
              {item.label}
            </LibIuhTypography>
          </LibIuhStack>
          <LibIuhTypography variant="h4" sx={typographyH4FontWeightMbSx}>
            {typeof item.value === "number" ? item.value.toLocaleString("vi-VN") : item.value}
          </LibIuhTypography>
          <LibIuhLinearProgress
            variant="determinate"
            value={item.pct}
            sx={{
              height: 3, borderRadius: 2, bgcolor: "rgba(99,102,241,0.08)",
              "& .MuiLinearProgress-bar": { background: item.gradient, borderRadius: 2 },
            }}
          />
          <Sparkline data={stats.dailyData} color={item.sparkColor} id={`card-${idx}`} />
        </LibIuhPaper>
      );
    })}
    </LibIuhBox>
  );
}
