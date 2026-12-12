"use client";

import type { BorrowRecord } from "@/interface/Iborrow";
import {
  LibIuhAvatar,
  LibIuhBox,
  LibIuhChip,
  LibIuhPaper,
  LibIuhStack,
  LibIuhTable,
  LibIuhTableBody,
  LibIuhTableCell,
  LibIuhTableContainer,
  LibIuhTableHead,
  LibIuhTablePrimaryText,
  LibIuhTableRow,
  LibIuhTypography,
} from "@/shared/primitives";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import BookIcon from "@mui/icons-material/MenuBookOutlined";

interface BorrowSlipItemsListProps {
  items: BorrowRecord[];
}

function formatDate(value?: string | null): string {
  if (!value) return "—";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "—" : d.toLocaleDateString("vi-VN");
}

function formatVnd(value?: number | null): string {
  if (!value || value <= 0) return "0 đ";
  return `${Number(value).toLocaleString("vi-VN")} đ`;
}

function getRecordStatusMeta(record: BorrowRecord): { label: string; color: "success" | "warning" | "error" | "default" } {
  if (record.return_at || record.status === "returned") {
    return { label: "Đã trả", color: "success" };
  }
  const dueTime = record.due_at ? new Date(record.due_at).getTime() : NaN;
  if (!Number.isNaN(dueTime) && dueTime < Date.now()) {
    return { label: "Quá hạn", color: "error" };
  }
  return { label: "Đang mượn", color: "warning" };
}

function renderReturnNoteChip(note?: string | null) {
  if (!note) return null;
  const trimmed = note.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("[TRẢ HỘ")) {
    return (
      <LibIuhChip
        size="small"
        color="warning"
        variant="outlined"
        label={trimmed}
        sx={{ mt: 0.5, height: "auto", "& .MuiChip-label": { whiteSpace: "normal", py: 0.25 }, fontSize: "0.7rem", fontWeight: 600 }}
      />
    );
  }
  if (trimmed.startsWith("[TRẢ NGOÀI CỔNG]")) {
    return (
      <LibIuhChip
        size="small"
        color="info"
        variant="outlined"
        label={trimmed}
        sx={{ mt: 0.5, height: "auto", "& .MuiChip-label": { whiteSpace: "normal", py: 0.25 }, fontSize: "0.7rem", fontWeight: 600 }}
      />
    );
  }
  return (
    <LibIuhTypography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
      Ghi chú: {trimmed}
    </LibIuhTypography>
  );
}

/**
 * Component hiển thị danh sách sách trong một phiếu mượn.
 * - Khi chỉ có 1 bản ghi (layout single-row): hiển thị dạng card hàng ngang gọn gàng.
 * - Khi có nhiều bản ghi (layout multi-row): hiển thị dạng bảng có phân cách rõ ràng.
 */
