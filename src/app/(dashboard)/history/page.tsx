"use client";
import type { AccessFrequencyDay, AccessLogPublic, CameraEvent } from "@/interface/Iaccess";
import LibIuhFilterTabs from "@/shared/LibIuhFilterTabs";
import LibIuhPageBody from "@/shared/LibIuhPageBody";
import LibIuhDateRangePicker from "@/shared/LibIuhDateRangePicker";
import { historyStyles } from "./history.styles";

import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhChip, LibIuhDivider, LibIuhGrid, LibIuhIconButton, LibIuhInputAdornment, LibIuhLinearProgress, LibIuhMenuItem, LibIuhPaper, LibIuhStack, LibIuhSwitch, LibIuhTextField, LibIuhTooltip, LibIuhTypography } from "@/shared/primitives";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useTheme } from "@mui/material";

import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import LoginOutlinedIcon from "@mui/icons-material/LoginOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import SensorsOutlinedIcon from "@mui/icons-material/SensorsOutlined";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import RestartAltOutlinedIcon from "@mui/icons-material/RestartAltOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import HighlightOffOutlinedIcon from "@mui/icons-material/HighlightOffOutlined";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import DoorFrontOutlinedIcon from "@mui/icons-material/DoorFrontOutlined";
import ExitToAppOutlinedIcon from "@mui/icons-material/ExitToAppOutlined";
import TerminalOutlinedIcon from "@mui/icons-material/TerminalOutlined";
import FaceOutlinedIcon from "@mui/icons-material/FaceOutlined";
import ClearOutlinedIcon from "@mui/icons-material/ClearOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";

import dayjs, { type Dayjs } from "dayjs";
import LibIuhTableView from "@/shared/LibIuhTableView";
import type { ColumnsType } from "antd/es/table";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from "recharts";

import api from "@/lib/api-client";
import { usePermission, getPermissionDeniedReason } from "@/lib/permission-context";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhStatCard from "@/shared/LibIuhStatCard";
import LibIuhLoadingOverlay from "@/shared/LibIuhLoadingOverlay";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";


const CAMERA_CONFIG: Record<string, { label: string; icon: any; color: string }> = {
  entry_gate: { label: "Cổng vào chính", icon: DoorFrontOutlinedIcon, color: LIB_IUH_LEGACY_COLORS["#10B981"] },
  exit_gate: { label: "Cổng ra thư viện", icon: ExitToAppOutlinedIcon, color: LIB_IUH_LEGACY_COLORS["#2563EB"] },
  kiosk: { label: "Kiosk tự phục vụ", icon: TerminalOutlinedIcon, color: LIB_IUH_LEGACY_COLORS["#F59E0B"] },
  web_login: { label: "Đăng nhập web", icon: FaceOutlinedIcon, color: LIB_IUH_LEGACY_COLORS["#8B5CF6"] },
};

function getStatusInfo(status: string) {
  if (status === "success" || status === "granted") {
    return { label: "Thành công", color: "success" as const, icon: CheckCircleOutlineOutlinedIcon, bg: "rgba(16, 185, 129, 0.12)", text: LIB_IUH_LEGACY_COLORS["#059669"] };
  }
  if (status === "expired") {
    return { label: "Hết hạn thẻ", color: "warning" as const, icon: WarningAmberOutlinedIcon, bg: "rgba(245, 158, 11, 0.12)", text: LIB_IUH_LEGACY_COLORS["#D97706"] };
  }
  if (status === "spoof") {
    return { label: "Phát hiện giả mạo", color: "error" as const, icon: ShieldOutlinedIcon, bg: "rgba(239, 68, 68, 0.12)", text: LIB_IUH_LEGACY_COLORS["#DC2626"] };
  }
  return { label: "Không khớp", color: "error" as const, icon: HighlightOffOutlinedIcon, bg: "rgba(239, 68, 68, 0.12)", text: LIB_IUH_LEGACY_COLORS["#DC2626"] };
}

