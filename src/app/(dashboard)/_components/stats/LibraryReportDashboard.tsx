"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import api, { getErrorMessage } from "@/lib/api-client";
import { usePermission, getPermissionDeniedReason } from "@/lib/permission-context";
import type { InventoryStats, LibraryReportStats } from "@/interface/Iborrow";
import type { UserPublic } from "@/interface/Iauth";
import type { StatsResponse } from "@/interface/Iaccess";
import {
  LibIuhAlert,
  LibIuhBox,
  LibIuhButton,
  LibIuhChip,
  LibIuhPaper,
  LibIuhStack,
  LibIuhTable,
  LibIuhTableBody,
  LibIuhTableCell,
  LibIuhTableContainer,
  LibIuhTableHead,
  LibIuhTableRow,
  LibIuhTextField,
  LibIuhTooltip,
  LibIuhTypography,
  LibIuhBoldText,
  LibIuhSpacedStack,
} from "@/shared/primitives";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhStatCard from "@/shared/LibIuhStatCard";
import LibIuhStatSectionSkeleton from "@/shared/LibIuhStatSectionSkeleton";
import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import BookIcon from "@mui/icons-material/MenuBookOutlined";
import SwapHorizIcon from "@mui/icons-material/SwapHorizOutlined";
import GroupsIcon from "@mui/icons-material/GroupsOutlined";
import AssessmentIcon from "@mui/icons-material/AssessmentOutlined";
import FileDownloadIcon from "@mui/icons-material/FileDownloadOutlined";
import PrintIcon from "@mui/icons-material/PrintOutlined";
import RefreshIcon from "@mui/icons-material/RefreshOutlined";

type PeriodKey = "month" | "semester" | "year";

const PERIOD_DAYS: Record<PeriodKey, { label: string; days: number }> = {
  month: { label: "Tháng (30 ngày)", days: 30 },
  semester: { label: "Học kỳ (120 ngày)", days: 120 },
  year: { label: "Năm (365 ngày)", days: 365 },
};

const grid4Sx = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" },
  gap: 2,
} as const;

const grid2Sx = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" },
  gap: 3,
} as const;

