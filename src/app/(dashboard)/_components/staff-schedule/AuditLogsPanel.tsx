"use client";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhBox, LibIuhChip, LibIuhCircularProgress, LibIuhDrawer, LibIuhIconButton, LibIuhPagination, LibIuhStack, LibIuhTextField, LibIuhTypography, LibIuhFlexibleBox, LibIuhInlineRow } from "@/shared/primitives";
import { useEffect, useState, useCallback } from "react";

import AntdDatePicker from "antd/es/date-picker";
import dayjs from "dayjs";

const { RangePicker } = AntdDatePicker;
import FilterListIcon from "@mui/icons-material/FilterList";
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
const stackAlignItemsOverflowXSx = { alignItems: "center", overflowX: "auto", "&::-webkit-scrollbar": { display: "none" } } as const;
const filterListIconFontSizeColorSx = { fontSize: 14, color: "text.secondary", flexShrink: 0 } as const;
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

interface Props {
  open: boolean;
  onClose: () => void;
}

function getApiError(err: any): string {
  const data = err?.response?.data;
  return data?.error || data?.message || err?.message || "Có lỗi xảy ra";
}

const ACTION_CONFIG: Record<string, { label: string; color: string; icon: React.ReactNode; category: string }> = {
  "assignment.created":                      { label: "Phân ca mới",        color: LIB_IUH_LEGACY_COLORS["#059669"], icon: <AssignmentIndIcon sx={assignmentIndIconFontSizeSx} />, category: "assignment" },
  "assignment.confirmed":                    { label: "Xác nhận ca",         color: LIB_IUH_COLORS.text, icon: <AssignmentIndIcon sx={assignmentIndIconFontSizeSx} />, category: "assignment" },
  "assignment.admin_confirmed":              { label: "Admin xác nhận",      color: LIB_IUH_COLORS.primary, icon: <AssignmentIndIcon sx={assignmentIndIconFontSizeSx} />, category: "assignment" },
  "assignment.cancelled":                    { label: "Hủy ca",              color: LIB_IUH_LEGACY_COLORS["#DC2626"], icon: <AssignmentIndIcon sx={assignmentIndIconFontSizeSx} />, category: "assignment" },
  "assignment.cancelled_by_config_delete":   { label: "Hủy (xóa ca/zone)",  color: LIB_IUH_LEGACY_COLORS["#D97706"], icon: <AssignmentIndIcon sx={assignmentIndIconFontSizeSx} />, category: "assignment" },
  "attendance.checked_in":                   { label: "Check-in",            color: LIB_IUH_LEGACY_COLORS["#059669"], icon: <FingerprintIcon sx={assignmentIndIconFontSizeSx} />,   category: "attendance" },
  "attendance.checked_out":                  { label: "Check-out",           color: LIB_IUH_COLORS.text, icon: <FingerprintIcon sx={assignmentIndIconFontSizeSx} />,   category: "attendance" },
  "attendance.auto_checkout":                { label: "Auto check-out",      color: LIB_IUH_LEGACY_COLORS["#D97706"], icon: <FingerprintIcon sx={assignmentIndIconFontSizeSx} />,   category: "attendance" },
  "attendance.admin_fixed":                  { label: "Admin sửa điểm danh", color: LIB_IUH_COLORS.warning, icon: <FingerprintIcon sx={assignmentIndIconFontSizeSx} />,   category: "attendance" },
  "attendance.removed_orphaned":             { label: "Xóa attendance mồ côi", color: LIB_IUH_LEGACY_COLORS["#DC2626"], icon: <FingerprintIcon sx={assignmentIndIconFontSizeSx} />, category: "attendance" },
  "zone.deactivated":                        { label: "Vô hiệu hóa zone",    color: LIB_IUH_LEGACY_COLORS["#DC2626"], icon: <TuneIcon sx={assignmentIndIconFontSizeSx} />,         category: "config" },
  "shift.deactivated":                       { label: "Vô hiệu hóa ca",      color: LIB_IUH_LEGACY_COLORS["#DC2626"], icon: <ScheduleIcon sx={assignmentIndIconFontSizeSx} />,     category: "config" },
  "template.deactivated":                    { label: "Vô hiệu hóa mẫu",     color: LIB_IUH_LEGACY_COLORS["#DC2626"], icon: <EventIcon sx={assignmentIndIconFontSizeSx} />,        category: "config" },
};

