"use client";
import type { AuditLogsPanelProps as Props } from "@/interface/Ischedule";
import LibIuhFilterTabs from "@/shared/LibIuhFilterTabs";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhBox, LibIuhChip, LibIuhCircularProgress, LibIuhDrawer, LibIuhIconButton, LibIuhPagination, LibIuhStack, LibIuhTextField, LibIuhTypography, LibIuhFlexibleBox, LibIuhInlineRow } from "@/shared/primitives";
import { useEffect, useState, useCallback } from "react";

import AntdDatePicker from "antd/es/date-picker";
import dayjs from "dayjs";

const { RangePicker } = AntdDatePicker;
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import FingerprintIcon from "@mui/icons-material/Fingerprint";
import TuneIcon from "@mui/icons-material/Tune";
import EventIcon from "@mui/icons-material/Event";
import PersonIcon from "@mui/icons-material/Person";
import ScheduleIcon from "@mui/icons-material/Schedule";
import TodayIcon from "@mui/icons-material/Today";
import TimelineIcon from "@mui/icons-material/Timeline";
import SearchIcon from "@mui/icons-material/Search";
import BarChartIcon from "@mui/icons-material/BarChart";
import CloseIcon from "@mui/icons-material/Close";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import InputAdornment from "@mui/material/InputAdornment";
import api from "@/lib/api-client";

const timelineIconFontSizeColorSx = { fontSize: 18, color: LIB_IUH_COLORS.warning } as const;

