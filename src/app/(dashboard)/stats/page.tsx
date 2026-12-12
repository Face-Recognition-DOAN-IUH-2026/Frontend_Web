"use client";
import type { AccessLogPublic, ActivePatron, CameraEvent, CameraStatus, StatsResponse, HourlyStatItem } from "@/interface/Iaccess";
import type { BorrowRecord } from "@/interface/Iborrow";
import { LibIuhChartLegendLabel } from "@/shared/LibIuhChart";
import LibIuhPageBody from "@/shared/LibIuhPageBody";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhChip, LibIuhPaper, LibIuhStack, LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableContainer, LibIuhTableHead, LibIuhTableRow, LibIuhTypography, LibIuhBoldText, LibIuhSpacedStack, LibIuhMonospaceText, LibIuhCenteredStack, LibIuhSemiboldText, LibIuhWrappingStack, LibIuhSemiboldChip, LibIuhJustifiedStack } from "@/shared/primitives";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useState } from "react";

const BarChart = dynamic(() => import("recharts").then((m) => m.BarChart), { ssr: false });
const Bar = dynamic(() => import("recharts").then((m) => m.Bar), { ssr: false });
const CartesianGrid = dynamic(() => import("recharts").then((m) => m.CartesianGrid), { ssr: false });
const Legend = dynamic(() => import("recharts").then((m) => m.Legend), { ssr: false });
const ResponsiveContainer = dynamic(() => import("recharts").then((m) => m.ResponsiveContainer), { ssr: false });
const Tooltip = dynamic(() => import("recharts").then((m) => m.Tooltip), { ssr: false });
const XAxis = dynamic(() => import("recharts").then((m) => m.XAxis), { ssr: false });
const YAxis = dynamic(() => import("recharts").then((m) => m.YAxis), { ssr: false });
import { alpha, useTheme } from "@mui/material";
import AlertIcon from "@mui/icons-material/WarningAmberOutlined";
import BookIcon from "@mui/icons-material/MenuBookOutlined";
import CameraIcon from "@mui/icons-material/PhotoCameraOutlined";
import ChartIcon from "@mui/icons-material/BarChartOutlined";
import ClockIcon from "@mui/icons-material/ScheduleOutlined";
import LoginIcon from "@mui/icons-material/LoginOutlined";
import LogoutIcon from "@mui/icons-material/LogoutOutlined";
import RadioIcon from "@mui/icons-material/SettingsInputAntennaOutlined";
import UserIcon from "@mui/icons-material/HowToRegOutlined";
import UsersIcon from "@mui/icons-material/GroupsOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircleOutlined";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutlineOutlined";
import EmojiEventsIcon from "@mui/icons-material/EmojiEventsOutlined";
import AttachMoneyIcon from "@mui/icons-material/AttachMoneyOutlined";
import MenuBookIcon from "@mui/icons-material/MenuBookOutlined";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUserOutlined";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import api from "@/lib/api-client";
import { usePermission } from "@/lib/permission-context";
import { slideInRight, successPop } from "@/lib/animations";
import { staggerSx } from "@/lib/useStaggeredAnimation";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhStatCard from "@/shared/LibIuhStatCard";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import LibIuhLoadingOverlay from "@/shared/LibIuhLoadingOverlay";
import BookConditionCard from "@/app/(dashboard)/_components/dashboard/BookConditionCard";
import OverdueBooksCard from "@/app/(dashboard)/_components/dashboard/OverdueBooksCard";
import LibIuhTabNavigation from "@/shared/LibIuhTabNavigation";

const typographyH5FontWeightColorSx = { fontWeight: 700, color: LIB_IUH_LEGACY_COLORS["#F59E0B"], mt: 0.5 } as const;

