"use client";



import { LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhBox, LibIuhButton, LibIuhChip, LibIuhStack, LibIuhTypography, LibIuhSpacedStack, LibIuhCenteredStack } from "@/shared/primitives";
import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ButtonGroup, useTheme } from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUpOutlined";
import BarChartIcon from "@mui/icons-material/BarChartOutlined";
import ShowChartIcon from "@mui/icons-material/ShowChartOutlined";
import ClockIcon from "@mui/icons-material/ScheduleOutlined";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import type { AccessLogPublic } from "@/lib/types";

const boxWidthHeightSx = { width: 8, height: 8, borderRadius: "50%", bgcolor: LIB_IUH_LEGACY_COLORS["#10B981"] } as const;
const typographyBody2FontWeightColorSx = { fontWeight: 700, color: LIB_IUH_LEGACY_COLORS["#10B981"] } as const;
const boxWidthHeightSx2 = { width: 8, height: 8, borderRadius: "50%", bgcolor: LIB_IUH_LEGACY_COLORS["#F59E0B"] } as const;
const typographyBody2FontWeightColorSx2 = { fontWeight: 700, color: LIB_IUH_LEGACY_COLORS["#F59E0B"] } as const;

const typographyCaptionFontWeightColorSx = { fontWeight: 700, color: "text.secondary", display: "block", mb: 1 } as const;
const typographyBody2FontSizeColorSx = { fontSize: "0.8rem", color: "text.primary" } as const;
const boxPtMtSx = { pt: 0.75, mt: 0.5, borderTop: "1px solid", borderColor: "divider" } as const;
const typographyCaptionFontWeightColorSx2 = { fontWeight: 600, color: "text.secondary" } as const;
const typographyCaptionFontWeightColorSx3 = { fontWeight: 700, color: "primary.main" } as const;
const trendingUpIconFontSizeSx = { fontSize: 14 } as const;
const buttonPxMinWidthSx = { px: 1, minWidth: 32 } as const;
const clockIconFontSizeColorSx = { fontSize: 40, color: "text.disabled" } as const;
const boxHeightWidthSx = { height: 250, width: "100%", minWidth: 0, px: 0.5, pt: 1 } as const;

interface HourlyActivityChartProps {
  logs: AccessLogPublic[];
  loading: boolean;
}

type ChartViewType = "area" | "bar";

function CustomChartTooltip({ active, payload, label, theme }: any) {
  if (!active || !payload || !payload.length) return null;

  const entryVal = payload.find((p: any) => p.dataKey === "entry")?.value || 0;
  const exitVal = payload.find((p: any) => p.dataKey === "exit")?.value || 0;
  const total = entryVal + exitVal;

  return (
    <LibIuhBox
      sx={{
        p: 1.5,
        borderRadius: 2,
        bgcolor: theme.palette.mode === "dark" ? "rgba(15, 23, 42, 0.95)" : "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(12px)",
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.2)",
        minWidth: 160,
      }}
    >
      <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx}>
        ⏰ {label}:00 — {label}:59
      </LibIuhTypography>
      <LibIuhStack spacing={0.75}>
        <LibIuhSpacedStack direction="row">
          <LibIuhCenteredStack direction="row" spacing={1}>
            <LibIuhBox sx={boxWidthHeightSx} />
            <LibIuhTypography variant="body2" sx={typographyBody2FontSizeColorSx}>Lượt vào</LibIuhTypography>
          </LibIuhCenteredStack>
          <LibIuhTypography variant="body2" sx={typographyBody2FontWeightColorSx}>{entryVal}</LibIuhTypography>
        </LibIuhSpacedStack>
        <LibIuhSpacedStack direction="row">
          <LibIuhCenteredStack direction="row" spacing={1}>
            <LibIuhBox sx={boxWidthHeightSx2} />
            <LibIuhTypography variant="body2" sx={typographyBody2FontSizeColorSx}>Lượt ra</LibIuhTypography>
          </LibIuhCenteredStack>
          <LibIuhTypography variant="body2" sx={typographyBody2FontWeightColorSx2}>{exitVal}</LibIuhTypography>
        </LibIuhSpacedStack>
        <LibIuhBox sx={boxPtMtSx}>
          <LibIuhSpacedStack direction="row">
            <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx2}>Tổng lượt:</LibIuhTypography>
            <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx3}>{total}</LibIuhTypography>
          </LibIuhSpacedStack>
        </LibIuhBox>
      </LibIuhStack>
    </LibIuhBox>
  );
}