const assignmentIndIconFontSizeSx = { fontSize: 14 } as const;
const drawerZIndexSx = { zIndex: 9999 } as const;
const boxWidthHeightSx = { width: { xs: "100%", sm: 540 }, height: "100%", display: "flex", flexDirection: "column" } as const;
const boxLayoutSx = { display: "flex", alignItems: "center", gap: 1.5 } as const;
const boxLayoutSx2 = { width: 32, height: 32, borderRadius: 1, display: "flex", alignItems: "center", justifyContent: "center", bgcolor: "rgba(212,175,55,0.15)" } as const;
const typographySubtitle2FontWeightColorSx = { fontWeight: 700, color: "common.white" } as const;
const typographyCaptionColorSx = { color: "rgba(255,255,255,0.7)" } as const;
const barChartIconFontSizeSx = { fontSize: 18 } as const;
const iconButtonColorSx = { color: "rgba(255,255,255,0.85)" } as const;
const boxDisplayJustifyContentSx = { display: "flex", justifyContent: "center", py: 1 } as const;
const boxFlexTextAlignSx = { flex: 1, textAlign: "center", p: 1, borderRadius: 1, bgcolor: "action.hover" } as const;
const typographyH6FontWeightColorSx = { fontWeight: 700, color: "primary.main" } as const;
const typographyH6FontWeightColorSx2 = { fontWeight: 700, color: "secondary.main" } as const;
const typographyCaptionLayoutSx = { display: "flex", alignItems: "center", gap: 0.5, mb: 0.5 } as const;
const trendingUpIconFontSizeSx = { fontSize: 11 } as const;
const stackFlexWrapSx = { flexWrap: "wrap" } as const;
const chipHeightFontSizeSx = { height: 22, fontSize: 10, bgcolor: "rgba(255,255,255,0.05)" } as const;
const boxPxPySx = { px: 3, py: 1.5, borderBottom: 1, borderColor: "divider", display: "flex", flexDirection: "column", gap: 1.5 } as const;
const textFieldAppearanceSx = { "& .MuiInputBase-root": { fontSize: "0.8rem" } } as const;
const searchIconFontSizeSx = { fontSize: 15 } as const;
const rangePickerWidthStyle = { width: "100%" } as const;
const boxFlexOverflowYSx = { flex: 1, overflowY: "auto" } as const;
const alertMxMtSx = { mx: 3, mt: 2 } as const;
const boxLayoutSx3 = { display: "flex", justifyContent: "center", alignItems: "center", py: 4, gap: 1 } as const;
const boxLayoutSx4 = { display: "flex", flexDirection: "column", alignItems: "center", py: 8 } as const;
const timelineIconFontSizeOpacitySx = { fontSize: 32, opacity: 0.3, mb: 1 } as const;
const typographyBody2FontStyleSx = { fontStyle: "italic" } as const;
const todayIconFontSizeColorSx = { fontSize: 13, color: "primary.main" } as const;
const typographyCaptionFontWeightColorSx = { fontWeight: 700, color: "primary.main", textTransform: "uppercase", letterSpacing: 0.5 } as const;
const typographyCaptionMlSx = { ml: "auto" } as const;
const boxPxSx = { px: 3 } as const;
const boxDisplayGapSx = { display: "flex", gap: 2, py: 1.5, borderBottom: "1px solid", borderColor: "divider", "&:last-child": { borderBottom: 0 }, "&:hover": { bgcolor: "rgba(255,255,255,0.02)" }, borderRadius: 0.5, px: 0.5 } as const;
const boxLayoutSx5 = { display: "flex", flexDirection: "column", alignItems: "center", pt: 0.5, flexShrink: 0 } as const;
const boxWidthFlexSx = { width: 1, flex: 1, bgcolor: "divider", mt: 0.5 } as const;
const chipHeightFontSizeSx2 = { height: 20, fontSize: 9, bgcolor: "rgba(255,255,255,0.05)" } as const;
const boxMtDisplaySx = { mt: 0.5, display: "flex", flexWrap: "wrap", gap: "2px 12px" } as const;
const typographyCaptionFontSizeColorSx = { fontSize: "0.65rem", color: "text.secondary" } as const;
const boxFontWeightColorSx = { fontWeight: 500, color: "text.primary" } as const;
const boxLayoutSx6 = { display: "flex", alignItems: "center", gap: 0.5, mt: 0.5 } as const;
const scheduleIconFontSizeColorSx = { fontSize: 10, color: "text.secondary" } as const;
const typographyCaptionFontSizeColorSx2 = { fontSize: "0.65rem", color: "text.secondary", mx: 0.5 } as const;
const typographyCaptionFontSizeSx = { fontSize: "0.65rem" } as const;
const boxPxPySx2 = { px: 3, py: 1.5, borderTop: 1, borderColor: "divider", bgcolor: "background.paper", display: "flex", justifyContent: "center" } as const;

function getApiError(err: any): string {
  const data = err?.response?.data;
  return data?.error || data?.message || err?.message || "Có lỗi xảy ra";
}

