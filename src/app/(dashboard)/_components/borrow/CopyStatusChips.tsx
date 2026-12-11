"use client";

import { LibIuhChip, LibIuhStack } from "@/shared/primitives";
import {
  CONDITION_LABELS,
  COPY_STATUS_LABELS,
  getConditionColor,
  getStatusColor,
  type CopyCondition,
  type CopyStatus,
} from "@/lib/constants/copy";

const chipRowSx = { flexShrink: 0, alignItems: "center" } as const;
const conditionChipSx = { fontSize: "0.68rem", height: 20 } as const;
const statusChipSx = { fontSize: "0.68rem", height: 20, fontWeight: 600, minWidth: 70 } as const;

interface CopyStatusChipsProps {
  condition?: string | null;
  status?: string | null;
  isAvailable?: boolean;
}

/** Hiển thị cụm chip tình trạng vật lý và trạng thái sẵn sàng của một bản sao sách trong kết quả tìm kiếm. */
export default function CopyStatusChips({ condition, status, isAvailable }: CopyStatusChipsProps) {
  const statusLabel = status
    ? COPY_STATUS_LABELS[status as CopyStatus] || status
    : isAvailable
      ? "Sẵn sàng"
      : "Đã mượn / Bảo trì";
  const statusColor = status
    ? getStatusColor(status)
    : isAvailable
      ? "success"
      : "default";

  return (
    <LibIuhStack direction="row" spacing={0.75} sx={chipRowSx}>
      {condition ? (
        <LibIuhChip
          size="small"
          variant="outlined"
          label={CONDITION_LABELS[condition as CopyCondition] || condition}
          color={getConditionColor(condition)}
          sx={conditionChipSx}
        />
      ) : null}
      <LibIuhChip
        size="small"
        label={statusLabel}
        color={statusColor}
        sx={statusChipSx}
      />
    </LibIuhStack>
  );
}
