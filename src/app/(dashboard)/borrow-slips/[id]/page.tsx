"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import type { BorrowSlipDetailResponse, BorrowSlipEffectiveStatus } from "@/interface/Iborrow";
import api, { getErrorMessage } from "@/lib/api-client";
import { usePermission } from "@/lib/permission-context";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhPageBody from "@/shared/LibIuhPageBody";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhLoadingOverlay from "@/shared/LibIuhLoadingOverlay";
import LibIuhPageErrorState from "@/shared/LibIuhPageErrorState";
import BorrowSlipItemsList from "@/app/(dashboard)/_components/borrow-slips/BorrowSlipItemsList";
import {
  LibIuhBox,
  LibIuhChip,
  LibIuhGrid,
  LibIuhStack,
  LibIuhTypography,
} from "@/shared/primitives";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";

const STATUS_META: Record<BorrowSlipEffectiveStatus, { label: string; color: "warning" | "success" | "error" }> = {
  active: { label: "Chưa trả", color: "warning" },
  returned: { label: "Đã trả", color: "success" },
  overdue: { label: "Quá hạn", color: "error" },
};

function formatDateTime(value?: string | null): string {
  if (!value) return "—";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "—" : d.toLocaleString("vi-VN");
}

function formatVnd(value: number): string {
  return `${value.toLocaleString("vi-VN")} đ`;
}

export default function BorrowSlipDetailPage() {
  const params = useParams<{ id: string }>();
  const { can, loading: permLoading } = usePermission();
  const canReadBorrows = can("borrows", "read");
  const slipId = params?.id;
  const [detail, setDetail] = useState<BorrowSlipDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDetail = useCallback(async () => {
    if (!slipId) return;
    setLoading(true);
    setError(null);
    try {
      const res = await api.getBorrowSlipDetail(slipId);
      setDetail(res);
    } catch (err) {
      setDetail(null);
      setError(getErrorMessage(err) || "Không thể tải chi tiết phiếu mượn.");
    } finally {
      setLoading(false);
    }
  }, [slipId]);

  useEffect(() => {
    if (permLoading || !canReadBorrows) {
      if (!permLoading) setLoading(false);
      return;
    }
    void loadDetail();
  }, [loadDetail, permLoading, canReadBorrows]);

  if (!permLoading && !canReadBorrows) {
    return (
      <LibIuhPageErrorState
        message="Bạn không có quyền xem chi tiết phiếu mượn (borrows:read)."
      />
    );
  }

  if (loading) {
    return <LibIuhLoadingOverlay loading message="Đang tải chi tiết phiếu mượn..." />;
  }

  if (error || !detail) {
    return (
      <LibIuhStack spacing={3}>
        <LibIuhPageHeader title="Chi tiết phiếu mượn" backHref="/borrow-slips" icon={ReceiptLongOutlinedIcon} />
        <LibIuhPageBody>
          <LibIuhPageErrorState message={error || "Không tìm thấy phiếu mượn."} onRetry={loadDetail} />
        </LibIuhPageBody>
      </LibIuhStack>
    );
  }

  const { slip, patron, records } = detail;
  const statusMeta = STATUS_META[slip.effective_status] || STATUS_META.active;
  const totalFines = records.reduce(
    (sum, r) => sum + (Number(r.fine_amount) || 0) + (Number(r.damage_fee) || 0),
    0,
  );

  return (
    <LibIuhStack spacing={3}>
      <LibIuhPageHeader
        title={`Chi tiết phiếu mượn • ${slip.slip_code}`}
        subtitle={`Người mượn: ${patron.full_name || patron.student_code}`}
        backHref="/borrow-slips"
        icon={ReceiptLongOutlinedIcon}
        onRefresh={loadDetail}
        actions={<LibIuhChip label={statusMeta.label} color={statusMeta.color} sx={{ fontWeight: 700 }} />}
      />

      <LibIuhPageBody>
        <LibIuhStack spacing={3}>
          <LibIuhGrid container spacing={2}>
            <LibIuhGrid size={{ xs: 12, md: 6 }}>
              <LibIuhDashboardCard title="Thông tin người mượn">
                <LibIuhStack spacing={1}>
                  <LibIuhBox>
                    <LibIuhTypography variant="caption" color="text.secondary">Họ và tên</LibIuhTypography>
                    <LibIuhTypography variant="body1" sx={{ fontWeight: 700 }}>{patron.full_name || "—"}</LibIuhTypography>
                  </LibIuhBox>
                  <LibIuhBox>
                    <LibIuhTypography variant="caption" color="text.secondary">Mã số sinh viên / Thẻ</LibIuhTypography>
                    <LibIuhTypography variant="body2">{patron.student_code || patron.card_number || "—"}</LibIuhTypography>
                  </LibIuhBox>
                  <LibIuhBox>
                    <LibIuhTypography variant="caption" color="text.secondary">Email</LibIuhTypography>
                    <LibIuhTypography variant="body2">{patron.email || "—"}</LibIuhTypography>
                  </LibIuhBox>
                </LibIuhStack>
              </LibIuhDashboardCard>
            </LibIuhGrid>

            <LibIuhGrid size={{ xs: 12, md: 6 }}>
              <LibIuhDashboardCard title="Thông tin phiếu mượn">
                <LibIuhStack spacing={1}>
                  <LibIuhBox>
                    <LibIuhTypography variant="caption" color="text.secondary">Mã phiếu</LibIuhTypography>
                    <LibIuhTypography variant="body1" sx={{ fontWeight: 700, fontFamily: "JetBrains Mono, monospace" }}>
                      {slip.slip_code}
                    </LibIuhTypography>
                  </LibIuhBox>
                  <LibIuhBox>
                    <LibIuhTypography variant="caption" color="text.secondary">Ngày mượn / Hạn trả</LibIuhTypography>
                    <LibIuhTypography variant="body2">
                      {formatDateTime(slip.borrow_at)} → {formatDateTime(slip.due_at)}
                    </LibIuhTypography>
                  </LibIuhBox>
                  <LibIuhBox>
                    <LibIuhTypography variant="caption" color="text.secondary">Tổng số sách / Chưa trả / Phí phạt</LibIuhTypography>
                    <LibIuhTypography variant="body2">
                      <strong>{slip.total_items}</strong> cuốn • Chưa trả: <strong>{slip.unreturned_count}</strong> • Phí phạt:{" "}
                      <strong style={{ color: totalFines > 0 ? "#d32f2f" : undefined }}>{formatVnd(totalFines)}</strong>
                    </LibIuhTypography>
                  </LibIuhBox>
                  {slip.note ? (
                    <LibIuhBox>
                      <LibIuhTypography variant="caption" color="text.secondary">Ghi chú</LibIuhTypography>
                      <LibIuhTypography variant="body2">{slip.note}</LibIuhTypography>
                    </LibIuhBox>
                  ) : null}
                </LibIuhStack>
              </LibIuhDashboardCard>
            </LibIuhGrid>
          </LibIuhGrid>

          <LibIuhDashboardCard title={`Danh sách sách trong phiếu (${records.length} cuốn)`}>
            <BorrowSlipItemsList items={records} />
          </LibIuhDashboardCard>
        </LibIuhStack>
      </LibIuhPageBody>
    </LibIuhStack>
  );
}
