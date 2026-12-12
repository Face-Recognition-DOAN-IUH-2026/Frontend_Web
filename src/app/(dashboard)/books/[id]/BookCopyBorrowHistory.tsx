"use client";

import { useEffect, useState } from "react";
import type { BookCopy, BookCopyBorrowHistoryItem, BookCopyBorrowHistoryResponse } from "@/interface/Ibooks";
import api, { getErrorMessage } from "@/lib/api-client";
import { CONDITION_LABELS, getConditionColor, type CopyCondition } from "@/lib/constants/copy";
import { formatDate } from "@/lib/utils";
import LibIuhDataTable, { type DataTableColumn } from "@/shared/LibIuhDataTable";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import LibIuhStatusChip from "@/shared/LibIuhStatusChip";
import LibIuhTypography from "@/shared/LibIuhTypography";
import { LibIuhAlert, LibIuhButton, LibIuhChip, LibIuhLinearProgress, LibIuhMenuItem, LibIuhStack, LibIuhTextField } from "@/shared/primitives";

const columns: DataTableColumn<BookCopyBorrowHistoryItem>[] = [
  { key: "barcode", label: "Mã vạch", width: 160 },
  {
    key: "slip_id", label: "Phiếu mượn", width: 286,
    render: (_, row) => (
      <LibIuhStack sx={{ minWidth: 0 }}>
        <LibIuhTypography noWrap sx={{ fontWeight: 600 }} title={row.patron_name ?? undefined}>
          {row.patron_name || "Chưa cập nhật người mượn"}
        </LibIuhTypography>
        <LibIuhTypography noWrap variant="caption" color="text.secondary" title={row.slip_id ?? undefined}>
          {row.slip_id || "Không có mã phiếu"}
        </LibIuhTypography>
      </LibIuhStack>
    ),
  },
  { key: "borrow_at", label: "Ngày mượn", width: 125, render: (_, row) => formatDate(row.borrow_at) },
  { key: "due_at", label: "Hạn trả", width: 125, render: (_, row) => formatDate(row.due_at) },
  { key: "return_at", label: "Ngày trả", width: 125, render: (_, row) => row.return_at ? formatDate(row.return_at) : row.status === "returned" ? "Chưa ghi nhận" : "Chưa trả" },
  {
    key: "status", label: "Trạng thái", width: 120,
    render: (_, row) => (
      <LibIuhStatusChip status={row.status === "borrowed" && !row.return_at && Date.parse(row.due_at) < Date.now()
        ? "overdue" : row.status} />
    ),
  },
  {
    key: "return_condition", label: "Tình trạng khi trả", width: 165,
    render: (_, row) => row.return_condition ? (
      <LibIuhChip size="small" label={CONDITION_LABELS[row.return_condition as CopyCondition] || row.return_condition}
        color={getConditionColor(row.return_condition)} />
    ) : "Chưa ghi nhận",
  },
];

function CopyBorrowHistoryTable({ bookId, copyId }: { bookId: string; copyId: string }) {
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState<BookCopyBorrowHistoryResponse | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    api.getBookCopyBorrowHistory(bookId, copyId, {
      skip: page * pageSize,
      limit: pageSize,
      signal: controller.signal,
    }).then(response => {
      if (!controller.signal.aborted) setResult(response);
    }).catch(err => {
      if (!controller.signal.aborted) setError(getErrorMessage(err) || "Không thể tải lịch sử mượn của bản sao.");
    });
    return () => controller.abort();
  }, [bookId, copyId, page, pageSize, revision]);

  if (error) {
    return <LibIuhAlert severity="error" action={
      <LibIuhButton onClick={() => { setError(""); setResult(null); setRevision(value => value + 1); }}>Thử lại</LibIuhButton>
    }>{error}</LibIuhAlert>;
  }

  return <LibIuhDataTable columns={columns} rows={result?.items ?? []} loading={!result}
    getRowId={row => row.id} scrollX={1060} emptyTitle="Bản sao này chưa có lượt mượn"
    page={page} totalCount={result?.total} rowsPerPage={pageSize}
    onPageChange={value => { if (value !== page) { setResult(null); setPage(value); } }}
    onRowsPerPageChange={value => { setResult(null); setPage(0); setPageSize(value); }} />;
}

export default function BookCopyBorrowHistory({ bookId, copies, loading, error, onRetry }: {
  bookId: string;
  copies: BookCopy[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}) {
  const [selectedCopyId, setSelectedCopyId] = useState("");
  const selectedCopy = copies.find(copy => copy.id === selectedCopyId) ?? copies[0];

  if (loading) return <LibIuhLinearProgress aria-label="Đang tải bản sao" />;
  if (error) return <LibIuhAlert severity="error" action={<LibIuhButton onClick={onRetry}>Thử lại</LibIuhButton>}>{error}</LibIuhAlert>;
  if (!selectedCopy) return <LibIuhEmptyState title="Đầu sách chưa có bản sao" />;

  return (
    <LibIuhStack spacing={2}>
      <LibIuhTextField select size="small" label="Mã vạch bản sao" value={selectedCopy.id}
        sx={{ width: { xs: "100%", sm: 300 } }} onChange={event => setSelectedCopyId(event.target.value)}>
        {copies.map(copy => <LibIuhMenuItem key={copy.id} value={copy.id}>{copy.barcode}</LibIuhMenuItem>)}
      </LibIuhTextField>
      <CopyBorrowHistoryTable key={selectedCopy.id} bookId={bookId} copyId={selectedCopy.id} />
    </LibIuhStack>
  );
}