const chipFontWeightFontSizeSx = { fontWeight: 700, fontSize: "0.72rem", borderRadius: 1.5 } as const;
const chipOutlinedFontWeightFontSizeSx = { fontWeight: 600, fontSize: "0.72rem", borderRadius: 1.5 } as const;
const radioIconFontSizeSx = { fontSize: 16 } as const;
const boxLayoutSx = { display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }, gap: 2 } as const;
const boxLayoutSx2 = { display: "grid", gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" }, gap: 0 } as const;
const boxHeightWidthSx = { height: 220, width: "100%", minWidth: 0, p: 2 } as const;
const boxPBorderLeftSx = { p: 2, borderLeft: { md: 1 }, borderColor: "divider" } as const;
const typographyCaptionFontWeightTextTransformSx = { fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 } as const;
const boxLayoutSx3 = { display: "grid", gridTemplateColumns: { xs: "1fr", xl: "1.45fr 0.9fr" }, gap: 3 } as const;
const clockIconFontSizeColorSx = { fontSize: 40, color: "text.disabled" } as const;
const boxHeightWidthSx2 = { height: 288, width: "100%", minWidth: 0, px: 1 } as const;
const stackMaxHeightOverflowYSx = { maxHeight: 288, overflowY: "auto" } as const;
const stackAlignItemsMinWidthSx = { alignItems: "center", minWidth: 0 } as const;
const typographyBody2FontWeightFontSizeSx = { fontWeight: 700, fontSize: "0.85rem" } as const;
const boxTextAlignSx = { textAlign: "right" } as const;
const stackAlignItemsJustifyContentSx = { alignItems: "center", justifyContent: "flex-end" } as const;
const cameraIconFontSizeSx = { fontSize: 12 } as const;
const boxLayoutSx4 = { display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" }, gap: 2 } as const;
const boxPSx = { p: 2.5 } as const;
const stackAlignItemsMbSx = { alignItems: "center", mb: 1.5 } as const;
const cameraIconFontSizeSx2 = { fontSize: 22 } as const;
const boxFlexSx = { flex: 1 } as const;
const checkCircleIconFontSizeColorSx = { fontSize: 14, color: "success.main" } as const;
const errorOutlineIconFontSizeColorSx = { fontSize: 14, color: "error.main" } as const;
const typographyCaptionFontWeightFontFamilySx = { fontWeight: 700, fontFamily: "monospace" } as const;
const chipHeightFontSizeSx = { height: 20, fontSize: "0.7rem" } as const;
const typographyCaptionMtLineHeightSx = { mt: 0.5, lineHeight: 1.3 } as const;
const boxLayoutSx5 = { display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(5, 1fr)" }, gap: 2 } as const;
const typographyCaptionDisplayMtSx = { display: "block", mt: 0.5 } as const;
const boxLayoutSx6 = { display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }, gap: 2.5 } as const;
const boxBorderRadiusBorderSx = {
  borderRadius: 1,
  border: "1px solid",
  borderColor: "divider",
  bgcolor: "background.paper",
  p: 3,
  transition: "transform 0.2s, box-shadow 0.2s, border-color 0.2s",
  "&:hover": { transform: "translateY(-4px)", boxShadow: 6, borderColor: "primary.main" },
  cursor: "pointer",
  textDecoration: "none",
  color: "inherit",
} as const;
const stackAlignItemsTextAlignSx = { alignItems: "center", textAlign: "center" } as const;
const attachMoneyIconFontSizeSx = { fontSize: 28 } as const;
const tableRowAppearanceSx = { "& .MuiTableCell-head": { fontWeight: 700, bgcolor: "action.hover", fontSize: "0.78rem", textTransform: "uppercase", letterSpacing: 0.5, color: "text.secondary" } } as const;
const tableCellFontFamilyFontSizeSx = { fontFamily: "monospace", fontSize: "0.82rem" } as const;
const alertIconFontSizeSx = { fontSize: 24 } as const;
const typographySubtitle1FontWeightColorSx = { fontWeight: 700, color: "error.main" } as const;
const chipFontWeightHeightSx = { fontWeight: 700, height: 24 } as const;
const tableCellFontSizeSx = { fontSize: "0.82rem" } as const;
const boxLayoutSx7 = { display: "grid", gridTemplateColumns: { xs: "1fr", xl: "1fr 1fr" }, gap: 3, alignItems: "start" } as const;

type RealtimeState = "connecting" | "connected" | "disconnected";

const STAT_GRADIENT: Record<string, string> = {
  active:    `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#059669"]} 0%, ${LIB_IUH_LEGACY_COLORS["#047857"]} 100%)`,
  entry:     `linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_COLORS.textSecondary} 100%)`,
  exit:      `linear-gradient(135deg, ${LIB_IUH_COLORS.warning} 0%, ${LIB_IUH_COLORS.warning} 100%)`,
  activity:  `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_COLORS.primaryDark} 100%)`,
  borrow:    `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_COLORS.primaryDark} 100%)`,
  borrow_ok: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#059669"]} 0%, ${LIB_IUH_LEGACY_COLORS["#047857"]} 100%)`,
  overdue:   `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#DC2626"]} 0%, ${LIB_IUH_LEGACY_COLORS["#B91C1C"]} 100%)`,
  camera:    `linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_COLORS.textSecondary} 100%)`,
  top:       `linear-gradient(135deg, ${LIB_IUH_COLORS.warning} 0%, ${LIB_IUH_COLORS.warning} 100%)`,
  week:      `linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_COLORS.textSecondary} 100%)`,
};

function toDateStr(d: Date) {
  return d.toISOString().split("T")[0];
}

function isPhysicalAccessLog(log: AccessLogPublic) {
  return ["entry_gate", "exit_gate", "kiosk"].includes(log.camera_id);
}

function formatCameraId(cameraId?: string | null) {
  if (!cameraId || !["entry_gate", "exit_gate", "kiosk"].includes(cameraId)) return "-";
  return cameraId;
}

function cameraLabel(id: string) {
  if (id === "entry_gate") return "Cổng vào";
  if (id === "exit_gate") return "Cổng ra";
  if (id === "kiosk") return "Kiosk";
  return id;
}

function formatTime(value?: string) {
  if (!value) return "--:--";
  return new Date(value).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function formatShortTime(value?: string) {
  if (!value) return "--:--";
  return new Date(value).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
}

function formatConfidence(value?: number | null) {
  if (typeof value !== "number") return "-";
  return `${Math.round(value * 100)}%`;
}

function buildAccessLogFromEvent(event: CameraEvent): AccessLogPublic {
  return {
    id: `${event.camera_id}-${event.patron_id || event.student_code || "unknown"}-${Date.now()}`,
    patron_id: event.patron_id || null,
    patron_name: event.full_name || null,
    student_code: event.student_code || null,
    access_type: event.access_type === "exit" ? "exit" : "entry",
    verify_method: "face",
    confidence: event.score ?? null,
    camera_id: event.camera_id,
    access_time: new Date().toISOString(),
    status: event.status,
  };
}

function AccessTypeChip({ type }: { type?: string }) {
  if (type === "entry") return <LibIuhChip size="small" color="success" label="Vào" sx={chipFontWeightFontSizeSx} />;
  if (type === "exit") return <LibIuhChip size="small" color="warning" label="Ra" sx={chipFontWeightFontSizeSx} />;
  return <LibIuhChip size="small" label={type || "?"} sx={chipFontWeightFontSizeSx} />;
}

function StatusChip({ status }: { status?: string }) {
  if (status === "success" || status === "granted") return <LibIuhChip size="small" color="success" label="Thành công" variant="outlined" sx={chipOutlinedFontWeightFontSizeSx} />;
  if (status === "no_match") return <LibIuhChip size="small" color="warning" label="Không khớp" variant="outlined" sx={chipOutlinedFontWeightFontSizeSx} />;
  if (status === "expired") return <LibIuhChip size="small" color="warning" label="Hết hạn" variant="outlined" sx={chipOutlinedFontWeightFontSizeSx} />;
  if (status === "spoof") return <LibIuhChip size="small" color="error" label="Giả mạo" variant="outlined" sx={chipOutlinedFontWeightFontSizeSx} />;
  if (status === "wrong_direction") return <LibIuhChip size="small" color="warning" label="Sai chiều" variant="outlined" sx={chipOutlinedFontWeightFontSizeSx} />;
  if (status === "already_granted") return <LibIuhChip size="small" color="info" label="Đã ghi nhận" variant="outlined" sx={chipOutlinedFontWeightFontSizeSx} />;
  return <LibIuhChip size="small" color="error" label={status === "denied" ? "Từ chối" : "Thất bại"} variant="outlined" sx={chipOutlinedFontWeightFontSizeSx} />;
}

export default function StatsPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const { can, loading: permLoading } = usePermission();
  const canReadStats = can("stats", "read");
  const canPrintStats = can("stats", "print");
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [todayLogs, setTodayLogs] = useState<AccessLogPublic[]>([]);
  const [activePatrons, setActivePatrons] = useState<ActivePatron[]>([]);
  const [activeBorrows, setActiveBorrows] = useState<BorrowRecord[]>([]);
  const [borrowStats, setBorrowStats] = useState<{ total: number; active: number; overdue: number } | null>(null);
  const [cameraStatuses, setCameraStatuses] = useState<CameraStatus[]>([]);
  const [weeklyData, setWeeklyData] = useState<{ thisWeek: number[]; lastWeek: number[] }>({ thisWeek: [], lastWeek: [] });
  const [hourlyBuckets, setHourlyBuckets] = useState<HourlyStatItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [realtimeState, setRealtimeState] = useState<RealtimeState>("connecting");

  const refreshActivePatrons = useCallback(async () => {
    try {
      const active = await api.getActivePatrons();
      setActivePatrons(active.items);
    } catch {
    }
  }, []);

  useEffect(() => {
    if (permLoading || !canReadStats) {
      if (!permLoading) setLoading(false);
      return;
    }
    (async () => {
      try {
        const today = toDateStr(new Date());
        const now = new Date();
        const thisMonday = new Date(now);
        thisMonday.setDate(now.getDate() - now.getDay() + 1);
        const lastMonday = new Date(thisMonday);
        lastMonday.setDate(thisMonday.getDate() - 7);
        const lastSunday = new Date(lastMonday);
        lastSunday.setDate(lastMonday.getDate() + 6);

        // Fetch all data in a single parallel batch to eliminate sequential waterfall
        const [
          sRes,
          logsRes,
          activeRes,
          bStatsRes,
          allActiveRes,
          camerasRes,
          thisWeekRes,
          lastWeekRes,
          hourlyRes,
        ] = await Promise.allSettled([
          api.getStats(),
          api.getAccessLogs({ dateFrom: today, limit: 100 }),
          api.getActivePatrons(),
          api.getBorrowStats(),
          api.getAllActiveBorrows(),
          api.getCameraStatus(),
          api.getAccessFrequency({ dateFrom: toDateStr(thisMonday), dateTo: today }),
          api.getAccessFrequency({ dateFrom: toDateStr(lastMonday), dateTo: toDateStr(lastSunday) }),
          api.getHourlyStats(today),
        ]);

        if (sRes.status === "fulfilled") setStats(sRes.value);
        if (logsRes.status === "fulfilled") setTodayLogs(logsRes.value.items.filter(isPhysicalAccessLog));
        if (activeRes.status === "fulfilled") setActivePatrons(activeRes.value.items);
        if (bStatsRes.status === "fulfilled") setBorrowStats(bStatsRes.value);
        if (allActiveRes.status === "fulfilled") setActiveBorrows(allActiveRes.value || []);
        if (camerasRes.status === "fulfilled") setCameraStatuses(camerasRes.value);
        if (hourlyRes.status === "fulfilled") setHourlyBuckets(hourlyRes.value);

        const thisWeekDaily = thisWeekRes.status === "fulfilled" ? thisWeekRes.value.daily || [] : [];
        const lastWeekDaily = lastWeekRes.status === "fulfilled" ? lastWeekRes.value.daily || [] : [];

        const thisWeekTotals = thisWeekDaily.reduce(
          (acc, d) => { acc.push(d.entry + d.exit); return acc; },
          [] as number[]
        );
        const lastWeekTotals = Array.from({ length: 7 }, (_, i) => {
          const found = lastWeekDaily[i];
          return found ? found.entry + found.exit : 0;
        });

        setWeeklyData({ thisWeek: thisWeekTotals, lastWeek: lastWeekTotals });
      } catch (err) {
        console.error("Failed to load stats:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    setRealtimeState("connecting");
    const cleanup = api.connectAccessSSE(
      (event: CameraEvent) => {
        if (event.status !== "granted") return;
        const log = buildAccessLogFromEvent(event);
        if (!isPhysicalAccessLog(log)) return;
        setTodayLogs((prev) => [log, ...prev].slice(0, 200));
        setStats((prev) => prev ? {
          ...prev,
          today_entries: prev.today_entries + (log.access_type === "entry" ? 1 : 0),
          today_exits: prev.today_exits + (log.access_type === "exit" ? 1 : 0),
        } : prev);
        refreshActivePatrons();
      },
      (connected) => setRealtimeState(connected ? "connected" : "disconnected"),
    );
    return cleanup;
  }, [refreshActivePatrons, permLoading, canReadStats]);

  const todayLabel = useMemo(() => new Date().toLocaleDateString("vi-VN", {
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }), []);

  const hourlyData = useMemo(() => {
    if (hourlyBuckets && hourlyBuckets.length === 24) {
      return hourlyBuckets;
    }
    const buckets = Array.from({ length: 24 }, (_, hour) => ({ hour, entry: 0, exit: 0, total: 0 }));
    todayLogs.forEach((log) => {
      const hour = new Date(log.access_time).getHours();
      if (log.access_type === "entry") buckets[hour].entry += 1;
      if (log.access_type === "exit") buckets[hour].exit += 1;
      buckets[hour].total += 1;
    });
    return buckets;
  }, [hourlyBuckets, todayLogs]);

  const hasHourlyData = hourlyData.some((item) => item.total > 0);

  const recentBorrows = useMemo(() => [...activeBorrows]
    .sort((a, b) => new Date(b.borrow_at).getTime() - new Date(a.borrow_at).getTime())
    .slice(0, 12), [activeBorrows]);

  const topPatrons = useMemo(() => {
    const countMap = new Map<string, { name: string; code: string; count: number; lastTime: string }>();
    todayLogs.forEach((log) => {
      if (!log.patron_id) return;
      if (log.access_type !== "entry") return;
      const existing = countMap.get(log.patron_id);
      if (existing) {
        existing.count += 1;
        if (log.access_time > existing.lastTime) existing.lastTime = log.access_time;
      } else {
        countMap.set(log.patron_id, {
          name: log.patron_name || "Không rõ",
          code: log.student_code || log.patron_id,
          count: 1,
          lastTime: log.access_time,
        });
      }
    });
    return Array.from(countMap.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }, [todayLogs]);

  const weeklyAvg = useMemo(() => {
    if (!weeklyData.thisWeek.length) return 0;
    return Math.round(weeklyData.thisWeek.reduce((a, b) => a + b, 0) / weeklyData.thisWeek.length);
  }, [weeklyData]);

  const weeklyDayLabels = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

  const realtimeColor = realtimeState === "connected" ? "success" : realtimeState === "connecting" ? "warning" : "error";
  const realtimeLabel = realtimeState === "connected" ? "Đang cập nhật" : realtimeState === "connecting" ? "Đang kết nối" : "Mất kết nối";

  const onlineCameras = cameraStatuses.filter((c) => c.connected).length;
  const totalCameras = cameraStatuses.length;

  const handleExportCsv = () => {
    if (!stats) return;
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows: string[] = [
      ["Nhóm chỉ số", "Chỉ tiêu", "Giá trị"].map(esc).join(","),
      ["Tổng quan", "Tổng độc giả", stats.total_patrons ?? 0].map(esc).join(","),
      ["Tổng quan", "Đang có mặt trong thư viện", stats.active_patrons ?? activePatrons.length].map(esc).join(","),
      ["Tổng quan", "Lượt vào hôm nay", stats.today_entries ?? 0].map(esc).join(","),
      ["Tổng quan", "Lượt ra hôm nay", stats.today_exits ?? 0].map(esc).join(","),
      ["Mượn trả", "Tổng lượt mượn", borrowStats?.total ?? 0].map(esc).join(","),
      ["Mượn trả", "Đang mượn", borrowStats?.active ?? activeBorrows.length].map(esc).join(","),
      ["Mượn trả", "Quá hạn", borrowStats?.overdue ?? 0].map(esc).join(","),
      ["Thiết bị", "Camera trực tuyến", `${onlineCameras}/${totalCameras}`].map(esc).join(","),
    ];
    if (weeklyData.thisWeek.length > 0) {
      rows.push("");
      rows.push(["Ngày trong tuần", "Tuần này", "Tuần trước"].map(esc).join(","));
      weeklyDayLabels.forEach((day, idx) => {
        rows.push([day, weeklyData.thisWeek[idx] ?? 0, weeklyData.lastWeek[idx] ?? 0].map(esc).join(","));
      });
    }
    if (hourlyBuckets.length > 0) {
      rows.push("");
      rows.push(["Khung giờ", "Lượt vào", "Lượt ra"].map(esc).join(","));
      hourlyBuckets.forEach((b) => {
        rows.push([`${b.hour}:00`, b.entries ?? 0, b.exits ?? 0].map(esc).join(","));
      });
    }
    const csvContent = "\uFEFF" + rows.join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const stamp = new Date().toISOString().replace(/[^0-9]/g, "").slice(0, 14);
    a.href = url;
    a.download = `thong_ke_van_hanh_${stamp}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!permLoading && !canReadStats) {
    return (
      <LibIuhEmptyState
        icon={<AlertIcon sx={{ fontSize: 56, color: "warning.main" }} />}
        title="Không có quyền xem thống kê"
        description="Bạn cần quyền xem báo cáo thống kê (stats:read) để truy cập màn hình này."
      />
    );
  }

  return (
    <LibIuhLoadingOverlay loading={loading} message="Đang tải thống kê vận hành...">
      {!stats ? (
        <LibIuhAlert severity="info">Không có dữ liệu thống kê.</LibIuhAlert>
      ) : (
        <LibIuhStack spacing={3}>
          <LibIuhPageHeader
            title="Thống kê vận hành"
            subtitle={`${todayLabel} — Theo dõi ra/vào, hiện diện và mượn trả`}
            icon={ChartIcon}
            actions={
              <LibIuhWrappingStack direction="row" spacing={1.5}>
                <LibIuhSemiboldChip
                  variant="outlined"
                  label={`Tổng độc giả: ${(stats.total_patrons ?? 0).toLocaleString("vi-VN")}`}
                />
                <LibIuhSemiboldChip
                  color={realtimeColor as any}
                  icon={<RadioIcon sx={radioIconFontSizeSx} />}
                  label={realtimeLabel}
                />
                {canPrintStats ? (
                  <LibIuhButton
                    variant="outlined"
                    size="small"
                    startIcon={<FileDownloadOutlinedIcon />}
                    onClick={handleExportCsv}
                  >
                    Xuất CSV
                  </LibIuhButton>
                ) : null}
              </LibIuhWrappingStack>
            }
          />
<LibIuhPageBody>

          <LibIuhTabNavigation
            tabs={[
              { label: "Tổng quan", href: "/stats" },
              { label: "Báo cáo nghiệp vụ", href: "/stats/reports" },
              { label: "Tài chính", href: "/stats/finance" },
              { label: "Kho sách", href: "/stats/inventory" },
              { label: "Nhận diện", href: "/stats/recognition" },
              { label: "Real-time", href: "/stats/realtime" },
            ]}
          />

          {/* Dãy KPI chuẩn 5 giây */}
          <LibIuhBox sx={boxLayoutSx}>
            {/* Card 1 (Top-Left): Chỉ số cốt lõi nhất - Đang có mặt & Sức chứa */}
            <LibIuhStatCard
              label="Đang trong thư viện"
              value={activePatrons.length}
              icon={UserIcon}
              gradient={STAT_GRADIENT.entry}
              pct={Math.min(100, Math.round((activePatrons.length / 200) * 100))}
              delta={`${Math.min(100, Math.round((activePatrons.length / 200) * 100))}% sức chứa (${activePatrons.length}/200 chỗ)`}
              deltaColor={activePatrons.length / 200 >= 0.9 ? "error" : activePatrons.length / 200 >= 0.75 ? "warning" : "default"}
              index={0}
            />

            {/* Card 2: Lưu lượng vào hôm nay & Mốc so sánh với lượt ra + TB tuần */}
            <LibIuhStatCard
              label="Lượt vào hôm nay"
              value={stats.today_entries}
              icon={LoginIcon}
              gradient={STAT_GRADIENT.top}
              pct={(stats.today_entries + stats.today_exits) > 0 ? Math.round((stats.today_entries / (stats.today_entries + stats.today_exits)) * 100) : undefined}
              delta={`Đã ra: ${stats.today_exits} · TB tuần: ${weeklyAvg}/ngày`}
              deltaColor="default"
              index={1}
            />

            {/* Card 3: Sách đang mượn & Cảnh báo quá hạn (Tô màu có mục đích) */}
            <LibIuhStatCard
              label="Sách đang mượn"
              value={borrowStats?.active ?? "—"}
              icon={BookIcon}
              gradient={borrowStats && borrowStats.overdue > 0 ? STAT_GRADIENT.overdue : `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#475569"]} 0%, ${LIB_IUH_LEGACY_COLORS["#334155"]} 100%)`}
              pct={borrowStats?.total ? Math.min(100, Math.round((borrowStats.active / borrowStats.total) * 100)) : undefined}
              delta={borrowStats ? (borrowStats.overdue > 0 ? `⚠ ${borrowStats.overdue} cuốn quá hạn cần thu hồi` : "✓ 0 sách quá hạn") : undefined}
              deltaColor={borrowStats && borrowStats.overdue > 0 ? "error" : "success"}
              index={2}
            />

            {/* Card 4: Tổng lượt mượn tích lũy */}
            <LibIuhStatCard
              label="Tổng lượt mượn"
              value={borrowStats?.total ?? "—"}
              icon={BookIcon}
              gradient={`linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_COLORS.primaryDark} 100%)`}
              pct={100}
              delta={borrowStats ? `Đang lưu thông: ${borrowStats.active} cuốn` : undefined}
              deltaColor="default"
              index={3}
            />
          </LibIuhBox>

          <LibIuhDashboardCard title="So sánh tuần" subtitle="Tổng lượt ra/vào theo ngày — Tuần này vs Tuần trước">
            <LibIuhBox sx={boxLayoutSx2}>
              <LibIuhBox sx={boxHeightWidthSx}>
                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={220}>
                  <BarChart data={weeklyDayLabels.map((day, i) => ({
                    day,
                    thisWeek: weeklyData.thisWeek[i] || 0,
                    lastWeek: weeklyData.lastWeek[i] || 0,
                  }))} margin={{ top: 5, right: 10, left: -18, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} vertical={false} />
                    <XAxis dataKey="day" tick={{ fill: theme.palette.text.secondary, fontSize: 11 }} />
                    <YAxis allowDecimals={false} tick={{ fill: theme.palette.text.secondary, fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: theme.palette.background.paper,
                        border: `1px solid ${theme.palette.divider}`,
                        borderRadius: 8,
                        color: theme.palette.text.primary,
                        boxShadow: isDark ? "0 4px 20px rgba(0,0,0,0.5)" : "0 4px 20px rgba(0,0,0,0.08)",
                      }}
                      itemStyle={{ color: theme.palette.text.primary, fontWeight: 600 }}
                      labelStyle={{ color: theme.palette.text.secondary, fontWeight: 700 }}
                      formatter={(value: any, name: any) => [value, name === "thisWeek" ? "Tuần này" : "Tuần trước"]}
                    />
                    <Legend
                      wrapperStyle={{ color: theme.palette.text.secondary, fontSize: 12 }}
                      formatter={(value) => <LibIuhChartLegendLabel>{value}</LibIuhChartLegendLabel>}
                    />
                    <Bar dataKey="lastWeek" name="Tuần trước" fill={alpha(theme.palette.primary.main, 0.25)} radius={[4, 4, 0, 0]} />
                    <Bar dataKey="thisWeek" name="Tuần này" fill={isDark ? LIB_IUH_LEGACY_COLORS["#38BDF8"] : LIB_IUH_LEGACY_COLORS["#0284C7"]} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </LibIuhBox>
              <LibIuhBox sx={boxPBorderLeftSx}>
                <LibIuhStack spacing={2}>
                  <LibIuhBox>
                    <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontWeightTextTransformSx}>
                      Trung bình / ngày
                    </LibIuhTypography>
                    <LibIuhTypography variant="h4" sx={{ fontWeight: 700, color: isDark ? LIB_IUH_LEGACY_COLORS["#38BDF8"] : LIB_IUH_LEGACY_COLORS["#0284C7"] }}>
                      {weeklyAvg.toLocaleString("vi-VN")}
                    </LibIuhTypography>
                  </LibIuhBox>
                  <LibIuhBox>
                    <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontWeightTextTransformSx}>
                      Hôm nay
                    </LibIuhTypography>
                    <LibIuhBoldText variant="h5">
                      {todayLogs.length.toLocaleString("vi-VN")}
                    </LibIuhBoldText>
                    <LibIuhTypography variant="caption" color="text.secondary">
                      {weeklyAvg > 0 ? `${todayLogs.length >= weeklyAvg ? "+" : ""}${Math.round(((todayLogs.length - weeklyAvg) / weeklyAvg) * 100)}% so với TB` : "—"}
                    </LibIuhTypography>
                  </LibIuhBox>
                  <LibIuhBox>
                    <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontWeightTextTransformSx}>
                      Tổng tuần này
                    </LibIuhTypography>
                    <LibIuhBoldText variant="h5">
                      {weeklyData.thisWeek.reduce((a, b) => a + b, 0).toLocaleString("vi-VN")}
                    </LibIuhBoldText>
                  </LibIuhBox>
                </LibIuhStack>
              </LibIuhBox>
            </LibIuhBox>
          </LibIuhDashboardCard>

          <LibIuhBox sx={boxLayoutSx3}>
            <LibIuhDashboardCard title="Lượt ra/vào theo giờ" subtitle="Tách lượt vào và ra để nhìn cao điểm trong ngày">
              {!hasHourlyData ? (
                <LibIuhEmptyState
                  icon={<ClockIcon sx={clockIconFontSizeColorSx} />}
                  title="Chưa có lượt ra/vào hôm nay"
                />
              ) : (
                <LibIuhBox sx={boxHeightWidthSx2}>
                  <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={288}>
                    <BarChart data={hourlyData} margin={{ top: 10, right: 10, left: -18, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} vertical={false} />
                      <XAxis dataKey="hour" tick={{ fill: theme.palette.text.secondary, fontSize: 11 }} interval={1} />
                      <YAxis allowDecimals={false} tick={{ fill: theme.palette.text.secondary, fontSize: 11 }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: theme.palette.background.paper,
                          border: `1px solid ${theme.palette.divider}`,
                          borderRadius: 8,
                          color: theme.palette.text.primary,
                          boxShadow: isDark ? "0 4px 20px rgba(0,0,0,0.5)" : "0 4px 20px rgba(0,0,0,0.08)",
                        }}
                        itemStyle={{ color: theme.palette.text.primary, fontWeight: 600 }}
                        labelStyle={{ color: theme.palette.text.secondary, fontWeight: 700 }}
                        labelFormatter={(label) => `${label}:00 - ${label}:59`}
                        formatter={(value: any, name: any) => [value, name === "entry" ? "Vào" : "Ra"]}
                      />
                      <Legend
                        wrapperStyle={{ color: theme.palette.text.secondary, fontSize: 12 }}
                        formatter={(value) => <LibIuhChartLegendLabel>{value}</LibIuhChartLegendLabel>}
                      />
                      <Bar dataKey="entry" name="Vào" fill={isDark ? LIB_IUH_LEGACY_COLORS["#38BDF8"] : LIB_IUH_COLORS.text} radius={[4, 4, 0, 0]} />
                      <Bar dataKey="exit" name="Ra" fill={isDark ? LIB_IUH_LEGACY_COLORS["#FBBF24"] : LIB_IUH_COLORS.warning} radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </LibIuhBox>
              )}
            </LibIuhDashboardCard>

            <LibIuhDashboardCard title="Đang trong thư viện" subtitle={`${activePatrons.length} độc giả đang hiện diện`}>
              {activePatrons.length === 0 ? (
                <LibIuhEmptyState
                  icon={<UsersIcon sx={clockIconFontSizeColorSx} />}
                  title="Không có ai trong thư viện"
                />
              ) : (
                <LibIuhStack spacing={1} sx={stackMaxHeightOverflowYSx}>
                  {activePatrons.slice(0, 20).map((p, idx) => (
                    <LibIuhPaper
                      key={p.id}
                      variant="outlined"
                      sx={{
                        p: 1.25,
                        borderRadius: 2,
                        transition: "background 0.15s",
                        "&:hover": { bgcolor: (t) => alpha(t.palette.primary.main, 0.04) },
                        ...staggerSx(idx),
                      }}
                    >
                      <LibIuhSpacedStack direction="row" spacing={1.5}>
                        <LibIuhStack direction="row" spacing={1.25} sx={stackAlignItemsMinWidthSx}>
                          <LibIuhAvatar sx={{ bgcolor: STAT_GRADIENT.active, fontWeight: 900, width: 36, height: 36, fontSize: 14, boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}>
                            {p.full_name?.charAt(0) || "?"}
                          </LibIuhAvatar>
                          <LibIuhBox>
                            <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFontSizeSx} noWrap>{p.full_name || "Không rõ tên"}</LibIuhTypography>
                            <LibIuhMonospaceText variant="caption" color="text.secondary">{p.student_code || "---"}</LibIuhMonospaceText>
                          </LibIuhBox>
                        </LibIuhStack>
                        <LibIuhBox sx={boxTextAlignSx}>
                          <LibIuhMonospaceText variant="caption">{formatShortTime(p.entered_at)}</LibIuhMonospaceText>
                          <LibIuhStack direction="row" spacing={0.5} sx={stackAlignItemsJustifyContentSx}>
                            <CameraIcon sx={cameraIconFontSizeSx} color="disabled" />
                            <LibIuhMonospaceText variant="caption" color="text.secondary">{formatCameraId(p.camera_id)}</LibIuhMonospaceText>
                          </LibIuhStack>
                        </LibIuhBox>
                      </LibIuhSpacedStack>
                    </LibIuhPaper>
                  ))}
                </LibIuhStack>
              )}
            </LibIuhDashboardCard>
          </LibIuhBox>

          <LibIuhDashboardCard title="Trạng thái camera" subtitle={`${onlineCameras}/${totalCameras} camera đang hoạt động`}>
            {cameraStatuses.length === 0 ? (
              <LibIuhEmptyState
                icon={<CameraIcon sx={clockIconFontSizeColorSx} />}
                title="Không có camera nào"
              />
            ) : (
              <LibIuhBox sx={boxLayoutSx4}>
                {cameraStatuses.map((cam, idx) => {
                  const isOnline = cam.connected && cam.running;
                  const hasError = cam.last_error && !isOnline;
                  return (
                    <LibIuhPaper
                      key={cam.camera_id}
                      variant="outlined"
                      sx={{
                        borderRadius: 1,
                        overflow: "hidden",
                        borderColor: isOnline ? "success.main" : "error.main",
                        borderWidth: isOnline ? 1 : 2,
                        transition: "transform 0.2s, box-shadow 0.2s",
                        "&:hover": { transform: "translateY(-2px)", boxShadow: 4 },
                        ...staggerSx(idx),
                      }}
                    >
                      <LibIuhBox sx={boxPSx}>
                        <LibIuhStack direction="row" spacing={1.5} sx={stackAlignItemsMbSx}>
                          <LibIuhAvatar sx={{ bgcolor: isOnline ? LIB_IUH_LEGACY_COLORS["#10B981"] : LIB_IUH_LEGACY_COLORS["#EF4444"], width: 40, height: 40, boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}>
                            <CameraIcon sx={cameraIconFontSizeSx2} />
                          </LibIuhAvatar>
                          <LibIuhBox sx={boxFlexSx}>
                            <LibIuhBoldText variant="subtitle2">
                              {cameraLabel(cam.camera_id)}
                            </LibIuhBoldText>
                            <LibIuhCenteredStack direction="row" spacing={0.5}>
                              {isOnline ? (
                                <CheckCircleIcon sx={checkCircleIconFontSizeColorSx} />
                              ) : (
                                <ErrorOutlineIcon sx={errorOutlineIconFontSizeColorSx} />
                              )}
                              <LibIuhSemiboldText variant="caption" color={isOnline ? "success.main" : "error.main"}>
                                {isOnline ? "Online" : "Offline"}
                              </LibIuhSemiboldText>
                            </LibIuhCenteredStack>
                          </LibIuhBox>
                        </LibIuhStack>

                        <LibIuhStack spacing={1}>
                          <LibIuhJustifiedStack direction="row">
                            <LibIuhTypography variant="caption" color="text.secondary">Khung hình</LibIuhTypography>
                            <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightFontFamilySx}>{cam.frames_processed.toLocaleString("vi-VN")}</LibIuhTypography>
                          </LibIuhJustifiedStack>
                          {cam.last_frame_time ? (
                            <LibIuhJustifiedStack direction="row">
                              <LibIuhTypography variant="caption" color="text.secondary">Khung cuối</LibIuhTypography>
                              <LibIuhMonospaceText variant="caption">{formatShortTime(cam.last_frame_time)}</LibIuhMonospaceText>
                            </LibIuhJustifiedStack>
                          ) : null}
                          {cam.retry_count > 0 ? (
                            <LibIuhJustifiedStack direction="row">
                              <LibIuhTypography variant="caption" color="text.secondary">Retry</LibIuhTypography>
                              <LibIuhChip size="small" label={cam.retry_count} color="warning" sx={chipHeightFontSizeSx} />
                            </LibIuhJustifiedStack>
                          ) : null}
                          {hasError ? (
                            <LibIuhTypography variant="caption" color="error.main" sx={typographyCaptionMtLineHeightSx}>
                              {cam.last_error}
                            </LibIuhTypography>
                          ) : null}
                        </LibIuhStack>
                      </LibIuhBox>
                    </LibIuhPaper>
                  );
                })}
              </LibIuhBox>
            )}
          </LibIuhDashboardCard>

          <LibIuhDashboardCard title="Độc giả tích cực nhất hôm nay" subtitle="Top 5 độc giả lui tới thư viện nhiều nhất">
            {topPatrons.length === 0 ? (
              <LibIuhEmptyState
                icon={<EmojiEventsIcon sx={clockIconFontSizeColorSx} />}
                title="Chưa có dữ liệu hôm nay"
              />
            ) : (
              <LibIuhBox sx={boxLayoutSx5}>
                {topPatrons.map((patron, idx) => (
                  <LibIuhPaper
                    key={idx}
                    variant="outlined"
                    sx={{
                      p: 2,
                      borderRadius: 1,
                      textAlign: "center",
                      position: "relative",
                      overflow: "hidden",
                      transition: "transform 0.2s, box-shadow 0.2s",
                      "&:hover": { transform: "translateY(-2px)", boxShadow: 4 },
                      borderColor: idx === 0 ? LIB_IUH_LEGACY_COLORS["#F59E0B"] : "divider",
                      borderWidth: idx === 0 ? 2 : 1,
                      ...staggerSx(idx),
                    }}
                  >
                    {idx === 0 ? (
                      <LibIuhBox sx={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: STAT_GRADIENT.top }} />
                    ) : null}
                    <LibIuhAvatar sx={{ bgcolor: STAT_GRADIENT.top, width: 48, height: 48, mx: "auto", mb: 1, boxShadow: "0 4px 12px rgba(0,0,0,0.15)", fontSize: idx === 0 ? 20 : 16 }}>
                      {idx === 0 ? "🏆" : `#${idx + 1}`}
                    </LibIuhAvatar>
                    <LibIuhBoldText variant="body2" noWrap>{patron.name}</LibIuhBoldText>
                    <LibIuhMonospaceText variant="caption" color="text.secondary">{patron.code}</LibIuhMonospaceText>
                    <LibIuhTypography variant="h5" sx={typographyH5FontWeightColorSx}>
                      {patron.count}
                    </LibIuhTypography>
                    <LibIuhTypography variant="caption" color="text.secondary">lượt</LibIuhTypography>
                    <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionDisplayMtSx}>
                      {formatShortTime(patron.lastTime)}
                    </LibIuhTypography>
                  </LibIuhPaper>
                ))}
              </LibIuhBox>
            )}
          </LibIuhDashboardCard>

          {/* Links đến các chuyên mục thống kê chuyên sâu */}
          <LibIuhBox sx={boxLayoutSx6}>
            <LibIuhBox
              component={Link}
              href="/stats/finance"
              sx={boxBorderRadiusBorderSx}
            >
              <LibIuhStack spacing={1.5} direction="column" sx={stackAlignItemsTextAlignSx}>
                <LibIuhBox
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: 1,
                    background: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#059669"]} 0%, ${LIB_IUH_LEGACY_COLORS["#047857"]} 100%)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    boxShadow: "0 8px 24px rgba(5, 150, 105, 0.3)",
                  }}
                >
                  <AttachMoneyIcon sx={attachMoneyIconFontSizeSx} />
                </LibIuhBox>
                <LibIuhBoldText variant="h6">
                  Thống kê Tài chính
                </LibIuhBoldText>
                <LibIuhTypography variant="body2" color="text.secondary">
                  Tiền phạt, thu phí, phương thức thanh toán
                </LibIuhTypography>
              </LibIuhStack>
            </LibIuhBox>

            <LibIuhBox
              component={Link}
              href="/stats/inventory"
              sx={boxBorderRadiusBorderSx}
            >
              <LibIuhStack spacing={1.5} direction="column" sx={stackAlignItemsTextAlignSx}>
                <LibIuhBox
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: 1,
                    background: `linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_COLORS.textSecondary} 100%)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    boxShadow: "0 8px 24px rgba(10, 37, 64, 0.3)",
                  }}
                >
                  <MenuBookIcon sx={attachMoneyIconFontSizeSx} />
                </LibIuhBox>
                <LibIuhBoldText variant="h6">
                  Thống kê Kho sách
                </LibIuhBoldText>
                <LibIuhTypography variant="body2" color="text.secondary">
                  Tình trạng sách, phân loại, định giá
                </LibIuhTypography>
              </LibIuhStack>
            </LibIuhBox>

            <LibIuhBox
              component={Link}
              href="/stats/recognition"
              sx={boxBorderRadiusBorderSx}
            >
              <LibIuhStack spacing={1.5} direction="column" sx={stackAlignItemsTextAlignSx}>
                <LibIuhBox
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: 1,
                    background: `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_COLORS.primaryDark} 100%)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    boxShadow: "0 8px 24px rgba(48, 79, 254, 0.3)",
                  }}
                >
                  <VerifiedUserIcon sx={attachMoneyIconFontSizeSx} />
                </LibIuhBox>
                <LibIuhBoldText variant="h6">
                  Nhận diện Khuôn mặt
                </LibIuhBoldText>
                <LibIuhTypography variant="body2" color="text.secondary">
                  Độ chính xác AI, anti-spoofing, xu hướng
                </LibIuhTypography>
              </LibIuhStack>
            </LibIuhBox>

            <LibIuhBox
              component={Link}
              href="/stats/realtime"
              sx={boxBorderRadiusBorderSx}
            >
              <LibIuhStack spacing={1.5} direction="column" sx={stackAlignItemsTextAlignSx}>
                <LibIuhBox
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: 1,
                    background: `linear-gradient(135deg, ${LIB_IUH_COLORS.warning} 0%, ${LIB_IUH_COLORS.warning} 100%)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    boxShadow: "0 8px 24px rgba(212, 175, 55, 0.3)",
                  }}
                >
                  <RadioIcon sx={attachMoneyIconFontSizeSx} />
                </LibIuhBox>
                <LibIuhBoldText variant="h6">
                  Giám sát Real-time
                </LibIuhBoldText>
                <LibIuhTypography variant="body2" color="text.secondary">
                  Camera cổng, hiện diện, luồng sự kiện
                </LibIuhTypography>
              </LibIuhStack>
            </LibIuhBox>
          </LibIuhBox>

          <LibIuhDashboardCard title="Hoạt động hôm nay" subtitle="Các lượt ra/vào mới nhất từ entry_gate, exit_gate và kiosk">
            {todayLogs.length === 0 ? (
              <LibIuhEmptyState
                icon={<RadioIcon sx={clockIconFontSizeColorSx} />}
                title="Chưa có hoạt động hôm nay"
              />
            ) : (
              <LibIuhTableContainer>
                <LibIuhTable size="small">
                  <LibIuhTableHead>
                    <LibIuhTableRow sx={tableRowAppearanceSx}>
                      <LibIuhTableCell>Thời gian</LibIuhTableCell>
                      <LibIuhTableCell>Độc giả</LibIuhTableCell>
                      <LibIuhTableCell>Loại</LibIuhTableCell>
                      <LibIuhTableCell>Camera</LibIuhTableCell>
                      <LibIuhTableCell>Độ tin cậy</LibIuhTableCell>
                      <LibIuhTableCell>Trạng thái</LibIuhTableCell>
                    </LibIuhTableRow>
                  </LibIuhTableHead>
                  <LibIuhTableBody>
                    {todayLogs.slice(0, 30).map((log, idx) => (
                      <LibIuhTableRow
                        key={log.id}
                        hover
                        sx={{
                          transition: "background 0.15s",
                          "&:hover": { bgcolor: (t) => alpha(t.palette.primary.main, 0.04) },
                          "&:last-child td": { border: 0 },
                          animation: `${slideInRight} 0.3s ease-out`,
                          animationDelay: `${idx * 0.03}s`,
                          animationFillMode: "both",
                        }}
                      >
                        <LibIuhTableCell sx={tableCellFontFamilyFontSizeSx}>{formatTime(log.access_time)}</LibIuhTableCell>
                        <LibIuhTableCell>
                          <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFontSizeSx}>{log.patron_name || "Không rõ tên"}</LibIuhTypography>
                          <LibIuhMonospaceText variant="caption" color="text.secondary">{log.student_code || log.patron_id || "---"}</LibIuhMonospaceText>
                        </LibIuhTableCell>
                        <LibIuhTableCell><AccessTypeChip type={log.access_type} /></LibIuhTableCell>
                        <LibIuhTableCell sx={tableCellFontFamilyFontSizeSx}>{formatCameraId(log.camera_id)}</LibIuhTableCell>
                        <LibIuhTableCell sx={tableCellFontFamilyFontSizeSx}>{formatConfidence(log.confidence)}</LibIuhTableCell>
                        <LibIuhTableCell><StatusChip status={log.status} /></LibIuhTableCell>
                      </LibIuhTableRow>
                    ))}
                  </LibIuhTableBody>
                </LibIuhTable>
              </LibIuhTableContainer>
            )}
          </LibIuhDashboardCard>

          {(borrowStats?.overdue ?? 0) > 0 ? (
            <LibIuhPaper
              variant="outlined"
              sx={{
                p: 2.5,
                borderRadius: 1,
                borderColor: "error.main",
                borderWidth: 2,
                bgcolor: (t) => alpha(t.palette.error.main, 0.04),
              }}
            >
              <LibIuhCenteredStack direction="row" spacing={1.5}>
                <LibIuhAvatar sx={{ bgcolor: STAT_GRADIENT.overdue, width: 44, height: 44 }}>
                  <AlertIcon sx={alertIconFontSizeSx} />
                </LibIuhAvatar>
                <LibIuhBox>
                  <LibIuhTypography variant="subtitle1" sx={typographySubtitle1FontWeightColorSx}>
                    {borrowStats?.overdue} sách quá hạn cần xử lý
                  </LibIuhTypography>
                  <LibIuhTypography variant="body2" color="text.secondary">
                    Vui lòng liên hệ độc giả để thu hồi sách
                  </LibIuhTypography>
                </LibIuhBox>
              </LibIuhCenteredStack>
            </LibIuhPaper>
          ) : null}

          <LibIuhDashboardCard
            title="Sách đang mượn"
            subtitle="Các phiếu mượn chưa được trả"
            actions={<LibIuhChip size="small" label={borrowStats?.active ?? 0} color="primary" sx={chipFontWeightHeightSx} />}
          >
            {recentBorrows.length === 0 ? (
              <LibIuhEmptyState
                icon={<BookIcon sx={clockIconFontSizeColorSx} />}
                title="Không có sách đang được mượn"
              />
            ) : (
              <LibIuhTableContainer>
                <LibIuhTable size="small">
                  <LibIuhTableHead>
                    <LibIuhTableRow sx={tableRowAppearanceSx}>
                      <LibIuhTableCell>Sách</LibIuhTableCell>
                      <LibIuhTableCell>Độc giả</LibIuhTableCell>
                      <LibIuhTableCell>Ngày mượn</LibIuhTableCell>
                      <LibIuhTableCell>Hạn trả</LibIuhTableCell>
                      <LibIuhTableCell>Trạng thái</LibIuhTableCell>
                    </LibIuhTableRow>
                  </LibIuhTableHead>
                  <LibIuhTableBody>
                    {recentBorrows.map((record, idx) => {
                      const overdue = new Date(record.due_at) < new Date();
                      return (
                        <LibIuhTableRow
                          key={record.id}
                          hover
                          selected={overdue}
                          sx={{
                            transition: "background 0.15s",
                            "&:hover": { bgcolor: (t) => alpha(t.palette.primary.main, 0.04) },
                            "&:last-child td": { border: 0 },
                            animation: `${slideInRight} 0.3s ease-out`,
                            animationDelay: `${idx * 0.04}s`,
                            animationFillMode: "both",
                          }}
                        >
                          <LibIuhTableCell>
                            <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFontSizeSx}>{record.book?.title || record.book_id}</LibIuhTypography>
                            <LibIuhMonospaceText variant="caption" color="text.secondary">{record.book?.isbn || record.book_id}</LibIuhMonospaceText>
                          </LibIuhTableCell>
                          <LibIuhTableCell sx={tableCellFontFamilyFontSizeSx}>{record.patron_id}</LibIuhTableCell>
                          <LibIuhTableCell sx={tableCellFontSizeSx}>{new Date(record.borrow_at).toLocaleDateString("vi-VN")}</LibIuhTableCell>
                          <LibIuhTableCell sx={tableCellFontSizeSx}>{new Date(record.due_at).toLocaleDateString("vi-VN")}</LibIuhTableCell>
                          <LibIuhTableCell>
                            <LibIuhChip
                              size="small"
                              color={overdue ? "error" : "success"}
                              label={overdue ? "Quá hạn" : "Đúng hạn"}
                              variant="outlined"
                              sx={{ fontWeight: 600, fontSize: "0.72rem", borderRadius: 1.5, animation: `${successPop} 0.35s ease-out` }}
                            />
                          </LibIuhTableCell>
                        </LibIuhTableRow>
                      );
                    })}
                  </LibIuhTableBody>
                </LibIuhTable>
              </LibIuhTableContainer>
            )}
          </LibIuhDashboardCard>

          {/* Tình trạng sách & Sách quá hạn cần thu hồi */}
          <LibIuhBox sx={boxLayoutSx7}>
            <BookConditionCard />
            <OverdueBooksCard borrows={activeBorrows} />
          </LibIuhBox>
        </LibIuhPageBody>
</LibIuhStack>
      )}
    </LibIuhLoadingOverlay>
  );
}