export default function BorrowSlipItemsList({ items }: BorrowSlipItemsListProps) {
  if (!items || items.length === 0) {
    return (
      <LibIuhEmptyState
        icon={<BookIcon sx={{ fontSize: 48, opacity: 0.35 }} />}
        title="Không có sách trong phiếu mượn"
        description="Phiếu mượn này hiện chưa có bản ghi sách nào."
      />
    );
  }

  // Chế độ 1 row (tương ứng Figma node 2087-1144)
  if (items.length === 1) {
    const record = items[0];
    const statusMeta = getRecordStatusMeta(record);
    const totalFee = (Number(record.fine_amount) || 0) + (Number(record.damage_fee) || 0);
    return (
      <LibIuhPaper
        variant="outlined"
        sx={{
          p: 2,
          borderRadius: 2,
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "flex-start", sm: "center" },
          gap: 2,
        }}
      >
        {record.book?.cover_url ? (
          <LibIuhBox
            component="img"
            src={record.book.cover_url}
            alt={record.book.title}
            sx={{ width: 52, height: 72, objectFit: "cover", borderRadius: 1, flexShrink: 0, border: 1, borderColor: "divider" }}
          />
        ) : (
          <LibIuhAvatar variant="rounded" sx={{ width: 52, height: 72, bgcolor: "action.hover", color: "text.secondary", flexShrink: 0 }}>
            <BookIcon />
          </LibIuhAvatar>
        )}

        <LibIuhBox sx={{ flex: 1, minWidth: 0 }}>
          <LibIuhTypography variant="subtitle1" sx={{ fontWeight: 700 }} noWrap>
            {record.book?.title || "Sách không rõ tên"}
          </LibIuhTypography>
          <LibIuhTypography variant="caption" color="text.secondary" sx={{ display: "block", fontFamily: "JetBrains Mono, monospace" }}>
            {record.copy?.barcode || record.book?.isbn || "—"}
          </LibIuhTypography>
          <LibIuhStack direction="row" spacing={2} sx={{ mt: 0.75, flexWrap: "wrap" }}>
            <LibIuhTypography variant="caption" color="text.secondary">
              Ngày mượn: <strong>{formatDate(record.borrow_at)}</strong>
            </LibIuhTypography>
            <LibIuhTypography variant="caption" color="text.secondary">
              Hạn trả: <strong>{formatDate(record.due_at)}</strong>
            </LibIuhTypography>
            {record.return_at ? (
              <LibIuhTypography variant="caption" color="text.secondary">
                Ngày trả: <strong>{formatDate(record.return_at)}</strong>
              </LibIuhTypography>
            ) : null}
            {totalFee > 0 ? (
              <LibIuhTypography variant="caption" color="error.main">
                Phí phạt: <strong>{formatVnd(totalFee)}</strong>
              </LibIuhTypography>
            ) : null}
          </LibIuhStack>
          {renderReturnNoteChip(record.note)}
        </LibIuhBox>

        <LibIuhChip size="small" label={statusMeta.label} color={statusMeta.color} sx={{ fontWeight: 700, flexShrink: 0 }} />
      </LibIuhPaper>
    );
  }

  // Chế độ nhiều row (tương ứng Figma node 2087-1204)
  return (
    <LibIuhTableContainer component={LibIuhPaper} variant="outlined" sx={{ borderRadius: 2 }}>
      <LibIuhTable size="small">
        <LibIuhTableHead>
          <LibIuhTableRow>
            <LibIuhTableCell sx={{ fontWeight: 700 }}>Sách</LibIuhTableCell>
            <LibIuhTableCell sx={{ fontWeight: 700 }}>Ngày mượn</LibIuhTableCell>
            <LibIuhTableCell sx={{ fontWeight: 700 }}>Hạn trả</LibIuhTableCell>
            <LibIuhTableCell sx={{ fontWeight: 700 }}>Ngày trả</LibIuhTableCell>
            <LibIuhTableCell sx={{ fontWeight: 700 }} align="right">Phí phạt</LibIuhTableCell>
            <LibIuhTableCell sx={{ fontWeight: 700 }} align="center">Trạng thái</LibIuhTableCell>
          </LibIuhTableRow>
        </LibIuhTableHead>
        <LibIuhTableBody>
          {items.map((record) => {
            const statusMeta = getRecordStatusMeta(record);
            const totalFee = (Number(record.fine_amount) || 0) + (Number(record.damage_fee) || 0);
            return (
              <LibIuhTableRow key={record.id} hover>
                <LibIuhTableCell>
                  <LibIuhStack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                    {record.book?.cover_url ? (
                      <LibIuhBox
                        component="img"
                        src={record.book.cover_url}
                        alt={record.book.title}
                        sx={{ width: 36, height: 50, objectFit: "cover", borderRadius: 0.75, flexShrink: 0, border: 1, borderColor: "divider" }}
                      />
                    ) : (
                      <LibIuhAvatar variant="rounded" sx={{ width: 36, height: 50, bgcolor: "action.hover", color: "text.secondary", flexShrink: 0 }}>
                        <BookIcon fontSize="small" />
                      </LibIuhAvatar>
                    )}
                    <LibIuhBox sx={{ minWidth: 0 }}>
                      <LibIuhTablePrimaryText>{record.book?.title || "Sách không rõ tên"}</LibIuhTablePrimaryText>
                      <LibIuhTypography variant="caption" color="text.secondary" sx={{ display: "block", fontFamily: "JetBrains Mono, monospace" }}>
                        {record.copy?.barcode || record.book?.isbn || "—"}
                      </LibIuhTypography>
                      {renderReturnNoteChip(record.note)}
                    </LibIuhBox>
                  </LibIuhStack>
                </LibIuhTableCell>
                <LibIuhTableCell>{formatDate(record.borrow_at)}</LibIuhTableCell>
                <LibIuhTableCell>{formatDate(record.due_at)}</LibIuhTableCell>
                <LibIuhTableCell>{formatDate(record.return_at)}</LibIuhTableCell>
                <LibIuhTableCell align="right" sx={{ color: totalFee > 0 ? "error.main" : "text.secondary", fontWeight: totalFee > 0 ? 700 : 400 }}>
                  {formatVnd(totalFee)}
                </LibIuhTableCell>
                <LibIuhTableCell align="center">
                  <LibIuhChip size="small" label={statusMeta.label} color={statusMeta.color} sx={{ fontWeight: 700 }} />
                </LibIuhTableCell>
              </LibIuhTableRow>
            );
          })}
        </LibIuhTableBody>
      </LibIuhTable>
    </LibIuhTableContainer>
  );
}