const ACTION_CONFIG: Record<string, { label: string; color: string; icon: React.ReactNode; category: string }> = {
  // Phân ca
  "assignment.created":                      { label: "Phân ca mới",              color: LIB_IUH_LEGACY_COLORS["#059669"], icon: <AssignmentIndIcon sx={assignmentIndIconFontSizeSx} />, category: "assignment" },
  "assignment.force_created":                { label: "Ép phân ca mới",           color: LIB_IUH_LEGACY_COLORS["#D97706"], icon: <AssignmentIndIcon sx={assignmentIndIconFontSizeSx} />, category: "assignment" },
  "assignment.updated":                      { label: "Cập nhật phân ca",         color: LIB_IUH_COLORS.text,              icon: <AssignmentIndIcon sx={assignmentIndIconFontSizeSx} />, category: "assignment" },
  "assignment.force_updated":                { label: "Ép cập nhật phân ca",      color: LIB_IUH_LEGACY_COLORS["#D97706"], icon: <AssignmentIndIcon sx={assignmentIndIconFontSizeSx} />, category: "assignment" },
  "assignment.moved":                        { label: "Di chuyển ca trực",        color: LIB_IUH_COLORS.text,              icon: <AssignmentIndIcon sx={assignmentIndIconFontSizeSx} />, category: "assignment" },
  "assignment.confirmed":                    { label: "Xác nhận ca",              color: LIB_IUH_COLORS.text,              icon: <AssignmentIndIcon sx={assignmentIndIconFontSizeSx} />, category: "assignment" },
  "assignment.admin_confirmed":              { label: "Admin xác nhận ca",        color: LIB_IUH_COLORS.primary,           icon: <AssignmentIndIcon sx={assignmentIndIconFontSizeSx} />, category: "assignment" },
  "assignment.cancelled":                    { label: "Hủy ca",                   color: LIB_IUH_LEGACY_COLORS["#DC2626"], icon: <AssignmentIndIcon sx={assignmentIndIconFontSizeSx} />, category: "assignment" },
  "assignment.bulk_cancelled":               { label: "Hủy ca hàng loạt",         color: LIB_IUH_LEGACY_COLORS["#DC2626"], icon: <AssignmentIndIcon sx={assignmentIndIconFontSizeSx} />, category: "assignment" },
  "assignment.cancelled_by_config_delete":   { label: "Hủy (xóa ca/khu vực)",     color: LIB_IUH_LEGACY_COLORS["#D97706"], icon: <AssignmentIndIcon sx={assignmentIndIconFontSizeSx} />, category: "assignment" },
  "auto_schedule.generated":                 { label: "Xếp lịch tự động",         color: LIB_IUH_LEGACY_COLORS["#059669"], icon: <AssignmentIndIcon sx={assignmentIndIconFontSizeSx} />, category: "assignment" },

  // Điểm danh
  "attendance.checked_in":                   { label: "Check-in",                 color: LIB_IUH_LEGACY_COLORS["#059669"], icon: <FingerprintIcon sx={assignmentIndIconFontSizeSx} />,   category: "attendance" },
  "attendance.checked_out":                  { label: "Check-out",                color: LIB_IUH_COLORS.text,              icon: <FingerprintIcon sx={assignmentIndIconFontSizeSx} />,   category: "attendance" },
  "attendance.auto_checkout":                { label: "Tự động check-out",        color: LIB_IUH_LEGACY_COLORS["#D97706"], icon: <FingerprintIcon sx={assignmentIndIconFontSizeSx} />,   category: "attendance" },
  "attendance.admin_fixed":                  { label: "Admin sửa điểm danh",      color: LIB_IUH_COLORS.warning,           icon: <FingerprintIcon sx={assignmentIndIconFontSizeSx} />,   category: "attendance" },
  "attendance.removed_orphaned":             { label: "Xóa điểm danh mồ côi",     color: LIB_IUH_LEGACY_COLORS["#DC2626"], icon: <FingerprintIcon sx={assignmentIndIconFontSizeSx} />,   category: "attendance" },
  "attendance.manual_checkin_requested":     { label: "Yêu cầu chấm công tay",    color: LIB_IUH_LEGACY_COLORS["#D97706"], icon: <FingerprintIcon sx={assignmentIndIconFontSizeSx} />,   category: "attendance" },
  "attendance.manual_checkin_approved":      { label: "Duyệt chấm công tay",      color: LIB_IUH_LEGACY_COLORS["#059669"], icon: <FingerprintIcon sx={assignmentIndIconFontSizeSx} />,   category: "attendance" },
  "attendance.manual_checkin_rejected":      { label: "Từ chối chấm công tay",    color: LIB_IUH_LEGACY_COLORS["#DC2626"], icon: <FingerprintIcon sx={assignmentIndIconFontSizeSx} />,   category: "attendance" },
  "attendance.check_in_unconfigured_geofence": { label: "Check-in (chưa cấu hình GPS)", color: LIB_IUH_LEGACY_COLORS["#D97706"], icon: <FingerprintIcon sx={assignmentIndIconFontSizeSx} />, category: "attendance" },
  "attendance.check_in_missing_location":    { label: "Check-in thiếu vị trí GPS", color: LIB_IUH_LEGACY_COLORS["#DC2626"], icon: <FingerprintIcon sx={assignmentIndIconFontSizeSx} />,  category: "attendance" },
  "attendance.check_in_failed_geofence":     { label: "Check-in ngoài vùng GPS",  color: LIB_IUH_LEGACY_COLORS["#DC2626"], icon: <FingerprintIcon sx={assignmentIndIconFontSizeSx} />,   category: "attendance" },

  // Cấu hình
  "geofence.created":                        { label: "Tạo vùng GPS",             color: LIB_IUH_LEGACY_COLORS["#059669"], icon: <TuneIcon sx={assignmentIndIconFontSizeSx} />,          category: "config" },
  "geofence.updated":                        { label: "Cập nhật vùng GPS",        color: LIB_IUH_COLORS.text,              icon: <TuneIcon sx={assignmentIndIconFontSizeSx} />,          category: "config" },
  "geofence.deleted":                        { label: "Xóa vùng GPS",             color: LIB_IUH_LEGACY_COLORS["#DC2626"], icon: <TuneIcon sx={assignmentIndIconFontSizeSx} />,          category: "config" },
  "zone.created":                            { label: "Tạo khu vực mới",          color: LIB_IUH_LEGACY_COLORS["#059669"], icon: <TuneIcon sx={assignmentIndIconFontSizeSx} />,          category: "config" },
  "zone.updated":                            { label: "Cập nhật khu vực",         color: LIB_IUH_COLORS.text,              icon: <TuneIcon sx={assignmentIndIconFontSizeSx} />,          category: "config" },
  "zone.deactivated":                        { label: "Vô hiệu hóa khu vực",      color: LIB_IUH_LEGACY_COLORS["#DC2626"], icon: <TuneIcon sx={assignmentIndIconFontSizeSx} />,          category: "config" },
  "shift.created":                           { label: "Tạo ca trực mới",          color: LIB_IUH_LEGACY_COLORS["#059669"], icon: <ScheduleIcon sx={assignmentIndIconFontSizeSx} />,      category: "config" },
  "shift.updated":                           { label: "Cập nhật ca trực",         color: LIB_IUH_COLORS.text,              icon: <ScheduleIcon sx={assignmentIndIconFontSizeSx} />,      category: "config" },
  "shift.deactivated":                       { label: "Vô hiệu hóa ca trực",      color: LIB_IUH_LEGACY_COLORS["#DC2626"], icon: <ScheduleIcon sx={assignmentIndIconFontSizeSx} />,      category: "config" },
  "template.created":                        { label: "Tạo mẫu lịch mới",         color: LIB_IUH_LEGACY_COLORS["#059669"], icon: <EventIcon sx={assignmentIndIconFontSizeSx} />,         category: "config" },
  "template.updated":                        { label: "Cập nhật mẫu lịch",        color: LIB_IUH_COLORS.text,              icon: <EventIcon sx={assignmentIndIconFontSizeSx} />,         category: "config" },
  "template.deactivated":                    { label: "Vô hiệu hóa mẫu lịch",     color: LIB_IUH_LEGACY_COLORS["#DC2626"], icon: <EventIcon sx={assignmentIndIconFontSizeSx} />,         category: "config" },
};