export default function LibraryReportDashboard() {
  const [period, setPeriod] = useState<PeriodKey>("month");
  const [report, setReport] = useState<LibraryReportStats | null>(null);
  const [inventory, setInventory] = useState<InventoryStats | null>(null);
  const [accessStats, setAccessStats] = useState<StatsResponse | null>(null);
  const [users, setUsers] = useState<UserPublic[]>([]);
  const [actualCounts, setActualCounts] = useState<Record<string, string>>({});
  const { can } = usePermission();
  const canPrintStats = can("stats", "print");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadAll = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const end = new Date();
      const start = new Date(end.getTime() - PERIOD_DAYS[period].days * 24 * 60 * 60 * 1000);
      const [repRes, invRes, accRes, usersRes] = await Promise.all([
        api.getLibraryReportStats(start.toISOString(), end.toISOString()),
        api.getInventoryStats(),
        api.getStats().catch(() => null),
        api.listUsers({ skip: 0, limit: 500 }).catch(() => ({ users: [], total: 0 })),
      ]);
      setReport(repRes);
      setInventory(invRes);
      setAccessStats(accRes);
      setUsers((usersRes?.users ?? []) as UserPublic[]);
    } catch (err: any) {
      setError(getErrorMessage(err) || "Không thể tải dữ liệu báo cáo thư viện");
    } finally {
      setLoading(false);
    }
  }, [period]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const patronGroups = useMemo(() => {
    const userMap = new Map<string, UserPublic>();
    for (const u of users) userMap.set(u.id, u);

    const roleCounts: Record<string, { users: number; borrows: number; overdues: number }> = {
      patron: { users: 0, borrows: 0, overdues: 0 },
      staff: { users: 0, borrows: 0, overdues: 0 },
      admin: { users: 0, borrows: 0, overdues: 0 },
    };
    for (const u of users) {
      const r = u.role || "patron";
      if (!roleCounts[r]) roleCounts[r] = { users: 0, borrows: 0, overdues: 0 };
      roleCounts[r].users += 1;
    }

    const classMap: Record<string, { borrows: number; overdues: number }> = {};
    for (const pb of report?.patron_borrows ?? []) {
      const u = userMap.get(pb.patron_id);
      const r = u?.role || "patron";
      if (!roleCounts[r]) roleCounts[r] = { users: 0, borrows: 0, overdues: 0 };
      roleCounts[r].borrows += pb.borrow_count;
      roleCounts[r].overdues += pb.overdue_count;

      const cls = u?.class_name || u?.course || "Chưa gán lớp/đơn vị";
      if (!classMap[cls]) classMap[cls] = { borrows: 0, overdues: 0 };
      classMap[cls].borrows += pb.borrow_count;
      classMap[cls].overdues += pb.overdue_count;
    }

    const topClasses = Object.entries(classMap)
      .map(([name, val]) => ({ name, ...val }))
      .sort((a, b) => b.borrows - a.borrows)
      .slice(0, 6);

    return { roleCounts, topClasses };
  }, [users, report]);

  const inventoryAuditRows = useMemo(() => {
    const cats = (inventory?.categories ?? []).slice(0, 8);
    return cats.map((cat) => {
      const bookCount = cat.count;
      const rawActual = actualCounts[cat.name];
      const hasActual = rawActual !== undefined && rawActual.trim() !== "" && !Number.isNaN(Number(rawActual));
      const actual = hasActual ? Math.max(0, Number(rawActual)) : bookCount;
      const diff = actual - bookCount;
      const matchPct = bookCount > 0 ? Math.min(100, Math.round((Math.min(actual, bookCount) / bookCount) * 1000) / 10) : 100;
      return { name: cat.name, bookCount, actual, hasActual, diff, matchPct };
    });
  }, [inventory, actualCounts]);

  const exportCsv = () => {
    if (!report || !inventory) return;
    const lines = [
      ["Nhóm báo cáo", "Chỉ tiêu", "Giá trị"].join(","),
      ["Vốn tài liệu", "Tổng đầu sách", String(inventory.books_total)].join(","),
      ["Vốn tài liệu", "Tổng bản sao", String(inventory.copies_total)].join(","),
      ["Vốn tài liệu", `Nhập mới (${PERIOD_DAYS[period].label})`, String(report.inventory_movement.imports_in_period)].join(","),
      ["Vốn tài liệu", "Bản sao hư hỏng cần sửa", String(report.inventory_movement.damaged_count)].join(","),
      ["Vốn tài liệu", "Mất / Thanh lý", String(report.inventory_movement.lost_count + report.inventory_movement.disposed_count)].join(","),
      ["Mượn - Trả", "Lượt mượn trong kỳ", String(report.circulation.borrows_in_period)].join(","),
      ["Mượn - Trả", "Lượt trả trong kỳ", String(report.circulation.returns_in_period)].join(","),
      ["Mượn - Trả", "Đang lưu hành", String(report.circulation.active_borrows)].join(","),
      ["Mượn - Trả", "Tỷ lệ quá hạn (%)", String(report.circulation.overdue_rate_pct)].join(","),
      ["Bạn đọc & Tại chỗ", "Tổng tài khoản", String(users.length)].join(","),
      ["Bạn đọc & Tại chỗ", "Đang có mặt trong thư viện", String(accessStats?.active_patrons ?? 0)].join(","),
    ];
    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bao-cao-thu-vien-${period}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return <LibIuhStatSectionSkeleton title="Báo cáo Nghiệp vụ Thư viện (3 Nhóm)" chartHeight={260} />;
  }

  if (error || !report || !inventory) {
    return (
      <LibIuhAlert
        severity="error"
        action={
          <LibIuhButton color="inherit" size="small" startIcon={<RefreshIcon />} onClick={loadAll}>
            Thử lại
          </LibIuhButton>
        }
      >
        {error || "Không có dữ liệu báo cáo"}
      </LibIuhAlert>
    );
  }

  const readyRatio =
    inventory.copies_total > 0
      ? Math.round(((inventory.copies_by_status.available || 0) / inventory.copies_total) * 1000) / 10
      : 0;

  return (
    <LibIuhStack spacing={3}>
      {/* Thanh chọn kỳ báo cáo & xuất file */}
      <LibIuhPaper sx={{ p: 2, borderRadius: 2, border: "1px solid", borderColor: "divider" }}>
        <LibIuhSpacedStack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ alignItems: { sm: "center" } }}>
          <LibIuhStack direction="row" spacing={1} sx={{ flexWrap: "wrap", alignItems: "center" }}>
            <LibIuhBoldText variant="body2" sx={{ mr: 1 }}>
              Kỳ báo cáo:
            </LibIuhBoldText>
            {(Object.keys(PERIOD_DAYS) as PeriodKey[]).map((key) => (
              <LibIuhChip
                key={key}
                label={PERIOD_DAYS[key].label}
                color={period === key ? "primary" : "default"}
                variant={period === key ? "filled" : "outlined"}
                onClick={() => setPeriod(key)}
                sx={{ fontWeight: 700 }}
              />
            ))}
          </LibIuhStack>

          <LibIuhStack direction="row" spacing={1} className="no-print">
            <LibIuhTooltip title={!canPrintStats ? getPermissionDeniedReason("stats", "print") : ""}>
              <span>
                <LibIuhButton
                  size="small"
                  variant="outlined"
                  startIcon={<FileDownloadIcon />}
                  disabled={!canPrintStats}
                  onClick={() => {
                    if (!canPrintStats) return;
                    exportCsv();
                  }}
                >
                  Xuất CSV
                </LibIuhButton>
              </span>
            </LibIuhTooltip>
            <LibIuhTooltip title={!canPrintStats ? getPermissionDeniedReason("stats", "print") : ""}>
              <span>
                <LibIuhButton
                  size="small"
                  variant="contained"
                  startIcon={<PrintIcon />}
                  disabled={!canPrintStats}
                  onClick={() => {
                    if (!canPrintStats) return;
                    window.print();
                  }}
                >
                  In báo cáo
                </LibIuhButton>
              </span>
            </LibIuhTooltip>
          </LibIuhStack>
        </LibIuhSpacedStack>
      </LibIuhPaper>

      {/* KPI 4 trụ cột */}
      <LibIuhBox sx={grid4Sx}>
        <LibIuhStatCard
          label="Vốn tài liệu"
          value={inventory.copies_total}
          icon={BookIcon}
          gradient={`linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_COLORS.primaryDark} 100%)`}
          delta={`${inventory.books_total} đầu sách · +${report.inventory_movement.imports_in_period} nhập mới`}
          index={0}
        />
        <LibIuhStatCard
          label="Lưu thông (Mượn / Trả)"
          value={report.circulation.borrows_in_period}
          icon={SwapHorizIcon}
          gradient={`linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#059669"]} 0%, ${LIB_IUH_LEGACY_COLORS["#047857"]} 100%)`}
          delta={`${report.circulation.returns_in_period} lượt trả · ${report.circulation.active_borrows} đang mượn`}
          index={1}
        />
        <LibIuhStatCard
          label="Tỷ lệ quá hạn"
          value={`${report.circulation.overdue_rate_pct}%`}
          icon={AssessmentIcon}
          gradient={`linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#DC2626"]} 0%, ${LIB_IUH_LEGACY_COLORS["#B91C1C"]} 100%)`}
          delta={`${report.circulation.overdue_borrows} phiếu quá hạn hiện hành`}
          index={2}
        />
        <LibIuhStatCard
          label="Bạn đọc & Tại chỗ"
          value={users.length}
          icon={GroupsIcon}
          gradient={`linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_COLORS.textSecondary} 100%)`}
          delta={`${accessStats?.active_patrons ?? 0} đang tại thư viện · ${accessStats?.today_entries ?? 0} lượt vào hôm nay`}
          index={3}
        />
      </LibIuhBox>

      {/* NHÓM 1: VỐN TÀI LIỆU & KIỂM KÊ */}
      <LibIuhDashboardCard
        title="1. Nhóm báo cáo Vốn tài liệu & Kiểm kê định kỳ"
        subtitle="Biến động nhập mới – hư hỏng – thanh lọc và đối chiếu kiểm kê theo phân loại tài liệu"
      >
        <LibIuhStack spacing={2.5}>
          <LibIuhStack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
            <LibIuhChip label={`Nhập mới trong kỳ: ${report.inventory_movement.imports_in_period} bản`} color="success" variant="outlined" />
            <LibIuhChip label={`Cần sửa / đóng bìa: ${report.inventory_movement.damaged_count} bản`} color="warning" variant="outlined" />
            <LibIuhChip label={`Mất sách: ${report.inventory_movement.lost_count} bản`} color="error" variant="outlined" />
            <LibIuhChip label={`Đã thanh lý: ${report.inventory_movement.disposed_count} bản`} color="default" variant="outlined" />
            <LibIuhChip label={`Tỷ lệ sẵn sàng phục vụ: ${readyRatio}%`} color="primary" variant="outlined" />
          </LibIuhStack>

          <LibIuhTableContainer>
            <LibIuhTable size="small">
              <LibIuhTableHead>
                <LibIuhTableRow>
                  <LibIuhTableCell>Loại tài liệu / Chủ đề</LibIuhTableCell>
                  <LibIuhTableCell align="right">Số đầu sách (Sổ sách)</LibIuhTableCell>
                  <LibIuhTableCell align="right">Thực tế kiểm kê</LibIuhTableCell>
                  <LibIuhTableCell align="right">Chênh lệch</LibIuhTableCell>
                  <LibIuhTableCell align="right">Tỷ lệ khớp</LibIuhTableCell>
                </LibIuhTableRow>
              </LibIuhTableHead>
              <LibIuhTableBody>
                {inventoryAuditRows.map((row) => (
                  <LibIuhTableRow key={row.name}>
                    <LibIuhTableCell sx={{ fontWeight: 600 }}>{row.name}</LibIuhTableCell>
                    <LibIuhTableCell align="right">{row.bookCount}</LibIuhTableCell>
                    <LibIuhTableCell align="right" sx={{ width: 150 }}>
                      <LibIuhTextField
                        size="small"
                        type="number"
                        placeholder={String(row.bookCount)}
                        value={actualCounts[row.name] ?? ""}
                        onChange={(e) => setActualCounts((prev) => ({ ...prev, [row.name]: e.target.value }))}
                        slotProps={{ htmlInput: { min: 0, style: { textAlign: "right", padding: "4px 8px" } } }}
                      />
                    </LibIuhTableCell>
                    <LibIuhTableCell align="right" sx={{ color: row.diff < 0 ? "error.main" : "text.secondary", fontWeight: 700 }}>
                      {row.hasActual ? (row.diff > 0 ? `+${row.diff}` : row.diff) : "0"}
                    </LibIuhTableCell>
                    <LibIuhTableCell align="right">
                      <LibIuhChip
                        size="small"
                        label={`${row.matchPct}%`}
                        color={row.matchPct >= 98 ? "success" : row.matchPct >= 90 ? "warning" : "error"}
                      />
                    </LibIuhTableCell>
                  </LibIuhTableRow>
                ))}
              </LibIuhTableBody>
            </LibIuhTable>
          </LibIuhTableContainer>
        </LibIuhStack>
      </LibIuhDashboardCard>

      {/* NHÓM 2: BẠN ĐỌC & PHỤC VỤ */}
      <LibIuhBox sx={grid2Sx}>
        <LibIuhDashboardCard
          title="2A. Hoạt động Mượn – Trả & Tài liệu khai thác"
          subtitle="Top sách được mượn nhiều nhất và sách ít khai thác trong kỳ"
        >
          <LibIuhStack spacing={2}>
            <LibIuhBoldText variant="caption" color="primary.main">
              TOP TÀI LIỆU MƯỢN NHIỀU NHẤT
            </LibIuhBoldText>
            <LibIuhTableContainer>
              <LibIuhTable size="small">
                <LibIuhTableHead>
                  <LibIuhTableRow>
                    <LibIuhTableCell>Nhan đề</LibIuhTableCell>
                    <LibIuhTableCell>Tác giả</LibIuhTableCell>
                    <LibIuhTableCell align="right">Lượt mượn</LibIuhTableCell>
                  </LibIuhTableRow>
                </LibIuhTableHead>
                <LibIuhTableBody>
                  {report.top_borrowed_books.length === 0 ? (
                    <LibIuhTableRow>
                      <LibIuhTableCell colSpan={3} align="center">Chưa có lượt mượn trong kỳ</LibIuhTableCell>
                    </LibIuhTableRow>
                  ) : (
                    report.top_borrowed_books.map((b) => (
                      <LibIuhTableRow key={b.book_id}>
                        <LibIuhTableCell sx={{ fontWeight: 600 }}>{b.title}</LibIuhTableCell>
                        <LibIuhTableCell>{b.author}</LibIuhTableCell>
                        <LibIuhTableCell align="right" sx={{ fontWeight: 700 }}>{b.borrow_count}</LibIuhTableCell>
                      </LibIuhTableRow>
                    ))
                  )}
                </LibIuhTableBody>
              </LibIuhTable>
            </LibIuhTableContainer>

            <LibIuhBoldText variant="caption" color="warning.main">
              TÀI LIỆU ÍT KHAI THÁC (CẦN TRUYỀN THÔNG / THANH LỌC)
            </LibIuhBoldText>
            <LibIuhTableContainer>
              <LibIuhTable size="small">
                <LibIuhTableBody>
                  {report.least_borrowed_books.map((b) => (
                    <LibIuhTableRow key={b.book_id}>
                      <LibIuhTableCell>{b.title}</LibIuhTableCell>
                      <LibIuhTableCell align="right">{b.borrow_count} lượt</LibIuhTableCell>
                    </LibIuhTableRow>
                  ))}
                </LibIuhTableBody>
              </LibIuhTable>
            </LibIuhTableContainer>
          </LibIuhStack>
        </LibIuhDashboardCard>

        <LibIuhDashboardCard
          title="2B. Thống kê theo Nhóm bạn đọc & Đọc tại chỗ"
          subtitle="Phân tách theo vai trò, lớp/đơn vị và lượt vào cổng thư viện"
        >
          <LibIuhStack spacing={2}>
            <LibIuhTableContainer>
              <LibIuhTable size="small">
                <LibIuhTableHead>
                  <LibIuhTableRow>
                    <LibIuhTableCell>Đối tượng / Lớp</LibIuhTableCell>
                    <LibIuhTableCell align="right">Lượt mượn</LibIuhTableCell>
                    <LibIuhTableCell align="right">Quá hạn</LibIuhTableCell>
                  </LibIuhTableRow>
                </LibIuhTableHead>
                <LibIuhTableBody>
                  <LibIuhTableRow>
                    <LibIuhTableCell sx={{ fontWeight: 600 }}>Độc giả / Sinh viên ({patronGroups.roleCounts.patron?.users ?? 0} TK)</LibIuhTableCell>
                    <LibIuhTableCell align="right">{patronGroups.roleCounts.patron?.borrows ?? 0}</LibIuhTableCell>
                    <LibIuhTableCell align="right">{patronGroups.roleCounts.patron?.overdues ?? 0}</LibIuhTableCell>
                  </LibIuhTableRow>
                  <LibIuhTableRow>
                    <LibIuhTableCell sx={{ fontWeight: 600 }}>Thủ thư / Giảng viên ({patronGroups.roleCounts.staff?.users ?? 0} TK)</LibIuhTableCell>
                    <LibIuhTableCell align="right">{patronGroups.roleCounts.staff?.borrows ?? 0}</LibIuhTableCell>
                    <LibIuhTableCell align="right">{patronGroups.roleCounts.staff?.overdues ?? 0}</LibIuhTableCell>
                  </LibIuhTableRow>
                  {patronGroups.topClasses.map((cls) => (
                    <LibIuhTableRow key={cls.name}>
                      <LibIuhTableCell sx={{ pl: 3 }}>Lớp / Khóa: {cls.name}</LibIuhTableCell>
                      <LibIuhTableCell align="right">{cls.borrows}</LibIuhTableCell>
                      <LibIuhTableCell align="right">{cls.overdues}</LibIuhTableCell>
                    </LibIuhTableRow>
                  ))}
                </LibIuhTableBody>
              </LibIuhTable>
            </LibIuhTableContainer>

            <LibIuhAlert severity="info" sx={{ borderRadius: 2 }}>
              <strong>Đọc tại chỗ & Tài nguyên số:</strong> Đang có <strong>{accessStats?.active_patrons ?? 0}/200</strong> chỗ đọc tại chỗ
              ({accessStats?.today_entries ?? 0} lượt vào cổng hôm nay). Các lượt truy cập Trợ lý AI RAG được theo dõi tại trang Trợ lý AI.
            </LibIuhAlert>
          </LibIuhStack>
        </LibIuhDashboardCard>
      </LibIuhBox>

      {/* NHÓM 3: QUẢN TRỊ, CHẤT LƯỢNG & TUÂN THỦ (BẢNG TỔNG HỢP CHUẨN) */}
      <LibIuhDashboardCard
        title="3. Bảng Tổng hợp Báo cáo Quản trị, Chất lượng & Kiểm định Chuẩn"
        subtitle="Tổng hợp 4 nhóm chỉ tiêu trọng tâm phục vụ báo cáo cấp trên và đánh giá chất lượng"
      >
        <LibIuhStack spacing={2}>
          <LibIuhTableContainer>
            <LibIuhTable size="small">
              <LibIuhTableHead>
                <LibIuhTableRow>
                  <LibIuhTableCell>Loại báo cáo</LibIuhTableCell>
                  <LibIuhTableCell>Chỉ tiêu trọng tâm (Số liệu thực tế)</LibIuhTableCell>
                  <LibIuhTableCell>Mục đích sử dụng chính</LibIuhTableCell>
                </LibIuhTableRow>
              </LibIuhTableHead>
              <LibIuhTableBody>
                <LibIuhTableRow>
                  <LibIuhTableCell sx={{ fontWeight: 700 }}>Biến động vốn tài liệu</LibIuhTableCell>
                  <LibIuhTableCell>
                    Nhập mới: {report.inventory_movement.imports_in_period} · Hư hỏng/Thanh lọc:{" "}
                    {report.inventory_movement.damaged_count + report.inventory_movement.disposed_count} · Tổng tồn kho: {inventory.copies_total} bản ({inventory.categories.length} nhóm)
                  </LibIuhTableCell>
                  <LibIuhTableCell>Cân đối ngân sách bổ sung, cập nhật kho và lập kế hoạch đóng bìa/thanh lý</LibIuhTableCell>
                </LibIuhTableRow>
                <LibIuhTableRow>
                  <LibIuhTableCell sx={{ fontWeight: 700 }}>Mượn – trả & lưu thông</LibIuhTableCell>
                  <LibIuhTableCell>
                    Mượn: {report.circulation.borrows_in_period} · Trả: {report.circulation.returns_in_period} · Quá hạn:{" "}
                    {report.circulation.overdue_rate_pct}% · Top 1: {report.top_borrowed_books[0]?.title || "—"}
                  </LibIuhTableCell>
                  <LibIuhTableCell>Điều phối bản sao, tối ưu chính sách mượn trả và hạn mức</LibIuhTableCell>
                </LibIuhTableRow>
                <LibIuhTableRow>
                  <LibIuhTableCell sx={{ fontWeight: 700 }}>Bạn đọc & khai thác CSDL</LibIuhTableCell>
                  <LibIuhTableCell>
                    Tổng bạn đọc: {users.length} · Tại chỗ: {accessStats?.active_patrons ?? 0} người · Lượt vào hôm nay: {accessStats?.today_entries ?? 0}
                  </LibIuhTableCell>
                  <LibIuhTableCell>Đánh giá mức độ tiếp cận, phân nhóm lớp/khoa và nhu cầu thực tế</LibIuhTableCell>
                </LibIuhTableRow>
                <LibIuhTableRow>
                  <LibIuhTableCell sx={{ fontWeight: 700 }}>Tổng hợp định kỳ & khảo sát</LibIuhTableCell>
                  <LibIuhTableCell>
                    Kỳ: {PERIOD_DAYS[period].label} · Sẵn sàng phục vụ: {readyRatio}% · Khảo sát hài lòng: Chưa thu thập dữ liệu trong kỳ
                  </LibIuhTableCell>
                  <LibIuhTableCell>Ra quyết định quản lý, kiểm định chuẩn thư viện và báo cáo cấp trên</LibIuhTableCell>
                </LibIuhTableRow>
              </LibIuhTableBody>
            </LibIuhTable>
          </LibIuhTableContainer>
        </LibIuhStack>
      </LibIuhDashboardCard>
    </LibIuhStack>
  );
}
