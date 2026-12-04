"use client";




import { LibIuhBox, LibIuhPaper, LibIuhSkeleton, LibIuhStack } from "@/shared/primitives";
import { styled } from "@mui/material/styles";

const paperOutlinedPBorderRadiusSx = { p: 2, borderRadius: 2, bgcolor: "background.paper" } as const;
const LibIuhPaperOutlinedPBorderRadius = styled(LibIuhPaper)(({ theme }) => theme.unstable_sx(paperOutlinedPBorderRadiusSx)) as typeof LibIuhPaper;
const stackPbMbSx = { pb: 1.5, mb: 1.5, borderBottom: 1, borderColor: "divider" } as const;
const skeletonRoundedBorderRadiusSx = { borderRadius: 1 } as const;
interface TableSkeletonProps {
  columns?: number;
  rows?: number;
  height?: number;
}

export default function LibIuhTableSkeleton({
  columns = 5,
  rows = 6,
  height = 40,
}: TableSkeletonProps) {
  const colWidths = ["20%", "30%", "15%", "15%", "20%"];

  return (
    <LibIuhPaperOutlinedPBorderRadius variant="outlined">
      {/* Header row */}
      <LibIuhStack direction="row" spacing={2} sx={stackPbMbSx}>
        {Array.from({ length: columns }).map((_, i) => (
          <LibIuhBox key={i} sx={{ width: colWidths[i % colWidths.length], flexShrink: 0 }}>
            <LibIuhSkeleton variant="text" height={24} width="70%" />
          </LibIuhBox>
        ))}
      </LibIuhStack>

      {/* Body rows */}
      <LibIuhStack spacing={1.5}>
        {Array.from({ length: rows }).map((_, rowIdx) => (
          <LibIuhStack
            key={rowIdx}
            direction="row"
            spacing={2}
            sx={{
              py: 0.75,
              alignItems: "center",
              borderBottom: rowIdx < rows - 1 ? "1px solid" : "none",
              borderColor: "divider",
            }}
          >
            {Array.from({ length: columns }).map((_, colIdx) => (
              <LibIuhBox key={colIdx} sx={{ width: colWidths[colIdx % colWidths.length], flexShrink: 0 }}>
                <LibIuhSkeleton
                  variant="rounded"
                  height={height - 16}
                  width={colIdx === 0 ? "85%" : colIdx === 1 ? "95%" : "60%"}
                  sx={skeletonRoundedBorderRadiusSx}
                />
              </LibIuhBox>
            ))}
          </LibIuhStack>
        ))}
      </LibIuhStack>
    </LibIuhPaperOutlinedPBorderRadius>
  );
}