function inferCategory(action: string): string | undefined {
  if (ACTION_CONFIG[action]?.category) return ACTION_CONFIG[action].category;
  if (action.startsWith("assignment.") || action.startsWith("auto_schedule.")) return "assignment";
  if (action.startsWith("attendance.")) return "attendance";
  if (action.startsWith("geofence.") || action.startsWith("zone.") || action.startsWith("shift.") || action.startsWith("template.")) return "config";
  return undefined;
}

const CATEGORY_ACTIONS: Record<string, string[]> = {
  assignment: Object.keys(ACTION_CONFIG).filter((k) => ACTION_CONFIG[k].category === "assignment"),
  attendance: Object.keys(ACTION_CONFIG).filter((k) => ACTION_CONFIG[k].category === "attendance"),
  config: Object.keys(ACTION_CONFIG).filter((k) => ACTION_CONFIG[k].category === "config"),
};

const CATEGORY_FILTERS = [
  { value: "all", label: "Tất cả" },
  { value: "assignment", label: "Phân ca" },
  { value: "attendance", label: "Điểm danh" },
  { value: "config", label: "Cấu hình" },
];

const METADATA_LABELS: Record<string, string> = {
  staffName: "Nhân viên", shiftName: "Ca", zoneName: "Khu vực",
  workDate: "Ngày làm", reason: "Lý do", note: "Ghi chú",
  status: "Trạng thái", previousStatus: "Trạng thái cũ", newStatus: "Trạng thái mới",
  oldStatus: "Trạng thái cũ", targetStaffName: "NV nhận",
  distance: "Khoảng cách", distanceMeters: "Khoảng cách (m)", required: "Yêu cầu", timestamp: "Thời gian",
  auto: "Tự động", maxStaff: "Tối đa NV", minStaff: "Tối thiểu NV",
  from: "Từ", to: "Đến", latitude: "Vĩ độ", longitude: "Kinh độ",
  radius: "Bán kính", radiusMeters: "Bán kính (m)",
  scheduleId: "Mã ca phân công", attendanceId: "Mã điểm danh",
  checkInAt: "Giờ vào", checkOutAt: "Giờ ra", method: "Phương thức",
  force: "Ép buộc", warnings: "Cảnh báo", changes: "Thay đổi",
  isGlobal: "Cấu hình chung", source: "Nguồn",
  proposed: "Số ca đề xuất", skipped: "Số ca bỏ qua",
  notify: "Gửi thông báo", cancelledAssignments: "Số ca bị hủy",
  adminId: "Quản trị viên", actorId: "Người thực hiện",
};

