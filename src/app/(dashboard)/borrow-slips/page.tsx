"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { BorrowSlipEffectiveStatus, BorrowSlipListItem, BorrowSlipListResponse } from "@/interface/Iborrow";
import api, { getErrorMessage } from "@/lib/api-client";
import { usePermission, getPermissionDeniedReason } from "@/lib/permission-context";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhPageBody from "@/shared/LibIuhPageBody";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhFilterTabs from "@/shared/LibIuhFilterTabs";
import LibIuhSearchField from "@/shared/LibIuhSearchField";
import LibIuhMoreActions from "@/shared/LibIuhMoreActions";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import LibIuhPageErrorState from "@/shared/LibIuhPageErrorState";
import {
  LibIuhBox,
  LibIuhButton,
  LibIuhChip,
  LibIuhSkeleton,
  LibIuhStack,
  LibIuhTable,
  LibIuhTableBody,
  LibIuhTableCell,
  LibIuhTableContainer,
  LibIuhTableHead,
  LibIuhTablePagination,
  LibIuhTablePrimaryText,
  LibIuhTableRow,
  LibIuhTooltip,
  LibIuhTypography,
} from "@/shared/primitives";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";

type SlipStatusTab = "all" | BorrowSlipEffectiveStatus;

const STATUS_META: Record<BorrowSlipEffectiveStatus, { label: string; color: "warning" | "success" | "error" }> = {
  active: { label: "Chưa trả", color: "warning" },
  returned: { label: "Đã trả", color: "success" },
  overdue: { label: "Quá hạn", color: "error" },
};

function formatDate(value?: string | null): string {
  if (!value) return "—";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "—" : d.toLocaleDateString("vi-VN");
}