function mapEventStatus(status: CameraEvent["status"]) {
  return status === "granted" ? "success" : status;
}

function formatRelativeTime(timestamp: string) {
  const diffMs = Date.now() - new Date(timestamp).getTime();
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return "Vừa xong";
  if (minutes < 60) return `${minutes} phút trước`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} giờ trước`;
  const days = Math.floor(hours / 24);
  return `${days} ngày trước`;
}

export default function HistoryPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const { can } = usePermission();
  const canPrintBorrow = can("borrows", "print");

  const [logs, setLogs] = useState<AccessLogPublic[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [live, setLive] = useState(true);

  // Filters
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [accessType, setAccessType] = useState("");
  const [cameraId, setCameraId] = useState("");
  const [status, setStatus] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [datePreset, setDatePreset] = useState<"all" | "today" | "7d" | "30d">("all");

  // Pagination
  const [skip, setSkip] = useState(0);
  const [limit, setLimit] = useState(50);
  const currentPage = Math.floor(skip / limit) + 1;

  // Chart Frequency Data
  const [frequency, setFrequency] = useState<AccessFrequencyDay[]>([]);
  const [freqLoading, setFreqLoading] = useState(false);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setSkip(0);
    }, 350);
    return () => clearTimeout(timer);
  }, [search]);

  // Load access logs from backend
  const load = useCallback(async () => {
    setLoading(true);
    try {
      setError(null);
      const data = await api.getAccessLogs({
        search: debouncedSearch || undefined,
        accessType: accessType || undefined,
        cameraId: cameraId || undefined,
        status: status || undefined,
        dateFrom: dateFrom || undefined,
        dateTo: dateTo || undefined,
        skip,
        limit,
      });
      setLogs(data.items);
      setTotal(data.total);
    } catch {
      setError("Không thể tải lịch sử ra/vào. Vui lòng kiểm tra lại kết nối mạng.");
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, accessType, cameraId, status, dateFrom, dateTo, skip, limit]);

  useEffect(() => {
    load();
  }, [load]);

  // Load frequency chart data
  useEffect(() => {
    (async () => {
      setFreqLoading(true);
      try {
        const data = await api.getAccessFrequency({
          dateFrom: dateFrom || undefined,
          dateTo: dateTo || undefined,
        });
        setFrequency(Array.isArray(data.daily) ? data.daily : []);
      } catch {
        // Silently handle chart loading errors
      } finally {
        setFreqLoading(false);
      }
    })();
  }, [dateFrom, dateTo]);

  // Connect SSE for real-time live log prepending
  const liveCleanup = useRef<(() => void) | null>(null);
  useEffect(() => {
    if (!live || skip !== 0) {
      if (liveCleanup.current) {
        liveCleanup.current();
        liveCleanup.current = null;
      }
      return;
    }

    const cleanup = api.connectAccessSSE((event: CameraEvent) => {
      const mappedStatus = mapEventStatus(event.status);
      if (search) {
        const q = search.toLowerCase();
        if (!event.full_name?.toLowerCase().includes(q) && !event.student_code?.toLowerCase().includes(q)) return;
      }
      if (status && mappedStatus !== status) return;
      if (accessType && event.access_type !== accessType) return;
      if (cameraId && event.camera_id !== cameraId) return;

      const newLog: AccessLogPublic = {
        id: `sse-${Date.now()}`,
        patron_id: event.patron_id || null,
        patron_name: event.full_name || null,
        student_code: event.student_code || null,
        access_type: event.access_type || "entry",
        verify_method: "face",
        confidence: event.score || null,
        camera_id: event.camera_id,
        access_time: new Date().toISOString(),
        status: mappedStatus,
      };
      setLogs((prev) => [newLog, ...prev.filter((log) => !log.id.startsWith("sse-")).slice(0, limit - 1)]);
      setTotal((prev) => prev + 1);
    });
    liveCleanup.current = cleanup;
    return cleanup;
  }, [live, skip, search, status, accessType, cameraId, limit]);

  // Handle Preset Date Selection
  const handleDatePreset = (preset: "all" | "today" | "7d" | "30d") => {
    setDatePreset(preset);
    setSkip(0);
    const today = dayjs().format("YYYY-MM-DD");
    if (preset === "all") {
      setDateFrom("");
      setDateTo("");
    } else if (preset === "today") {
      setDateFrom(today);
      setDateTo(today);
    } else if (preset === "7d") {
      setDateFrom(dayjs().subtract(7, "day").format("YYYY-MM-DD"));
      setDateTo(today);
    } else if (preset === "30d") {
      setDateFrom(dayjs().subtract(30, "day").format("YYYY-MM-DD"));
      setDateTo(today);
    }
  };

  const handleResetFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setAccessType("");
    setCameraId("");
    setStatus("");
    setDateFrom("");
    setDateTo("");
    setDatePreset("all");
    setSkip(0);
  };

  // CSV Export for librarians
  const handleExportCsv = () => {
    if (!canPrintBorrow || logs.length === 0) return;
    const headers = [
      "Thời gian",
      "Mã sinh viên",
      "Họ tên độc giả",
      "Loại (Vào/Ra)",
      "Cổng kiểm soát",
      "Phương thức",
      "Độ khớp AI (%)",
      "Trạng thái kết quả",
    ];
    const rows = logs.map((log) => [
      new Date(log.access_time).toLocaleString("vi-VN"),
      log.student_code || "",
      log.patron_name || "",
      log.access_type === "entry" ? "Vào" : "Ra",
      CAMERA_CONFIG[log.camera_id]?.label || log.camera_id || "",
      log.verify_method || "face",
      log.confidence != null ? `${Math.round(log.confidence * 100)}%` : "",
      getStatusInfo(log.status).label,
    ]);
    const csvContent =
      "\uFEFF" +
      [
        headers.join(","),
        ...rows.map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")),
      ].join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `lich_su_ra_vao_thuvien_${dayjs().format("YYYYMMDD_HHmmss")}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Frequency Stats Calculations
  const entryTotal = useMemo(() => frequency.reduce((sum, day) => sum + day.entry, 0), [frequency]);
  const exitTotal = useMemo(() => frequency.reduce((sum, day) => sum + day.exit, 0), [frequency]);
  const chartGrandTotal = entryTotal + exitTotal;

  // Table Columns Definition
  const columns: ColumnsType<AccessLogPublic> = [
    {
      title: "Thời gian",
      dataIndex: "access_time",
      key: "access_time",
      width: 170,
      sorter: (a, b) => new Date(a.access_time).getTime() - new Date(b.access_time).getTime(),
      render: (val: string) => {
        const d = new Date(val);
        const timeStr = d.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
        const dateStr = d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
        return (
          <LibIuhBox>
            <LibIuhTypography variant="body2" sx={historyStyles.timestamp}>
              {timeStr}
            </LibIuhTypography>
            <LibIuhStack direction="row" spacing={0.75} sx={historyStyles.timestampDetails}>
              <LibIuhTypography variant="caption" color="text.secondary">
                {dateStr}
              </LibIuhTypography>
              <LibIuhTypography variant="caption" sx={historyStyles.timestampLink}>
                · {formatRelativeTime(val)}
              </LibIuhTypography>
            </LibIuhStack>
          </LibIuhBox>
        );
      },
    },
    {
      title: "Độc giả & MSSV",
      dataIndex: "patron_name",
      key: "patron_name",
      width: 200,
      render: (val: string, record) => {
        const initial = (val || "Đ")[0].toUpperCase();
        return (
          <LibIuhStack direction="row" spacing={1.25} sx={historyStyles.centered}>
            <LibIuhAvatar
              sx={historyStyles.patronAvatar(record.access_type === "entry")}
            >
              {initial}
            </LibIuhAvatar>
            <LibIuhBox sx={historyStyles.minWidth}>
              <LibIuhTypography
                noWrap
                component={Link}
                href={record.patron_id ? `/patrons/${record.patron_id}` : `/patrons?search=${record.student_code || ""}`}
                sx={historyStyles.patronLink}
              >
                {val || "Độc giả vãng lai"}
              </LibIuhTypography>
              <LibIuhTypography
                variant="caption"
                sx={historyStyles.patronIdentifier}
              >
                MSSV: {record.student_code || "---"}
              </LibIuhTypography>
            </LibIuhBox>
          </LibIuhStack>
        );
      },
    },
    {
      title: "Chiều",
      dataIndex: "access_type",
      key: "access_type",
      width: 110,
      render: (val: string) => {
        const isEntry = val === "entry";
        return (
          <LibIuhChip
            size="small"
            icon={isEntry ? <LoginOutlinedIcon sx={historyStyles.directionIcon} /> : <LogoutOutlinedIcon sx={historyStyles.directionIcon} />}
            label={isEntry ? "VÀO" : "RA"}
            sx={historyStyles.directionChip(isEntry)}
          />
        );
      },
    },
    {
      title: "Cổng kiểm soát",
      dataIndex: "camera_id",
      key: "camera_id",
      width: 160,
      render: (val: string) => {
        const cfg = CAMERA_CONFIG[val] || {
          label: val || "Cổng vào",
          icon: DoorFrontOutlinedIcon,
          color: "text.secondary",
        };
        const GateIcon = cfg.icon;
        return (
          <LibIuhStack direction="row" spacing={0.75} sx={historyStyles.centered}>
            <LibIuhBox
              sx={historyStyles.gateBadge(cfg.color)}
            >
              <GateIcon sx={historyStyles.gateIcon} />
            </LibIuhBox>
            <LibIuhTypography variant="body2" sx={historyStyles.gateName}>
              {cfg.label}
            </LibIuhTypography>
          </LibIuhStack>
        );
      },
    },
    {
      title: "Phương thức & Độ tin cậy",
      dataIndex: "confidence",
      key: "confidence",
      width: 170,
      sorter: (a, b) => (a.confidence ?? 0) - (b.confidence ?? 0),
      render: (val: number | null, record) => {
        const pct = val != null ? Math.round(val * 100) : null;
        return (
          <LibIuhBox>
            <LibIuhStack direction="row" spacing={0.75} sx={historyStyles.confidenceHeading}>
              <FaceOutlinedIcon sx={historyStyles.confidenceIcon} />
              <LibIuhTypography variant="caption" sx={historyStyles.confidenceLabel}>
                {record.verify_method === "face" ? "Nhận diện khuôn mặt" : record.verify_method || "Thẻ RFID"}
              </LibIuhTypography>
            </LibIuhStack>
            {pct != null ? (
              <LibIuhStack direction="row" spacing={1} sx={historyStyles.centered}>
                <LibIuhLinearProgress
                  variant="determinate"
                  value={pct}
                  color={pct >= 85 ? "success" : pct >= 70 ? "warning" : "error"}
                  sx={historyStyles.confidenceProgress}
                />
                <LibIuhTypography variant="caption" sx={historyStyles.confidenceValue}>
                  {pct}%
                </LibIuhTypography>
              </LibIuhStack>
            ) : (
              <LibIuhTypography variant="caption" color="text.disabled">---</LibIuhTypography>
            )}
          </LibIuhBox>
        );
      },
    },
    {
      title: "Kết quả",
      dataIndex: "status",
      key: "status",
      width: 140,
      render: (val: string) => {
        const info = getStatusInfo(val);
        const Icon = info.icon;
        return (
          <LibIuhChip
            size="small"
            icon={<Icon sx={historyStyles.resultIcon(info.text)} />}
            label={info.label}
            sx={historyStyles.resultChip(info)}
          />
        );
      },
    },
  ];

  return (
    <LibIuhStack spacing={3}>
      {/* Page Header */}
      <LibIuhPageHeader
        title="Lịch sử ra vào cổng"
        subtitle="Theo dõi chi tiết lượt quét thẻ, nhận diện khuôn mặt sinh trắc học và thời gian di chuyển qua các cổng"
        icon={HistoryOutlinedIcon}
        onRefresh={load}
        actions={
          <LibIuhStack direction="row" spacing={1.25} sx={historyStyles.centered}>
            <LibIuhTooltip title={!canPrintBorrow ? getPermissionDeniedReason("borrows", "print") : ""}>
              <span>
                <LibIuhButton
                  variant="outlined"
                  size="small"
                  startIcon={<FileDownloadOutlinedIcon sx={historyStyles.exportIcon} />}
                  onClick={handleExportCsv}
                  disabled={!canPrintBorrow || logs.length === 0}
                  sx={historyStyles.exportButton}
                >
                  Xuất CSV
                </LibIuhButton>
              </span>
            </LibIuhTooltip>

            {/* SSE Live Real-time Status Switch */}
            <LibIuhChip
              onClick={() => setLive(!live)}
              icon={
                <RadioButtonCheckedIcon
                  sx={historyStyles.liveIcon(live)}
                />
              }
              label={live ? "SSE LIVE" : "POLLING"}
              size="small"
              clickable
              sx={historyStyles.liveChip(live)}
            />
          </LibIuhStack>
        }
      />
<LibIuhPageBody>

      {/* 4 Thẻ KPI Tóm Tắt (MuiStatCard) */}
      <LibIuhBox sx={historyStyles.metricsGrid}>
        <LibIuhStatCard
          label="Tổng lượt truy cập"
          value={total}
          icon={HistoryOutlinedIcon}
          gradient={`linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_COLORS.textSecondary} 100%)`}
          pct={100}
          delta="Bao gồm vào & ra"
          index={0}
        />
        <LibIuhStatCard
          label="Tổng lượt vào cổng"
          value={entryTotal}
          icon={LoginOutlinedIcon}
          gradient={`linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#059669"]} 0%, ${LIB_IUH_LEGACY_COLORS["#047857"]} 100%)`}
          delta={chartGrandTotal > 0 ? `${Math.round((entryTotal / chartGrandTotal) * 100)}% tổng lượt` : "Cổng vào"}
          deltaColor="success"
          index={1}
        />
        <LibIuhStatCard
          label="Tổng lượt ra cổng"
          value={exitTotal}
          icon={LogoutOutlinedIcon}
          gradient={`linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#2563EB"]} 0%, ${LIB_IUH_LEGACY_COLORS["#1D4ED8"]} 100%)`}
          delta={chartGrandTotal > 0 ? `${Math.round((exitTotal / chartGrandTotal) * 100)}% tổng lượt` : "Cổng ra"}
          deltaColor="default"
          index={2}
        />
        <LibIuhStatCard
          label="Tần suất trung bình"
          value={frequency.length > 0 ? Math.round(chartGrandTotal / frequency.length) : 0}
          icon={TrendingUpOutlinedIcon}
          gradient={`linear-gradient(135deg, ${LIB_IUH_COLORS.warning} 0%, ${LIB_IUH_COLORS.warning} 100%)`}
          delta="Lượt / ngày"
          deltaColor="warning"
          index={3}
        />
      </LibIuhBox>

      {/* Thanh Bộ Lọc & Tìm Kiếm Chuyên Nghiệp */}
      <LibIuhPaper
        variant="outlined"
        sx={historyStyles.filterPanel}
      >
        <LibIuhStack spacing={2}>
          <LibIuhFilterTabs
            value={status}
            onChange={(value) => { setStatus(value); setSkip(0); }}
            label="Lọc kết quả quét"
            options={[
              { value: "", label: "Tất cả kết quả" },
              { value: "success", label: "Thành công" },
              { value: "failed", label: "Không khớp" },
              { value: "expired", label: "Hết hạn thẻ" },
              { value: "spoof", label: "Phát hiện giả mạo" },
            ]}
          />
          {/* Hàng 1: Ô tìm kiếm + Dropdowns lọc */}
          <LibIuhGrid container spacing={1.5} sx={historyStyles.centered}>
            <LibIuhGrid size={{ xs: 12, md: 5.5 }}>
              <LibIuhTextField
                placeholder="Tìm theo MSSV hoặc họ tên độc giả..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                fullWidth
                size="small"
                slotProps={{
                  input: {
                    startAdornment: (
                      <LibIuhInputAdornment position="start">
                        <SearchOutlinedIcon fontSize="small" sx={historyStyles.searchIcon} />
                      </LibIuhInputAdornment>
                    ),
                    endAdornment: search ? (
                      <LibIuhInputAdornment position="end">
                        <LibIuhIconButton size="small" onClick={() => setSearch("")} edge="end">
                          <ClearOutlinedIcon fontSize="small" />
                        </LibIuhIconButton>
                      </LibIuhInputAdornment>
                    ) : null,
                  },
                }}
                sx={historyStyles.searchInput}
              />
            </LibIuhGrid>

            <LibIuhGrid size={{ xs: 6, sm: 3, md: 2 }}>
              <LibIuhTextField
                select
                label="Chiều di chuyển"
                value={accessType}
                onChange={(e) => { setAccessType(e.target.value); setSkip(0); }}
                fullWidth
                size="small"
                sx={historyStyles.filterInput}
              >
                <LibIuhMenuItem value="">Tất cả chiều</LibIuhMenuItem>
                <LibIuhMenuItem value="entry">Vào cổng</LibIuhMenuItem>
                <LibIuhMenuItem value="exit">Ra cổng</LibIuhMenuItem>
              </LibIuhTextField>
            </LibIuhGrid>

            <LibIuhGrid size={{ xs: 6, sm: 3, md: 2 }}>
              <LibIuhTextField
                select
                label="Cổng kiểm soát"
                value={cameraId}
                onChange={(e) => { setCameraId(e.target.value); setSkip(0); }}
                fullWidth
                size="small"
                sx={historyStyles.filterInput}
              >
                <LibIuhMenuItem value="">Tất cả cổng</LibIuhMenuItem>
                <LibIuhMenuItem value="entry_gate">Cổng vào chính</LibIuhMenuItem>
                <LibIuhMenuItem value="exit_gate">Cổng ra thư viện</LibIuhMenuItem>
                <LibIuhMenuItem value="kiosk">Kiosk tự phục vụ</LibIuhMenuItem>
                <LibIuhMenuItem value="web_login">Đăng nhập web</LibIuhMenuItem>
              </LibIuhTextField>
            </LibIuhGrid>

            <LibIuhGrid size={{ xs: 6, sm: 3, md: 2.5 }}>
              <LibIuhStack direction="row" spacing={1}>
                <LibIuhButton
                  variant="contained"
                  onClick={load}
                  disabled={loading}
                  startIcon={<FilterAltOutlinedIcon />}
                  fullWidth
                  sx={historyStyles.refreshButton}
                >
                  Lọc
                </LibIuhButton>
                <LibIuhTooltip title="Đặt lại bộ lọc về mặc định">
                  <LibIuhIconButton
                    onClick={handleResetFilters}
                    sx={historyStyles.resetButton}
                  >
                    <RestartAltOutlinedIcon fontSize="small" />
                  </LibIuhIconButton>
                </LibIuhTooltip>
              </LibIuhStack>
            </LibIuhGrid>
          </LibIuhGrid>

          <LibIuhDivider sx={historyStyles.filterDivider} />

          {/* Hàng 2: Lọc khoảng thời gian (Presets Pills + DateRangePicker) */}
          <LibIuhStack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            sx={historyStyles.presetsBar}
          >
            <LibIuhStack direction="row" spacing={1} sx={historyStyles.presets}>
              <LibIuhTypography variant="caption" sx={historyStyles.presetLabel}>
                Khoảng thời gian:
              </LibIuhTypography>
              {[
                { id: "all", label: "Tất cả" },
                { id: "today", label: "Hôm nay" },
                { id: "7d", label: "7 ngày qua" },
                { id: "30d", label: "30 ngày qua" },
              ].map((p) => {
                const isSelected = datePreset === p.id;
                return (
                  <LibIuhChip
                    key={p.id}
                    label={p.label}
                    size="small"
                    clickable
                    onClick={() => handleDatePreset(p.id as any)}
                    sx={historyStyles.presetChip(isSelected)}
                  />
                );
              })}
            </LibIuhStack>

            <LibIuhBox sx={historyStyles.dateRangeContainer}>
              <LibIuhDateRangePicker
                size="small"
                value={[
                  dateFrom ? dayjs(dateFrom) : null,
                  dateTo ? dayjs(dateTo) : null,
                ]}
                onChange={(dates) => {
                  setDatePreset("all");
                  setDateFrom(dates?.[0]?.format("YYYY-MM-DD") || "");
                  setDateTo(dates?.[1]?.format("YYYY-MM-DD") || "");
                  setSkip(0);
                }}
                placeholder={["Từ ngày", "Đến ngày"]}
                format="DD/MM/YYYY"
              />
            </LibIuhBox>
          </LibIuhStack>
        </LibIuhStack>
      </LibIuhPaper>

      {/* Biểu Đồ Tần Suất Ra/Vào Theo Ngày */}
      <LibIuhPaper
        variant="outlined"
        sx={historyStyles.chartPanel}
      >
        <LibIuhStack
          direction={{ xs: "column", sm: "row" }}
          spacing={1}
          sx={historyStyles.chartHeading}
        >
          <LibIuhStack direction="row" spacing={1.25} sx={historyStyles.centered}>
            <LibIuhBox
              sx={historyStyles.chartBadge}
            >
              <BarChartOutlinedIcon sx={historyStyles.chartIcon} />
            </LibIuhBox>
            <LibIuhBox>
              <LibIuhTypography variant="subtitle1" sx={historyStyles.bold}>
                Tần suất lượt vào / ra theo ngày
              </LibIuhTypography>
              <LibIuhTypography variant="caption" color="text.secondary">
                So sánh lưu lượng độc giả giữa cổng vào và cổng ra
              </LibIuhTypography>
            </LibIuhBox>
          </LibIuhStack>

          <LibIuhStack direction="row" spacing={1.5} sx={historyStyles.centered}>
            <LibIuhStack direction="row" spacing={0.75} sx={historyStyles.centered}>
              <LibIuhBox sx={historyStyles.entryLegend} />
              <LibIuhTypography variant="caption" sx={historyStyles.bold}>
                Vào: {entryTotal.toLocaleString("vi-VN")}
              </LibIuhTypography>
            </LibIuhStack>
            <LibIuhStack direction="row" spacing={0.75} sx={historyStyles.centered}>
              <LibIuhBox sx={historyStyles.exitLegend} />
              <LibIuhTypography variant="caption" sx={historyStyles.bold}>
                Ra: {exitTotal.toLocaleString("vi-VN")}
              </LibIuhTypography>
            </LibIuhStack>
          </LibIuhStack>
        </LibIuhStack>

        <LibIuhLoadingOverlay loading={freqLoading} message="Đang tải dữ liệu biểu đồ...">
          {frequency.length === 0 ? (
            <LibIuhBox sx={historyStyles.emptyChart}>
              <LibIuhEmptyState title="Chưa có dữ liệu tần suất trong khoảng thời gian đã chọn" />
            </LibIuhBox>
          ) : (
            <LibIuhBox sx={historyStyles.chartContainer}>
              <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={260}>
                <BarChart data={frequency} margin={{ top: 10, right: 15, left: -15, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
                  <XAxis
                    dataKey="date"
                    fontSize={12}
                    tick={{ fill: theme.palette.text.secondary }}
                    tickFormatter={(val: string) => {
                      const d = new Date(`${val}T00:00:00`);
                      return `${d.getDate()}/${d.getMonth() + 1}`;
                    }}
                  />
                  <YAxis allowDecimals={false} fontSize={12} tick={{ fill: theme.palette.text.secondary }} />
                  <RechartsTooltip
                    cursor={{ fill: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.03)" }}
                    contentStyle={{
                      background: theme.palette.background.paper,
                      border: `1px solid ${theme.palette.divider}`,
                      borderRadius: 10,
                      boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
                      color: theme.palette.text.primary,
                      fontSize: "0.85rem",
                    }}
                    labelFormatter={(val) => {
                      const d = new Date(`${val}T00:00:00`);
                      return d.toLocaleDateString("vi-VN", {
                        weekday: "long",
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                      });
                    }}
                  />
                  <Legend />
                  <Bar dataKey="entry" fill={LIB_IUH_LEGACY_COLORS["#10B981"]} name="Lượt vào" radius={[5, 5, 0, 0]} maxBarSize={36} />
                  <Bar dataKey="exit" fill={LIB_IUH_LEGACY_COLORS["#2563EB"]} name="Lượt ra" radius={[5, 5, 0, 0]} maxBarSize={36} />
                </BarChart>
              </ResponsiveContainer>
            </LibIuhBox>
          )}
        </LibIuhLoadingOverlay>
      </LibIuhPaper>

      {/* Bảng Nhật Ký Truy Cập Chi Tiết */}
      <LibIuhPaper
        variant="outlined"
        sx={historyStyles.tablePanel}
      >
        <LibIuhStack
          direction="row"
          spacing={1.5}
          sx={historyStyles.tableHeading}
        >
          <LibIuhBox>
            <LibIuhStack direction="row" spacing={1} sx={historyStyles.centered}>
              <LibIuhTypography variant="h6" sx={historyStyles.bold}>
                Nhật ký truy cập chi tiết
              </LibIuhTypography>
              <LibIuhChip
                size="small"
                label={`${total.toLocaleString("vi-VN")} bản ghi`}
                sx={historyStyles.recordCount}
              />
            </LibIuhStack>
            <LibIuhTypography variant="caption" color="text.secondary">
              Danh sách các sự kiện quét cổng, nhận diện sinh trắc học và đối chiếu Geofence
            </LibIuhTypography>
          </LibIuhBox>
        </LibIuhStack>

        {error ? (
          <LibIuhAlert
            severity="error"
            sx={historyStyles.errorAlert}
            action={
              <LibIuhButton color="inherit" size="small" onClick={() => load()}>
                Thử lại
              </LibIuhButton>
            }
          >
            {error}
          </LibIuhAlert>
        ) : null}

        <LibIuhBox sx={historyStyles.tableContainer}>
          <LibIuhTableView<AccessLogPublic>
            rowKey={(record) => record.id}
            columns={columns}
            dataSource={logs}
            loading={loading && logs.length === 0}
            pagination={{
              current: currentPage,
              pageSize: limit,
              total,
              showSizeChanger: true,
              pageSizeOptions: ["20", "50", "100"],
              showTotal: (totalCount, range) => `${range[0]}–${range[1]} trên tổng số ${totalCount.toLocaleString("vi-VN")} bản ghi`,
              onChange: (page: number, pageSize: number) => {
                setLimit(pageSize);
                setSkip((page - 1) * pageSize);
              },
            }}
            scroll={{ x: 960 }}
            size="middle"
            locale={{
              emptyText: (
                <LibIuhBox sx={historyStyles.emptyTable}>
                  <LibIuhEmptyState title="Không tìm thấy bản ghi lịch sử nào phù hợp với bộ lọc hiện tại" />
                </LibIuhBox>
              ),
            }}
          />
        </LibIuhBox>
      </LibIuhPaper>
    </LibIuhPageBody>
</LibIuhStack>
  );
}
