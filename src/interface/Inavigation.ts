import type { ReactNode } from "react";
import type { SvgIconComponent } from "@mui/icons-material";

export interface LibIuhFilterOption<Value extends string = string> {
  value: Value;
  label: ReactNode;
  count?: number;
  tone?: "primary" | "success" | "warning" | "error";
  disabled?: boolean;
}

export interface PageHeaderProps {
  title: string;
  breadcrumbLabels?: Readonly<Record<string, string>>;
  subtitle?: string;
  actions?: ReactNode;
  backHref?: string;
  icon?: SvgIconComponent;
  /** @deprecated gradient variant được bỏ — dùng flat header thực tế hơn */
  gradient?: string;
  gradientIconBg?: string;
  gradientIconColor?: string;
  onRefresh?: () => void;
}

export interface ViewToggleProps {
  value: "grid" | "list";
  onChange: (v: "grid" | "list") => void;
}

export interface SectionLayoutProps {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  kpiCards?: ReactNode;
  navigation?: ReactNode;
  sx?: object;
}

export interface TabItem {
  label: string;
  href: string;
  icon?: React.ReactElement;
}

export interface TabNavigationProps {
  tabs: TabItem[];
  variant?: "outlined" | "filled";
  sx?: object;
}

export interface SidebarNavItem {
  href: string;
  label: string;
  icon: any;
  permission?: string;
}