const CATEGORY_ACTIONS: Record<string, string[]> = {
  assignment: ["assignment.created", "assignment.confirmed", "assignment.admin_confirmed", "assignment.cancelled", "assignment.cancelled_by_config_delete"],
  attendance: ["attendance.checked_in", "attendance.checked_out", "attendance.auto_checkout", "attendance.admin_fixed", "attendance.removed_orphaned"],
  config: ["zone.deactivated", "shift.deactivated", "template.deactivated"],
};

const CATEGORY_FILTERS = [
  { key: "all",        label: "Tất cả",     icon: <TimelineIcon sx={assignmentIndIconFontSizeSx} /> },
  { key: "assignment", label: "Phân ca",    icon: <AssignmentIndIcon sx={assignmentIndIconFontSizeSx} /> },
  { key: "attendance", label: "Điểm danh",  icon: <FingerprintIcon sx={assignmentIndIconFontSizeSx} /> },
  { key: "config",     label: "Cấu hình",   icon: <TuneIcon sx={assignmentIndIconFontSizeSx} /> },
];

const METADATA_LABELS: Record<string, string> = {
  staffName: "Nhân viên", shiftName: "Ca", zoneName: "Khu vực",
  workDate: "Ngày làm", reason: "Lý do", note: "Ghi chú",
  status: "Trạng thái", previousStatus: "Trạng thái cũ", newStatus: "Trạng thái mới",
  oldStatus: "Trạng thái cũ", targetStaffName: "NV nhận",
  distance: "Khoảng cách", required: "Yêu cầu", timestamp: "Thời gian",
  auto: "Tự động", maxStaff: "Tối đa NV", minStaff: "Tối thiểu NV",
  from: "Từ", to: "Đến", latitude: "Vĩ độ", longitude: "Kinh độ", radius: "Bán kính",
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
  staff_schedule: "Lịch làm việc", zone: "Khu vực",
  shift: "Ca", template: "Mẫu lịch", attendance: "Điểm danh",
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
    if (fromDate) f.fromDate = fromDate;
    if (toDate) f.toDate = toDate;
    if (search.trim()) f.search = search.trim();
    return f;
  }, [page, limit, fromDate, toDate, search]);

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
      : logs.filter((log) => ACTION_CONFIG[log.action]?.category === filterCategory);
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
          <LibIuhStack direction="row" spacing={1} sx={stackAlignItemsOverflowXSx}>
            <FilterListIcon sx={filterListIconFontSizeColorSx} />
            {CATEGORY_FILTERS.map((cat) => (
              <LibIuhChip
                key={cat.key}
                icon={cat.icon as any}
                label={cat.label}
                size="small"
                onClick={() => { setFilterCategory(cat.key); setPage(1); }}
                variant={filterCategory === cat.key ? "filled" : "outlined"}
                sx={{
                  height: 26, fontSize: 11, borderRadius: "13px", flexShrink: 0,
                  fontWeight: filterCategory === cat.key ? 700 : 500,
                  bgcolor: filterCategory === cat.key ? "primary.main" : "transparent",
                  color: filterCategory === cat.key ? LIB_IUH_LEGACY_COLORS["#FFF"] : "text.secondary",
                  borderColor: filterCategory === cat.key ? "primary.main" : "divider",
                  "& .MuiChip-icon": { color: filterCategory === cat.key ? LIB_IUH_LEGACY_COLORS["#FFF"] : "text.secondary", fontSize: 14 },
                  "&:hover": { bgcolor: filterCategory === cat.key ? "primary.dark" : "action.hover" },
                }}
              />
            ))}
          </LibIuhStack>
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