export default function HourlyActivityChart({ logs, loading }: HourlyActivityChartProps) {
  const theme = useTheme();
  const [chartType, setChartType] = useState<ChartViewType>("area");

  const hourlyData = useMemo(() => {
    const buckets = Array.from({ length: 24 }, (_, hour) => ({ hour, entry: 0, exit: 0, total: 0 }));
    logs.forEach((log) => {
      const hour = new Date(log.access_time).getHours();
      if (hour >= 0 && hour < 24) {
        if (log.access_type === "entry") buckets[hour].entry += 1;
        if (log.access_type === "exit") buckets[hour].exit += 1;
        buckets[hour].total += 1;
      }
    });
    return buckets;
  }, [logs]);

  const peakHour = useMemo(() => {
    let max = { hour: 0, total: 0 };
    hourlyData.forEach((d) => {
      if (d.total > max.total) max = { hour: d.hour, total: d.total };
    });
    return max;
  }, [hourlyData]);

  const hasData = hourlyData.some((item) => item.total > 0);

  return (
    <LibIuhDashboardCard
      title="Hoạt động theo giờ"
      subtitle="Phân bổ lưu lượng ra/vào hôm nay"
      actions={
        <LibIuhCenteredStack direction="row" spacing={1}>
          {hasData && peakHour.total > 0 && (
            <LibIuhChip
              icon={<TrendingUpIcon sx={trendingUpIconFontSizeSx} />}
              label={`Cao điểm: ${peakHour.hour}h (${peakHour.total} lượt)`}
              size="small"
              sx={{
                bgcolor: theme.palette.mode === "dark" ? "rgba(99, 102, 241, 0.15)" : "rgba(99, 102, 241, 0.1)",
                color: "primary.main",
                fontWeight: 700,
                fontSize: "0.72rem",
                display: { xs: "none", sm: "flex" },
              }}
            />
          )}
          <ButtonGroup size="small" variant="outlined">
            <LibIuhButton
              variant={chartType === "area" ? "contained" : "outlined"}
              onClick={() => setChartType("area")}
              sx={buttonPxMinWidthSx}
              title="Biểu đồ miền"
            >
              <ShowChartIcon fontSize="small" />
            </LibIuhButton>
            <LibIuhButton
              variant={chartType === "bar" ? "contained" : "outlined"}
              onClick={() => setChartType("bar")}
              sx={buttonPxMinWidthSx}
              title="Biểu đồ cột"
            >
              <BarChartIcon fontSize="small" />
            </LibIuhButton>
          </ButtonGroup>
        </LibIuhCenteredStack>
      }
    >
      {!hasData ? (
        <LibIuhEmptyState
          icon={<ClockIcon sx={clockIconFontSizeColorSx} />}
          title="Chưa có lượt ra/vào hôm nay"
        />
      ) : (
        <LibIuhBox sx={boxHeightWidthSx}>
          <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={200}>
            {chartType === "area" ? (
              <AreaChart data={hourlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="entryGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={LIB_IUH_LEGACY_COLORS["#10B981"]} stopOpacity={0.45} />
                    <stop offset="95%" stopColor={LIB_IUH_LEGACY_COLORS["#10B981"]} stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="exitGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={LIB_IUH_LEGACY_COLORS["#F59E0B"]} stopOpacity={0.45} />
                    <stop offset="95%" stopColor={LIB_IUH_LEGACY_COLORS["#F59E0B"]} stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} vertical={false} opacity={0.6} />
                <XAxis
                  dataKey="hour"
                  tick={{ fill: theme.palette.text.secondary, fontSize: 11 }}
                  tickFormatter={(hour) => `${hour}h`}
                  interval={2}
                  axisLine={{ stroke: theme.palette.divider }}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: theme.palette.text.secondary, fontSize: 11 }}
                  axisLine={{ stroke: theme.palette.divider }}
                />
                <Tooltip content={<CustomChartTooltip theme={theme} />} />
                <Legend
                  wrapperStyle={{ color: theme.palette.text.secondary, fontSize: 12, paddingTop: 6 }}
                  iconType="circle"
                />
                <Area
                  type="monotone"
                  dataKey="entry"
                  name="Lượt vào"
                  stroke={LIB_IUH_LEGACY_COLORS["#10B981"]}
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#entryGradient)"
                  activeDot={{ r: 5, stroke: LIB_IUH_LEGACY_COLORS["#10B981"], strokeWidth: 2, fill: LIB_IUH_LEGACY_COLORS["#FFF"] }}
                />
                <Area
                  type="monotone"
                  dataKey="exit"
                  name="Lượt ra"
                  stroke={LIB_IUH_LEGACY_COLORS["#F59E0B"]}
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#exitGradient)"
                  activeDot={{ r: 5, stroke: LIB_IUH_LEGACY_COLORS["#F59E0B"], strokeWidth: 2, fill: LIB_IUH_LEGACY_COLORS["#FFF"] }}
                />
              </AreaChart>
            ) : (
              <BarChart data={hourlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} vertical={false} opacity={0.6} />
                <XAxis
                  dataKey="hour"
                  tick={{ fill: theme.palette.text.secondary, fontSize: 11 }}
                  tickFormatter={(hour) => `${hour}h`}
                  interval={2}
                  axisLine={{ stroke: theme.palette.divider }}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: theme.palette.text.secondary, fontSize: 11 }}
                  axisLine={{ stroke: theme.palette.divider }}
                />
                <Tooltip content={<CustomChartTooltip theme={theme} />} />
                <Legend
                  wrapperStyle={{ color: theme.palette.text.secondary, fontSize: 12, paddingTop: 6 }}
                  iconType="circle"
                />
                <Bar dataKey="entry" name="Lượt vào" fill={LIB_IUH_LEGACY_COLORS["#10B981"]} radius={[4, 4, 0, 0]} maxBarSize={24} />
                <Bar dataKey="exit" name="Lượt ra" fill={LIB_IUH_LEGACY_COLORS["#F59E0B"]} radius={[4, 4, 0, 0]} maxBarSize={24} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </LibIuhBox>
      )}
    </LibIuhDashboardCard>
  );
}

