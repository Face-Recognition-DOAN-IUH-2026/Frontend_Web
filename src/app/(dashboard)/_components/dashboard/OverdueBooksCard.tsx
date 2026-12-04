"use client";


import { LibIuhBox, LibIuhButton, LibIuhStack, LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableContainer, LibIuhTableHead, LibIuhTableRow, LibIuhBoldText, LibIuhMonospaceText, LibIuhBoldTableCell, LibIuhBoldChip } from "@/shared/primitives";
import Link from "next/link";
import { useMemo } from "react";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import WarningAmberIcon from "@mui/icons-material/WarningAmberOutlined";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import type { BorrowRecord } from "@/lib/types";

const warningAmberIconFontSizeColorSx = { fontSize: 40, color: "text.disabled" } as const;
const tableContainerMaxHeightOverflowYSx = { maxHeight: 320, overflowY: "auto" } as const;
const tableCellFontFamilySx = { fontFamily: "monospace" } as const;

const DAY_MS = 86400000;

interface OverdueRow {
  id: string;
  title: string;
  barcode: string;
  dueDate: string;
  daysOverdue: number;
}

export default function OverdueBooksCard({ borrows }: { borrows: BorrowRecord[] }) {
  const rows: OverdueRow[] = useMemo(() => {
    const now = Date.now();
    return borrows
      .filter((r) => r.status === "borrowed" && r.due_at && new Date(r.due_at).getTime() < now)
      .map((r) => ({
        id: r.id,
        title: r.book?.title || `Sách #${r.book_id.slice(0, 8)}`,
        barcode: r.copy?.barcode || "—",
        dueDate: new Date(r.due_at).toLocaleDateString("vi-VN"),
        daysOverdue: Math.max(1, Math.ceil((now - new Date(r.due_at).getTime()) / DAY_MS)),
      }))
      .sort((a, b) => b.daysOverdue - a.daysOverdue)
      .slice(0, 8);
  }, [borrows]);

  return (
    <LibIuhDashboardCard
      title="Sách quá hạn"
      subtitle={rows.length > 0 ? `${rows.length} cuốn cần thu hồi` : undefined}
      actions={
        <LibIuhButton component={Link} href="/return" endIcon={<ArrowForwardIcon />} size="small">
          Đi đến trang trả sách
        </LibIuhButton>
      }
      noPadding
    >
      {rows.length === 0 ? (
        <LibIuhEmptyState
          icon={<WarningAmberIcon sx={warningAmberIconFontSizeColorSx} />}
          title="Không có sách quá hạn"
          description="Tất cả sách đang mượn đều còn trong hạn"
        />
      ) : (
        <LibIuhTableContainer sx={tableContainerMaxHeightOverflowYSx}>
          <LibIuhTable size="small">
            <LibIuhTableHead>
              <LibIuhTableRow>
                <LibIuhBoldTableCell>Sách</LibIuhBoldTableCell>
                <LibIuhBoldTableCell>Hạn trả</LibIuhBoldTableCell>
                <LibIuhBoldTableCell align="right">Trễ hạn</LibIuhBoldTableCell>
              </LibIuhTableRow>
            </LibIuhTableHead>
            <LibIuhTableBody>
              {rows.map((row) => (
                <LibIuhTableRow key={row.id} hover>
                  <LibIuhTableCell>
                    <LibIuhBoldText variant="body2" noWrap title={row.title}>
                      {row.title}
                    </LibIuhBoldText>
                    <LibIuhMonospaceText variant="caption" color="text.secondary">
                      {row.barcode}
                    </LibIuhMonospaceText>
                  </LibIuhTableCell>
                  <LibIuhTableCell sx={tableCellFontFamilySx}>{row.dueDate}</LibIuhTableCell>
                  <LibIuhTableCell align="right">
                    <LibIuhBoldChip size="small" color="error" label={`quá hạn ${row.daysOverdue} ngày`} />
                  </LibIuhTableCell>
                </LibIuhTableRow>
              ))}
            </LibIuhTableBody>
          </LibIuhTable>
        </LibIuhTableContainer>
      )}
    </LibIuhDashboardCard>
  );
}
