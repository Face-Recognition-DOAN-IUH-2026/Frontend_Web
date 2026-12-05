import type { ReactNode } from "react";
import type { SxProps, Theme } from "@mui/material";
import type { SvgIconComponent } from "@mui/icons-material";
import type { SxProps as SxProps2, Theme as Theme2 } from "@mui/material/styles";

export interface DashboardCardProps {
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  children?: ReactNode;
  noPadding?: boolean;
  sx?: SxProps<Theme>;
}

export interface MuiStatCardProps {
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

export interface StatSectionSkeletonProps {
  title?: string;
  chartHeight?: number;
  chartLayout?: "single" | "split";
  showChips?: boolean;
}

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

export interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  height?: number;
  actions?: React.ReactNode;
  sx?: object;
}

export interface KpiCardProps {
  label: string;
  value: string | number;
  icon: ReactNode;
  gradient: string;
  delta?: string;
  deltaColor?: "success" | "error" | "warning" | "info" | "default";
  pct?: number;
}

export interface KpiGridProps {
  cards: KpiCardProps[];
  sx?: SxProps2<Theme2>;
}
