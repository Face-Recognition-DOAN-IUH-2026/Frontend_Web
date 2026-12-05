"use client";

import type { LibIuhLegendItem } from "@/interface/IStatusLegend";
import { LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import LibIuhStatusLegend from "@/shared/LibIuhStatusLegend";

const ITEMS: LibIuhLegendItem[] = [
  {
    label: "Đang trực",
    color: LIB_IUH_LEGACY_COLORS["#10B981"],
    bgLight: "rgba(16, 185, 129, 0.12)",
    bgDark: "rgba(16, 185, 129, 0.18)",
    borderLight: "rgba(16, 185, 129, 0.35)",
    borderDark: "rgba(16, 185, 129, 0.45)",
  },
  {
    label: "Hôm nay",
    color: LIB_IUH_LEGACY_COLORS["#F59E0B"],
    bgLight: "rgba(245, 158, 11, 0.12)",
    bgDark: "rgba(245, 158, 11, 0.18)",
    borderLight: "rgba(245, 158, 11, 0.35)",
    borderDark: "rgba(245, 158, 11, 0.45)",
  },
  {
    label: "Sắp tới",
    color: LIB_IUH_LEGACY_COLORS["#3B82F6"],
    bgLight: "rgba(59, 130, 246, 0.1)",
    bgDark: "rgba(59, 130, 246, 0.15)",
    borderLight: "rgba(59, 130, 246, 0.3)",
    borderDark: "rgba(59, 130, 246, 0.4)",
  },
  {
    label: "Đã qua",
    color: LIB_IUH_LEGACY_COLORS["#94A3B8"],
    bgLight: "rgba(148, 163, 184, 0.1)",
    bgDark: "rgba(148, 163, 184, 0.12)",
    borderLight: "rgba(148, 163, 184, 0.25)",
    borderDark: "rgba(148, 163, 184, 0.3)",
  },
  {
    label: "Thiếu người",
    color: LIB_IUH_LEGACY_COLORS["#F97316"],
    bgLight: "rgba(249, 115, 22, 0.12)",
    bgDark: "rgba(249, 115, 22, 0.18)",
    borderLight: "rgba(249, 115, 22, 0.35)",
    borderDark: "rgba(249, 115, 22, 0.45)",
  },
  {
    label: "Đã hủy",
    color: LIB_IUH_LEGACY_COLORS["#EF4444"],
    bgLight: "rgba(239, 68, 68, 0.12)",
    bgDark: "rgba(239, 68, 68, 0.18)",
    borderLight: "rgba(239, 68, 68, 0.35)",
    borderDark: "rgba(239, 68, 68, 0.45)",
  },
];

export default function TimetableLegend() {
  return <LibIuhStatusLegend label="CH? TH?CH TR?NG TH?I:" items={ITEMS} />;
}