export default function BorrowSlipsPage() {
  const router = useRouter();
  const { can, loading: permLoading } = usePermission();
  const canReadBorrows = can("borrows", "read");
  const canCreateBorrow = can("borrows", "create");
  const [statusTab, setStatusTab] = useState<SlipStatusTab>("all");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [items, setItems] = useState<BorrowSlipListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [counts, setCounts] = useState<BorrowSlipListResponse["counts"]>({
    all: 0,
    active: 0,
    returned: 0,
    overdue: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(0);
    }, 350);
    return () => clearTimeout(timer);
  }, [search]);

  const loadSlips = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.listBorrowSlips({
        status: statusTab,
        search: debouncedSearch || undefined,
        skip: page * rowsPerPage,
        limit: rowsPerPage,
      });
      setItems(res.items || []);
      setTotal(res.total || 0);
      if (res.counts) setCounts(res.counts);
    } catch (err) {
      setError(getErrorMessage(err) || "Không thể tải danh sách phiếu mượn.");
    } finally {
      setLoading(false);
    }
  }, [statusTab, debouncedSearch, page, rowsPerPage]);

  useEffect(() => {
    if (permLoading || !canReadBorrows) {
      if (!permLoading) setLoading(false);
      return;
    }
    void loadSlips();
  }, [loadSlips, permLoading, canReadBorrows]);

  const filterOptions = [
    { value: "all" as const, label: `Tất cả (${counts.all})` },
    { value: "active" as const, label: `Chưa trả (${counts.active})` },
    { value: "returned" as const, label: `Đã trả (${counts.returned})` },
    { value: "overdue" as const, label: `Quá hạn (${counts.overdue})` },
  ];

  if (!permLoading && !canReadBorrows) {
    return (
      <LibIuhEmptyState
        icon={<ReceiptLongOutlinedIcon sx={{ fontSize: 56, opacity: 0.35 }} />}
        title="Không có quyền xem phiếu mượn"
        description="Bạn cần quyền xem mượn / trả sách (borrows:read) để truy cập màn hình này."
      />
    );
  }

  return (
    <LibIuhStack spacing={3}>
      <LibIuhPageHeader
        title="Quản lý phiếu mượn"
        subtitle="Danh sách tất cả phiếu mượn, theo dõi trạng thái trả sách và xem chi tiết từng phiếu."
        icon={ReceiptLongOutlinedIcon}
        onRefresh={loadSlips}
        actions={
          <LibIuhTooltip title={!canCreateBorrow ? getPermissionDeniedReason("borrows", "create") : ""}>
            <span>
              <LibIuhButton
                component={canCreateBorrow ? Link : "button"}
                href={canCreateBorrow ? "/borrow" : undefined}
                disabled={!canCreateBorrow}
                variant="contained"
                startIcon={<AddOutlinedIcon />}
              >
                Tạo phiếu mượn
              </LibIuhButton>
            </span>
          </LibIuhTooltip>
        }
      />

      <LibIuhPageBody>
        <LibIuhDashboardCard>
          <LibIuhStack spacing={2}>
            <LibIuhStack
              direction={{ xs: "column", md: "row" }}
              spacing={2}
              sx={{ justifyContent: "space-between", alignItems: { xs: "stretch", md: "center" } }}
            >
              <LibIuhFilterTabs
                value={statusTab}
                options={filterOptions}
                onChange={(val) => {
                  setStatusTab(val);
                  setPage(0);
                }}
              />
              <LibIuhSearchField
                value={search}
                onChange={setSearch}
                placeholder="Tìm tên người mượn, MSSV, mã phiếu..."
              />
            </LibIuhStack>

            {error ? (
              <LibIuhPageErrorState message={error} onRetry={loadSlips} />
            ) : loading ? (
              <LibIuhStack spacing={1.5}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <LibIuhSkeleton key={i} variant="rounded" height={52} />
                ))}
              </LibIuhStack>
            ) : items.length === 0 ? (
              <LibIuhEmptyState
                icon={<ReceiptLongOutlinedIcon sx={{ fontSize: 56, opacity: 0.3 }} />}
                title="Không có phiếu mượn nào"
                description="Không tìm thấy phiếu mượn phù hợp với bộ lọc hiện tại."
                action={
                  canCreateBorrow ? (
                    <LibIuhButton
                      component={Link}
                      href="/borrow"
                      variant="contained"
                      startIcon={<AddOutlinedIcon />}
                    >
                      Tạo phiếu mượn
                    </LibIuhButton>
                  ) : undefined
                }
              />
            ) : (
              <>
                <LibIuhTableContainer>
                  <LibIuhTable>
                    <LibIuhTableHead>
                      <LibIuhTableRow>
                        <LibIuhTableCell sx={{ fontWeight: 700 }}>Người mượn</LibIuhTableCell>
                        <LibIuhTableCell sx={{ fontWeight: 700 }} align="center">Số sách mượn</LibIuhTableCell>
                        <LibIuhTableCell sx={{ fontWeight: 700 }}>Ngày mượn</LibIuhTableCell>
                        <LibIuhTableCell sx={{ fontWeight: 700 }} align="center">Trạng thái</LibIuhTableCell>
                        <LibIuhTableCell sx={{ fontWeight: 700 }} align="right">Thao tác</LibIuhTableCell>
                      </LibIuhTableRow>
                    </LibIuhTableHead>
                    <LibIuhTableBody>
                      {items.map((slip) => {
                        const meta = STATUS_META[slip.effective_status] || STATUS_META.active;
                        const borrowerName = slip.patron?.full_name || slip.patron?.student_code || "Độc giả";
                        return (
                          <LibIuhTableRow
                            key={slip.id}
                            hover
                            sx={{ cursor: "pointer" }}
                            onClick={() => router.push(`/borrow-slips/${slip.id}`)}
                          >
                            <LibIuhTableCell>
                              <LibIuhBox sx={{ minWidth: 0 }}>
                                <LibIuhTablePrimaryText>{borrowerName}</LibIuhTablePrimaryText>
                                <LibIuhTypography variant="caption" color="text.secondary" sx={{ display: "block", fontFamily: "JetBrains Mono, monospace" }}>
                                  {slip.slip_code}
                                </LibIuhTypography>
                              </LibIuhBox>
                            </LibIuhTableCell>
                            <LibIuhTableCell align="center" sx={{ fontWeight: 600 }}>
                              {slip.total_items}
                            </LibIuhTableCell>
                            <LibIuhTableCell>{formatDate(slip.borrow_at)}</LibIuhTableCell>
                            <LibIuhTableCell align="center">
                              <LibIuhChip size="small" label={meta.label} color={meta.color} sx={{ fontWeight: 700 }} />
                            </LibIuhTableCell>
                            <LibIuhTableCell align="right" onClick={(e) => e.stopPropagation()}>
                              <LibIuhMoreActions
                                label="Thao tác phiếu mượn"
                                actions={[
                                  {
                                    key: "detail",
                                    label: "Xem chi tiết",
                                    icon: <VisibilityOutlinedIcon fontSize="small" />,
                                    onClick: () => router.push(`/borrow-slips/${slip.id}`),
                                  },
                                ]}
                              />
                            </LibIuhTableCell>
                          </LibIuhTableRow>
                        );
                      })}
                    </LibIuhTableBody>
                  </LibIuhTable>
                </LibIuhTableContainer>

                <LibIuhTablePagination
                  component="div"
                  count={total}
                  page={page}
                  onPageChange={(_, nextPage) => setPage(nextPage)}
                  rowsPerPage={rowsPerPage}
                  onRowsPerPageChange={(e) => {
                    setRowsPerPage(parseInt(e.target.value, 10));
                    setPage(0);
                  }}
                  rowsPerPageOptions={[10, 20, 50]}
                  labelRowsPerPage="Số dòng mỗi trang:"
                />
              </>
            )}
          </LibIuhStack>
        </LibIuhDashboardCard>
      </LibIuhPageBody>
    </LibIuhStack>
  );
}
