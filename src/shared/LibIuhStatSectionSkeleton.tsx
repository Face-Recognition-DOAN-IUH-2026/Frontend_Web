"use client";


import { LibIuhBox, LibIuhPaper, LibIuhSkeleton, LibIuhStack } from "@/shared/primitives";
import React from "react";

import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import { styled } from "@mui/material/styles";

const skeletonRoundedBorderRadiusSx = { borderRadius: 1.5 } as const;
const boxLayoutSx = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
  gap: 2,
} as const;
const paperOutlinedBorderRadiusPSx = {
  borderRadius: 2,
  p: 2,
  bgcolor: "background.paper",
  borderColor: "divider",
} as const;
const LibIuhPaperOutlinedBorderRadiusP = styled(LibIuhPaper)(({ theme }) => theme.unstable_sx(paperOutlinedBorderRadiusPSx)) as typeof LibIuhPaper;
const stackAlignItemsMbSx = { alignItems: "center", mb: 1.5 } as const;
const skeletonRoundedBorderRadiusSx2 = { borderRadius: 1 } as const;
const skeletonTextMbSx = { mb: 0.5 } as const;
const boxPBorderRadiusSx = {
  p: 2,
  borderRadius: 2,
  bgcolor: "action.hover",
  border: 1,
  borderColor: "divider",
} as const;
const skeletonTextMbSx2 = { mb: 1.5 } as const;
const stackFlexWrapSx = { flexWrap: "wrap" } as const;
const skeletonRoundedBorderRadiusSx3 = { borderRadius: 4 } as const;
const boxLayoutSx2 = { display: "grid", gridTemplateColumns: { xs: "1fr", md: "5fr 7fr" }, gap: 3 } as const;
const skeletonRoundedBorderRadiusSx4 = { borderRadius: 2 } as const;
const boxWidthPtSx = { width: "100%", pt: 1 } as const;

interface StatSectionSkeletonProps {
  title?: string;
  chartHeight?: number;
  chartLayout?: "single" | "split";
  showChips?: boolean;
}

/**
 * Reusable Skeleton loader for dashboard stat sections.
 * Matches exact dimensions and grid layout to eliminate Cumulative Layout Shift (CLS = 0).
 */
export default function LibIuhStatSectionSkeleton({
  title,
  chartHeight = 280,
  chartLayout = "single",
  showChips = false,
}: StatSectionSkeletonProps) {
  return (
    <LibIuhDashboardCard
      title={title}
      subtitle="Đang tải dữ liệu và biểu đồ phân tích..."
      actions={<LibIuhSkeleton variant="rounded" width={80} height={30} sx={skeletonRoundedBorderRadiusSx} />}
    >
      <LibIuhStack spacing={3} data-testid="stat-section-skeleton">
        {/* 4 KPI Cards Skeleton */}
        <LibIuhBox
          sx={boxLayoutSx}
        >
          {Array.from({ length: 4 }).map((_, idx) => (
            <LibIuhPaperOutlinedBorderRadiusP
              key={idx}
              variant="outlined"
            >
              {/* Icon avatar + label */}
              <LibIuhStack direction="row" spacing={1.5} sx={stackAlignItemsMbSx}>
                <LibIuhSkeleton variant="rounded" width={36} height={36} sx={skeletonRoundedBorderRadiusSx2} />
                <LibIuhSkeleton variant="text" width="60%" height={16} />
              </LibIuhStack>
              {/* Big value */}
              <LibIuhSkeleton variant="text" width="75%" height={36} sx={skeletonTextMbSx} />
              {/* Delta / subtext */}
              <LibIuhSkeleton variant="text" width="50%" height={14} />
            </LibIuhPaperOutlinedBorderRadiusP>
          ))}
        </LibIuhBox>

        {/* Optional Condition Chips Row */}
        {showChips && (
          <LibIuhBox
            sx={boxPBorderRadiusSx}
          >
            <LibIuhSkeleton variant="text" width={180} height={20} sx={skeletonTextMbSx2} />
            <LibIuhStack direction="row" spacing={1} useFlexGap sx={stackFlexWrapSx}>
              {Array.from({ length: 5 }).map((_, i) => (
                <LibIuhSkeleton
                  key={i}
                  variant="rounded"
                  width={110 + (i % 3) * 20}
                  height={32}
                  sx={skeletonRoundedBorderRadiusSx3}
                />
              ))}
            </LibIuhStack>
          </LibIuhBox>
        )}

        {/* Chart Skeleton */}
        {chartLayout === "split" ? (
          <LibIuhBox sx={boxLayoutSx2}>
            <LibIuhBox>
              <LibIuhSkeleton variant="text" width={160} height={22} sx={skeletonTextMbSx2} />
              <LibIuhSkeleton
                variant="rounded"
                width="100%"
                height={chartHeight}
                sx={skeletonRoundedBorderRadiusSx4}
              />
            </LibIuhBox>
            <LibIuhBox>
              <LibIuhSkeleton variant="text" width={220} height={22} sx={skeletonTextMbSx2} />
              <LibIuhSkeleton
                variant="rounded"
                width="100%"
                height={chartHeight}
                sx={skeletonRoundedBorderRadiusSx4}
              />
            </LibIuhBox>
          </LibIuhBox>
        ) : (
          <LibIuhBox sx={boxWidthPtSx}>
            <LibIuhSkeleton variant="text" width={200} height={22} sx={skeletonTextMbSx2} />
            <LibIuhSkeleton
              variant="rounded"
              width="100%"
              height={chartHeight}
              sx={skeletonRoundedBorderRadiusSx4}
            />
          </LibIuhBox>
        )}
      </LibIuhStack>
    </LibIuhDashboardCard>
  );
}
