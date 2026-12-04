"use client";



import { LibIuhBox } from "@/shared/primitives";
import type { ReactNode } from "react";
import type { SxProps, Theme } from "@mui/material/styles";
import { styled } from "@mui/material/styles";
import LibIuhReportStatCard from "@/shared/LibIuhReportStatCard";

const LibIuhKpiLayout = styled(LibIuhBox)(({ theme }) =>
  theme.unstable_sx({
    display: "grid",
    gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" },
    gap: 2,
  }),
);

export interface KpiCardProps {
  label: string;
  value: string | number;
  icon: ReactNode;
  gradient: string;
  delta?: string;
  deltaColor?: "success" | "error" | "warning" | "info" | "default";
  pct?: number;
}

interface KpiGridProps {
  cards: KpiCardProps[];
  sx?: SxProps<Theme>;
}

export default function LibIuhKpiGrid({ cards, sx }: KpiGridProps) {
  return (
    <LibIuhKpiLayout sx={sx}>
      {cards.map((card, index) => (
        <LibIuhReportStatCard key={index} index={index} {...card} />
      ))}
    </LibIuhKpiLayout>
  );
}