const SKIP_META_KEYS = new Set(["staffId", "targetStaffId", "shiftId", "zoneId"]);

function formatMetadata(metadata: Record<string, unknown> | null | undefined): { key: string; value: string }[] {
  if (!metadata || Object.keys(metadata).length === 0) return [];
  const result: { key: string; value: string }[] = [];
  for (const [k, v] of Object.entries(metadata)) {
    if (v === null || v === undefined || SKIP_META_KEYS.has(k)) continue;
    const key = METADATA_LABELS[k] || k;
    const value = typeof v === "object" ? JSON.stringify(v) : String(v);
    result.push({ key, value });
  }
  return result;
}

const ENTITY_LABELS: Record<string, string> = {
  staff_schedule: "Lịch làm việc",
  staff_attendance: "Điểm danh",
  geofence_config: "Cấu hình GPS",
  staff_shift: "Ca trực",
  staff_schedule_template: "Mẫu lịch",
  library_zone: "Khu vực",
  zone: "Khu vực",
  shift: "Ca trực",
  template: "Mẫu lịch",
  attendance: "Điểm danh",
};

function getDateKey(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function getRelativeDate(dateStr: string): string {
  const d = new Date(dateStr);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const diffDays = Math.floor((today.getTime() - target.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return "Hôm nay";
  if (diffDays === 1) return "Hôm qua";
  return d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
}

export default function AuditLogsPanel({ open, onClose }: Props) {
  const [logs, setLogs] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [showStats, setShowStats] = useState(false);
  const [stats, setStats] = useState<any>(null);
  const [statsLoading, setStatsLoading] = useState(false);
  const limit = 50;

  const buildFilters = useCallback(() => {
    const f: any = { page, limit };
    if (filterCategory !== "all") f.category = filterCategory;
    if (fromDate) f.fromDate = fromDate;
    if (toDate) f.toDate = toDate;
    if (search.trim()) f.search = search.trim();
    return f;
  }, [page, limit, filterCategory, fromDate, toDate, search]);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await api.getAuditLogs(buildFilters());
      setLogs(result.items);
      setTotal(result.total);
    } catch (err) {
      setError(getApiError(err));
    } finally {
      setLoading(false);
    }
  }, [buildFilters]);

  const loadStats = useCallback(async () => {
    setStatsLoading(true);
    try {
      const s = await api.getAuditStats({ fromDate: fromDate || undefined, toDate: toDate || undefined });
      setStats(s);
    } catch { /* ignore */ } finally {
      setStatsLoading(false);
    }
  }, [fromDate, toDate]);

  useEffect(() => {
    if (open) {
      setPage(1);
      setFilterCategory("all");
      setSearch("");
      setFromDate("");
      setToDate("");
      loadData();
    }
  }, [open]);

  useEffect(() => {
    if (open) loadData();
  }, [page, filterCategory, fromDate, toDate, search]);

  useEffect(() => {
    if (open && showStats) loadStats();
  }, [open, showStats, fromDate, toDate]);

  const groupedLogs = (() => {
    const filtered = filterCategory === "all"
      ? logs
      : logs.filter((log) => inferCategory(log.action) === filterCategory);
    const map = new Map<string, any[]>();
    for (const log of filtered) {
      const dk = log.createdAt ? getDateKey(log.createdAt) : "unknown";
      if (!map.has(dk)) map.set(dk, []);
      map.get(dk)!.push(log);
    }
    const groups: { label: string; dateKey: string; items: any[] }[] = [];
    for (const [dk, items] of map) {
      groups.push({ label: dk === "unknown" ? "Không rõ" : getRelativeDate(dk), dateKey: dk, items });
    }
    return groups;
  })();

  const totalPages = Math.ceil(total / limit);

  return (
    <LibIuhDrawer anchor="right" open={open} onClose={onClose} sx={drawerZIndexSx}>
      <LibIuhBox sx={boxWidthHeightSx}>
        {/* Header */}
        <LibIuhBox sx={{ px: 3, py: 2, borderBottom: 1, borderColor: "divider", background: `linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_COLORS.textSecondary} 100%)`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <LibIuhBox sx={boxLayoutSx}>
            <LibIuhBox sx={boxLayoutSx2}>
              <TimelineIcon sx={timelineIconFontSizeColorSx} />
            </LibIuhBox>
            <LibIuhBox>
              <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightColorSx}>Nhật ký hoạt động</LibIuhTypography>
              <LibIuhTypography variant="caption" sx={typographyCaptionColorSx}>
                {groupedLogs.reduce((s, g) => s + g.items.length, 0)} / {total} bản ghi
              </LibIuhTypography>
            </LibIuhBox>
          </LibIuhBox>
          <LibIuhInlineRow>
            <LibIuhIconButton
              size="small"
              onClick={() => setShowStats(!showStats)}
              sx={{ color: "rgba(255,255,255,0.85)", bgcolor: showStats ? "rgba(255,255,255,0.15)" : "transparent" }}
            >
              <BarChartIcon sx={barChartIconFontSizeSx} />
            </LibIuhIconButton>
            <LibIuhIconButton size="small" onClick={onClose} sx={iconButtonColorSx}>
              <CloseIcon fontSize="small" />
            </LibIuhIconButton>
          </LibIuhInlineRow>
        </LibIuhBox>

        {/* Stats Summary */}
        {showStats && (
          <LibIuhBox sx={{ px: 3, py: 2, borderBottom: 1, borderColor: "divider", bgcolor: (t) => t.palette.mode === "dark" ? "rgba(10,37,64,0.3)" : "rgba(10,37,64,0.04)" }}>
            {statsLoading ? (
              <LibIuhBox sx={boxDisplayJustifyContentSx}>
                <LibIuhCircularProgress size={16} />
              </LibIuhBox>
            ) : stats ? (
              <LibIuhStack spacing={1}>
                <LibIuhStack direction="row" spacing={2}>
                  <LibIuhBox sx={boxFlexTextAlignSx}>
                    <LibIuhTypography variant="h6" sx={typographyH6FontWeightColorSx}>{stats.totalToday}</LibIuhTypography>
                    <LibIuhTypography variant="caption" color="text.secondary">Hôm nay</LibIuhTypography>
                  </LibIuhBox>
                  <LibIuhBox sx={boxFlexTextAlignSx}>
                    <LibIuhTypography variant="h6" sx={typographyH6FontWeightColorSx2}>{stats.totalThisWeek}</LibIuhTypography>
                    <LibIuhTypography variant="caption" color="text.secondary">Tuần này</LibIuhTypography>
                  </LibIuhBox>
                </LibIuhStack>
                {stats.topActions?.length > 0 && (
                  <LibIuhBox>
                    <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionLayoutSx}>
                      <TrendingUpIcon sx={trendingUpIconFontSizeSx} /> Top hành động
                    </LibIuhTypography>
                    <LibIuhStack direction="row" spacing={0.5} sx={stackFlexWrapSx} useFlexGap>
                      {stats.topActions.slice(0, 5).map((a: any) => (
                        <LibIuhChip key={a.action} label={`${ACTION_CONFIG[a.action]?.label || a.action} (${a.count})`} size="small" sx={chipHeightFontSizeSx} />
                      ))}
                    </LibIuhStack>
                  </LibIuhBox>
                )}
              </LibIuhStack>
            ) : null}
          </LibIuhBox>
        )}

        {/* Filter Bar */}
        <LibIuhBox sx={boxPxPySx}>
          <LibIuhTextField
            size="small"
            placeholder="Tìm theo tên nhân viên, metadata..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            fullWidth
            slotProps={{
              input: {
                startAdornment: <InputAdornment position="start"><SearchIcon sx={searchIconFontSizeSx} /></InputAdornment>,
                endAdornment: search ? (
                  <InputAdornment position="end">
                    <LibIuhIconButton size="small" onClick={() => setSearch("")}>
                      <CloseIcon sx={assignmentIndIconFontSizeSx} />
                    </LibIuhIconButton>
                  </InputAdornment>
                ) : undefined,
              },
            }}
            sx={textFieldAppearanceSx}
          />
          <RangePicker
            size="small"
            value={[
              fromDate ? dayjs(fromDate) : null,
              toDate ? dayjs(toDate) : null,
            ]}
            onChange={(dates) => {
              setFromDate(dates?.[0]?.format("YYYY-MM-DD") || "");
              setToDate(dates?.[1]?.format("YYYY-MM-DD") || "");
              setPage(1);
            }}
            style={rangePickerWidthStyle}
            placeholder={["Từ ngày", "Đến ngày"]}
            format="DD/MM/YYYY"
          />
          <LibIuhFilterTabs
            value={filterCategory}
            onChange={(value) => { setFilterCategory(value); setPage(1); }}
            options={CATEGORY_FILTERS}
            label="Lọc loại nhật ký ca trực"
          />
        </LibIuhBox>

        {/* Content */}
        <LibIuhBox sx={boxFlexOverflowYSx}>
          {error && (
            <LibIuhAlert severity="error" sx={alertMxMtSx}>{error}</LibIuhAlert>
          )}

          {loading && (
            <LibIuhBox sx={boxLayoutSx3}>
              <LibIuhCircularProgress size={20} />
              <LibIuhTypography variant="body2" color="text.secondary">Đang tải...</LibIuhTypography>
            </LibIuhBox>
          )}

          {!loading && logs.length === 0 && (
            <LibIuhBox sx={boxLayoutSx4}>
              <TimelineIcon sx={timelineIconFontSizeOpacitySx} />
              <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2FontStyleSx}>Không có nhật ký</LibIuhTypography>
            </LibIuhBox>
          )}

          {groupedLogs.map((group) => (
            <LibIuhBox key={group.dateKey}>
              <LibIuhBox sx={{ display: "flex", alignItems: "center", gap: 1, px: 3, py: 1, position: "sticky", top: 0, zIndex: 10, bgcolor: (t) => t.palette.mode === "dark" ? "rgba(10,37,64,0.4)" : "rgba(48, 79, 254,0.04)", backdropFilter: "blur(8px)" }}>
                <TodayIcon sx={todayIconFontSizeColorSx} />
                <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx}>
                  {group.label}
                </LibIuhTypography>
                <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionMlSx}>
                  {group.items.length} hoạt động
                </LibIuhTypography>
              </LibIuhBox>

              <LibIuhBox sx={boxPxSx}>
                {group.items.map((log: any) => {
                  const config = ACTION_CONFIG[log.action] || { label: log.action, color: LIB_IUH_LEGACY_COLORS["#6B7280"], icon: <TimelineIcon sx={assignmentIndIconFontSizeSx} />, category: "unknown" };
                  const time = log.createdAt ? new Date(log.createdAt).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "";
                  const meta = formatMetadata(log.metadata);

                  return (
                    <LibIuhBox key={log.id} sx={boxDisplayGapSx}>
                      <LibIuhBox sx={boxLayoutSx5}>
                        <LibIuhBox sx={{ width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", bgcolor: `${config.color}18`, color: config.color }}>
                          {config.icon}
                        </LibIuhBox>
                        <LibIuhBox sx={boxWidthFlexSx} />
                      </LibIuhBox>

                      <LibIuhFlexibleBox>
                        <LibIuhInlineRow>
                          <LibIuhTypography variant="body2" sx={{ fontWeight: 600, color: config.color, fontSize: "0.8rem" }}>{config.label}</LibIuhTypography>
                          {log.entityType && (
                            <LibIuhChip label={ENTITY_LABELS[log.entityType] || log.entityType} size="small" sx={chipHeightFontSizeSx2} />
                          )}
                        </LibIuhInlineRow>

                        {meta.length > 0 && (
                          <LibIuhBox sx={boxMtDisplaySx}>
                            {meta.map((m, i) => (
                              <LibIuhTypography key={i} variant="caption" sx={typographyCaptionFontSizeColorSx}>
                                {m.key}: <LibIuhBox component="span" sx={boxFontWeightColorSx}>{m.value}</LibIuhBox>
                              </LibIuhTypography>
                            ))}
                          </LibIuhBox>
                        )}

                        <LibIuhBox sx={boxLayoutSx6}>
                          <ScheduleIcon sx={scheduleIconFontSizeColorSx} />
                          <LibIuhTypography variant="caption" sx={typographyCaptionFontSizeColorSx}>{time}</LibIuhTypography>
                          {log.actorName && (
                            <>
                              <LibIuhTypography variant="caption" sx={typographyCaptionFontSizeColorSx2}>·</LibIuhTypography>
                              <PersonIcon sx={scheduleIconFontSizeColorSx} />
                              <LibIuhTypography variant="caption" sx={typographyCaptionFontSizeSx}>{log.actorName}</LibIuhTypography>
                            </>
                          )}
                        </LibIuhBox>
                      </LibIuhFlexibleBox>
                    </LibIuhBox>
                  );
                })}
              </LibIuhBox>
            </LibIuhBox>
          ))}
        </LibIuhBox>

        {/* Pagination */}
        {totalPages > 1 && (
          <LibIuhBox sx={boxPxPySx2}>
            <LibIuhPagination
              count={totalPages}
              page={page}
              onChange={(_, p) => setPage(p)}
              size="small"
              color="primary"
            />
          </LibIuhBox>
        )}
      </LibIuhBox>
    </LibIuhDrawer>
  );
}
