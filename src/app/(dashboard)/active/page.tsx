"use client";
import LibIuhPageBody from "@/shared/LibIuhPageBody";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhChip, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogTitle, LibIuhDivider, LibIuhGrid, LibIuhIconButton, LibIuhInputAdornment, LibIuhLinearProgress, LibIuhMenuItem, LibIuhPaper, LibIuhStack, LibIuhTextField, LibIuhToggleButton, LibIuhToggleButtonGroup, LibIuhTooltip, LibIuhTypography, LibIuhCenteredStack, LibIuhSemiboldText, LibIuhBoldText, LibIuhFlexibleBox, LibIuhMonospaceText, LibIuhBlockText } from "@/shared/primitives";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { alpha, useTheme } from "@mui/material";
import { useToast } from "@/lib/toast-context";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import DoorFrontOutlinedIcon from "@mui/icons-material/DoorFrontOutlined";
import ExitToAppOutlinedIcon from "@mui/icons-material/ExitToAppOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import LogoutIcon from "@mui/icons-material/LogoutOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import TerminalOutlinedIcon from "@mui/icons-material/TerminalOutlined";
import UserCheckIcon from "@mui/icons-material/HowToRegOutlined";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import PeopleIcon from "@mui/icons-material/PeopleOutlined";
import RefreshIcon from "@mui/icons-material/RefreshOutlined";
import OpenInNewIcon from "@mui/icons-material/OpenInNewOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import MeetingRoomOutlinedIcon from "@mui/icons-material/MeetingRoomOutlined";
import FilterListIcon from "@mui/icons-material/FilterList";
import api, { getErrorMessage } from "@/lib/api-client";
import { usePermission, getPermissionDeniedReason } from "@/lib/permission-context";
import { fadeInUp } from "@/lib/animations";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhStatCard from "@/shared/LibIuhStatCard";
import LibIuhLoadingOverlay from "@/shared/LibIuhLoadingOverlay";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import LibIuhAvatarUser from "@/shared/LibIuhAvatarUser";
import LibIuhDataTable, { type DataTableColumn } from "@/shared/LibIuhDataTable";
import LibIuhViewToggle from "@/shared/LibIuhViewToggle";
import LibIuhSearchField from "@/shared/LibIuhSearchField";
import type { ActivePatron, CameraEvent } from "@/lib/types";

const typographyBody2FontWeightColorSx = {
  fontWeight: 700,
  color: "text.primary",
  textDecoration: "none",
  "&:hover": { color: LIB_IUH_COLORS.primary, textDecoration: "underline" },
} as const;
const iconButtonColorSx = { color: "text.secondary", "&:hover": { color: LIB_IUH_COLORS.primary } } as const;
const iconButtonBorderBorderColorSx = {
  border: "1px solid",
  borderColor: "divider",
  "&:hover": { borderColor: LIB_IUH_COLORS.primary, color: LIB_IUH_COLORS.primary },
} as const;
const buttonContainedBgcolorColorSx = {
  bgcolor: LIB_IUH_COLORS.white,
  color: LIB_IUH_LEGACY_COLORS["#B45309"],
  fontWeight: 700,
  textTransform: "none",
  "&:hover": { bgcolor: LIB_IUH_COLORS.grey },
} as const;
const typographyFontWeightFontSizeSx = {
  fontWeight: 700,
  fontSize: "0.95rem",
  color: "text.primary",
  textDecoration: "none",
  display: "block",
  "&:hover": { color: LIB_IUH_COLORS.primary, textDecoration: "underline" },
} as const;
const iconButtonColorBorderSx = {
  color: "text.secondary",
  border: "1px solid",
  borderColor: "divider",
  "&:hover": { color: LIB_IUH_COLORS.primary, borderColor: LIB_IUH_COLORS.primary },
} as const;

const typographyCaptionFontFamilyDisplaySx = { fontFamily: "monospace", display: "block" } as const;
const gateIconFontSizeSx = { fontSize: 16 } as const;
const typographyBody2FontSizeSx = { fontSize: "0.82rem" } as const;
const chipOutlinedHeightFontSizeSx = { height: 22, fontSize: "0.7rem", fontWeight: 700 } as const;
const stackJustifyContentSx = { justifyContent: "flex-end" } as const;
const buttonOutlinedTextTransformFontWeightSx = {
  textTransform: "none",
  fontWeight: 700,
  fontSize: "0.72rem",
  borderRadius: 1.5,
} as const;
const logoutIconFontSizeSx = { fontSize: 15 } as const;
const stackAlignItemsJustifyContentSx = { alignItems: { xs: "flex-start", sm: "center" }, justifyContent: "space-between" } as const;
const chipHeightFontSizeSx = { height: 20, fontSize: "0.68rem", fontWeight: 700 } as const;
const typographyCaptionFontWeightColorSx = { fontWeight: 600, color: "text.secondary" } as const;
const alertFilledBorderRadiusAlignItemsSx = {
  borderRadius: 1,
  alignItems: "center",
  boxShadow: "0 4px 12px rgba(245, 158, 11, 0.25)",
  "& .MuiAlert-message": { flex: 1 },
} as const;
const typographyCaptionOpacityDisplaySx = { opacity: 0.9, display: "block" } as const;
const paperOutlinedPBorderRadiusSx = {
  p: 2,
  borderRadius: 1,
  bgcolor: "background.paper",
  display: "flex",
  flexDirection: "column",
  gap: 1.75,
  boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
} as const;
const stackAlignItemsJustifyContentSx2 = { alignItems: { xs: "stretch", md: "center" }, justifyContent: "space-between" } as const;
const boxFlexWidthSx = { flex: 1, width: "100%", minWidth: 0 } as const;
const stackAlignItemsFlexWrapSx = { alignItems: "center", flexWrap: "wrap", justifyContent: "flex-end" } as const;
const textFieldMinWidthSx = {
  minWidth: 160,
  "& .MuiOutlinedInput-root": { borderRadius: 2, fontSize: "0.85rem" },
} as const;
const dividerMySx = { my: 0.25 } as const;
const stackAlignItemsFlexWrapSx2 = { alignItems: "center", flexWrap: "wrap", gap: 0.75 } as const;
const typographyCaptionFontWeightColorSx2 = { fontWeight: 700, color: "text.secondary", mr: 0.5 } as const;
const buttonTextTransformFontSizeSx = { textTransform: "none", fontSize: "0.75rem", color: "text.secondary" } as const;
const boxLayoutSx = { width: 64, height: 64, borderRadius: 1, display: "flex", alignItems: "center", justifyContent: "center", bgcolor: "rgba(0,0,0,0.04)", color: "text.disabled", mb: 1 } as const;
const menuBookOutlinedIconFontSizeSx = { fontSize: 32 } as const;
const searchOutlinedIconFontSizeColorSx = { fontSize: 36, color: "text.disabled" } as const;
const buttonOutlinedTextTransformBorderRadiusSx = { textTransform: "none", borderRadius: 2 } as const;
const stackAlignItemsJustifyContentSx3 = { alignItems: "flex-start", justifyContent: "space-between" } as const;
const stackAlignItemsMinWidthSx = { alignItems: "center", minWidth: 0, flex: 1 } as const;
const typographyCaptionFontFamilyFontSizeSx = { fontFamily: "monospace", fontSize: "0.78rem" } as const;
const dividerMyBorderColorSx = { my: 0.5, borderColor: "divider" } as const;
const stackAlignItemsJustifyContentSx4 = { alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", rowGap: 0.5 } as const;
const accessTimeOutlinedIconFontSizeColorSx = { fontSize: 15, color: "text.secondary" } as const;
const stackAlignItemsJustifyContentSx5 = { alignItems: "center", justifyContent: "space-between", pt: 0.5 } as const;
const chipOutlinedHeightFontSizeSx2 = { height: 22, fontSize: "0.68rem", fontWeight: 700 } as const;
const buttonOutlinedTextTransformFontWeightSx2 = {
  textTransform: "none",
  fontWeight: 700,
  fontSize: "0.72rem",
  borderRadius: 1.5,
  py: 0.4,
  px: 1,
} as const;
const logoutIconFontSizeSx2 = { fontSize: 14 } as const;
const dialogTitleMPSx = { m: 0, p: 2.5, fontWeight: 700 } as const;
const dialogContentPSx = { p: 2.5 } as const;
const stackAlignItemsTextAlignSx = { alignItems: "center", textAlign: "center" } as const;
const paperOutlinedPWidthSx = { p: 1.5, width: "100%", borderRadius: 2, bgcolor: "action.hover" } as const;
const typographyCaptionDisplayMtSx = { display: "block", mt: 0.5 } as const;
const dialogActionsPxPySx = { px: 2.5, py: 2 } as const;
const buttonOutlinedBorderRadiusTextTransformSx = { borderRadius: 2, textTransform: "none" } as const;
const buttonContainedBorderRadiusFontWeightSx = { borderRadius: 2, fontWeight: 700, textTransform: "none" } as const;

const ACTIVE_CAMERA_IDS = new Set(["entry_gate", "exit_gate", "kiosk"]);

const CAMERA_CONFIG: Record<string, { label: string; icon: any; color: string }> = {
  entry_gate: { label: "Cổng vào chính", icon: DoorFrontOutlinedIcon, color: LIB_IUH_LEGACY_COLORS["#10B981"] },
  exit_gate: { label: "Cổng ra", icon: ExitToAppOutlinedIcon, color: LIB_IUH_LEGACY_COLORS["#EF4444"] },
  kiosk: { label: "Kiosk tự phục vụ", icon: TerminalOutlinedIcon, color: LIB_IUH_LEGACY_COLORS["#3B82F6"] },
};

function formatTime(value: string) {
  return new Date(value).toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function formatRelativeDuration(value: string): { text: string; minutes: number; level: 0 | 1 | 2 | 3 | 4 } {
  const diffMs = Date.now() - new Date(value).getTime();
  const minutes = Math.max(0, Math.floor(diffMs / 60000));
  if (minutes < 1) return { text: "Vừa vào", minutes, level: 0 };
  if (minutes < 60) return { text: `${minutes} phút`, minutes, level: 1 };
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  const timeText = rest ? `${hours}h ${rest}m` : `${hours} giờ`;
  if (hours < 4) return { text: timeText, minutes, level: 2 };
  if (hours < 8) return { text: timeText, minutes, level: 3 };
  return { text: `${timeText} (Quá 8h)`, minutes, level: 4 };
}

const DURATION_CONFIG = {
  0: { color: LIB_IUH_LEGACY_COLORS["#10B981"], bg: "rgba(16, 185, 129, 0.12)", label: "Vừa vào" },
  1: { color: LIB_IUH_LEGACY_COLORS["#10B981"], bg: "rgba(16, 185, 129, 0.12)", label: "< 1 giờ" },
  2: { color: LIB_IUH_LEGACY_COLORS["#3B82F6"], bg: "rgba(59, 130, 246, 0.12)", label: "1 - 4 giờ" },
  3: { color: LIB_IUH_LEGACY_COLORS["#F59E0B"], bg: "rgba(245, 158, 11, 0.12)", label: "4 - 8 giờ" },
  4: { color: LIB_IUH_LEGACY_COLORS["#EF4444"], bg: "rgba(239, 68, 68, 0.15)", label: "> 8 giờ (Cảnh báo)" },
};

type DurationFilter = "all" | "under_1h" | "1_to_4h" | "4_to_8h" | "over_8h";
type SortOption = "newest" | "oldest" | "name_asc";

export default function ActivePage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const { can } = usePermission();
  const canUpdate = can("borrows", "update") || can("patrons", "update");
  const { toast } = useToast();

  const [patrons, setPatrons] = useState<ActivePatron[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [exitPatron, setExitPatron] = useState<ActivePatron | null>(null);
  const [exiting, setExiting] = useState(false);
  const [sseConnected, setSseConnected] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Bộ lọc nâng cao
  const [durationFilter, setDurationFilter] = useState<DurationFilter>("all");
  const [cameraFilter, setCameraFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  // Bảng Table Pagination
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const hasLoadedRef = useRef(false);
  const fallbackRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      const data = await api.getActivePatrons();
      const rawList = data.items || [];
      const allowed = rawList
        .filter((p) => !p.camera_id || ACTIVE_CAMERA_IDS.has(p.camera_id) || true)
        .sort((a, b) => new Date(b.entered_at).getTime() - new Date(a.entered_at).getTime());
      setPatrons(allowed);
      setLastUpdate(new Date());
      hasLoadedRef.current = true;
    } catch (err) {
      setError("Không thể tải danh sách độc giả đang có mặt.");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSSEEvent = useCallback((event: CameraEvent) => {
    if (!event.access_type || !event.patron_id) return;
    if (event.camera_id && !ACTIVE_CAMERA_IDS.has(event.camera_id)) return;

    if (event.access_type === "entry" && event.status === "granted") {
      setPatrons((prev) => {
        if (prev.some((p) => p.id === event.patron_id)) return prev;
        const newPatron: ActivePatron = {
          id: event.patron_id!,
          full_name: event.full_name || event.student_code || "Độc giả mới",
          student_code: event.student_code || "",
          entered_at: new Date().toISOString(),
          camera_id: event.camera_id || "entry_gate",
          image_url: null,
          confidence: event.score ?? null,
        };
        toast.info(`Độc giả ${newPatron.full_name} (${newPatron.student_code}) vừa vào thư viện`);
        return [newPatron, ...prev];
      });
      setLastUpdate(new Date());
    } else if (event.access_type === "exit" && event.status === "granted") {
      setPatrons((prev) => {
        const found = prev.find((p) => p.id === event.patron_id);
        if (found) {
          toast.info(`Độc giả ${found.full_name} đã rời thư viện`);
        }
        return prev.filter((p) => p.id !== event.patron_id);
      });
      setLastUpdate(new Date());
    }
  }, [toast]);

  const startFallbackPolling = useCallback(() => {
    if (fallbackRef.current) clearInterval(fallbackRef.current);
    fallbackRef.current = setInterval(() => {
      if (!hasLoadedRef.current) return;
      load();
    }, 45000);
  }, [load]);

  const stopFallbackPolling = useCallback(() => {
    if (fallbackRef.current) {
      clearInterval(fallbackRef.current);
      fallbackRef.current = null;
    }
  }, []);

  useEffect(() => {
    load();

    const cleanup = api.connectAccessSSE(handleSSEEvent, (connected) => {
      setSseConnected(connected);
      if (connected) {
        stopFallbackPolling();
      } else {
        startFallbackPolling();
      }
    });

    startFallbackPolling();

    return () => {
      cleanup();
      stopFallbackPolling();
    };
  }, [handleSSEEvent, load, startFallbackPolling, stopFallbackPolling]);

  // Thống kê nhanh
  const LIBRARY_CAPACITY = 200;
  const activeCount = patrons.length;
  const occupancyPct = Math.min(100, Math.round((activeCount / LIBRARY_CAPACITY) * 100));
  const remainingSeats = Math.max(0, LIBRARY_CAPACITY - activeCount);

  const stalePatrons = useMemo(() => {
    const now = Date.now();
    return patrons.filter((p) => {
      const hours = (now - new Date(p.entered_at).getTime()) / (1000 * 60 * 60);
      return hours >= 8;
    });
  }, [patrons]);

  const avgDurationMinutes = useMemo(() => {
    if (patrons.length === 0) return 0;
    const now = Date.now();
    const totalMinutes = patrons.reduce((acc, p) => {
      const diffMs = now - new Date(p.entered_at).getTime();
      return acc + Math.max(0, Math.floor(diffMs / 60000));
    }, 0);
    return Math.round(totalMinutes / patrons.length);
  }, [patrons]);

  const avgDurationText = useMemo(() => {
    if (avgDurationMinutes < 1) return "< 1 phút";
    if (avgDurationMinutes < 60) return `${avgDurationMinutes} phút`;
    const h = Math.floor(avgDurationMinutes / 60);
    const m = avgDurationMinutes % 60;
    return m > 0 ? `${h}h ${m}m` : `${h} giờ`;
  }, [avgDurationMinutes]);

  // Danh sách đã lọc và sắp xếp
  const filteredAndSortedPatrons = useMemo(() => {
    const q = search.trim().toLowerCase();
    const now = Date.now();

    const result = patrons.filter((p) => {
      // 1. Tìm kiếm
      if (q) {
        const matchesName = (p.full_name || "").toLowerCase().includes(q);
        const matchesCode = (p.student_code || "").toLowerCase().includes(q);
        if (!matchesName && !matchesCode) return false;
      }

      // 2. Lọc thời gian lưu lại
      if (durationFilter !== "all") {
        const minutes = Math.max(0, Math.floor((now - new Date(p.entered_at).getTime()) / 60000));
        if (durationFilter === "under_1h" && minutes >= 60) return false;
        if (durationFilter === "1_to_4h" && (minutes < 60 || minutes >= 240)) return false;
        if (durationFilter === "4_to_8h" && (minutes < 240 || minutes >= 480)) return false;
        if (durationFilter === "over_8h" && minutes < 480) return false;
      }

      // 3. Lọc cổng
      if (cameraFilter !== "all") {
        if (p.camera_id !== cameraFilter) return false;
      }

      return true;
    });

    // Sắp xếp
    result.sort((a, b) => {
      if (sortBy === "newest") {
        return new Date(b.entered_at).getTime() - new Date(a.entered_at).getTime();
      }
      if (sortBy === "oldest") {
        return new Date(a.entered_at).getTime() - new Date(b.entered_at).getTime();
      }
      if (sortBy === "name_asc") {
        return (a.full_name || "").localeCompare(b.full_name || "", "vi");
      }
      return 0;
    });

    return result;
  }, [patrons, search, durationFilter, cameraFilter, sortBy]);

  // Xử lý buộc check-out
  const handleForceExit = async () => {
    if (!exitPatron) return;
    setExiting(true);
    try {
      await api.forceExitPatron(exitPatron.id);
      toast.success(`Đã đánh dấu ${exitPatron.full_name || exitPatron.student_code} đã rời khỏi thư viện.`);
      setExitPatron(null);
      await load();
    } catch (err) {
      toast.error(getErrorMessage(err) || "Không thể thực hiện đánh dấu ra");
    } finally {
      setExiting(false);
    }
  };

  // Cột cho Table View
  const tableColumns: DataTableColumn<ActivePatron>[] = useMemo(() => [
    {
      key: "full_name",
      label: "Độc giả",
      sortable: true,
      render: (_, row) => (
        <LibIuhCenteredStack direction="row" spacing={1.5}>
          <LibIuhAvatarUser user={row} role="patron" size={38} />
          <LibIuhBox>
            <LibIuhTypography
              component={Link}
              href={`/patrons/${row.id}`}
              variant="body2"
              sx={typographyBody2FontWeightColorSx}
            >
              {row.full_name || "Chưa có tên"}
            </LibIuhTypography>
            <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontFamilyDisplaySx}>
              {row.student_code}
            </LibIuhTypography>
          </LibIuhBox>
        </LibIuhCenteredStack>
      ),
    },
    {
      key: "entered_at",
      label: "Giờ vào",
      sortable: true,
      render: (_, row) => (
        <LibIuhBox>
          <LibIuhSemiboldText variant="body2">
            {formatTime(row.entered_at)}
          </LibIuhSemiboldText>
          <LibIuhTypography variant="caption" color="text.secondary">
            {new Date(row.entered_at).toLocaleDateString("vi-VN")}
          </LibIuhTypography>
        </LibIuhBox>
      ),
    },
    {
      key: "duration",
      label: "Thời gian có mặt",
      render: (_, row) => {
        const dur = formatRelativeDuration(row.entered_at);
        const cfg = DURATION_CONFIG[dur.level];
        return (
          <LibIuhChip
            size="small"
            label={dur.text}
            sx={{
              height: 24,
              fontWeight: 700,
              fontSize: "0.72rem",
              bgcolor: cfg.bg,
              color: cfg.color,
              border: "1px solid",
              borderColor: alpha(cfg.color, 0.3),
            }}
          />
        );
      },
    },
    {
      key: "camera_id",
      label: "Cổng kiểm soát",
      render: (_, row) => {
        const cfg = CAMERA_CONFIG[row.camera_id] || {
          label: row.camera_id || "Cổng vào",
          icon: DoorFrontOutlinedIcon,
          color: "text.secondary",
        };
        const GateIcon = cfg.icon;
        return (
          <LibIuhCenteredStack direction="row" spacing={1}>
            <LibIuhBox
              sx={{
                width: 26,
                height: 26,
                borderRadius: 1,
                bgcolor: alpha(cfg.color, 0.1),
                color: cfg.color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <GateIcon sx={gateIconFontSizeSx} />
            </LibIuhBox>
            <LibIuhTypography variant="body2" sx={typographyBody2FontSizeSx}>
              {cfg.label}
            </LibIuhTypography>
          </LibIuhCenteredStack>
        );
      },
    },
    {
      key: "confidence",
      label: "Khớp AI",
      render: (_, row) => {
        const percent = row.confidence == null ? null : Math.round(row.confidence * 100);
        if (percent == null) return <LibIuhTypography variant="caption" color="text.secondary">—</LibIuhTypography>;
        const color = percent >= 85 ? "success" : percent >= 70 ? "warning" : "error";
        return (
          <LibIuhChip
            size="small"
            color={color}
            variant="outlined"
            label={`${percent}%`}
            sx={chipOutlinedHeightFontSizeSx}
          />
        );
      },
    },
    {
      key: "actions",
      label: "Thao tác",
      align: "right",
      render: (_, row) => (
        <LibIuhStack direction="row" spacing={0.5} sx={stackJustifyContentSx} onClick={(e) => e.stopPropagation()}>
          <LibIuhTooltip title="Xem hồ sơ độc giả">
            <LibIuhIconButton
              component={Link}
              href={`/patrons/${row.id}`}
              size="small"
              sx={iconButtonColorSx}
            >
              <OpenInNewIcon fontSize="small" />
            </LibIuhIconButton>
          </LibIuhTooltip>
          <LibIuhTooltip title={!canUpdate ? getPermissionDeniedReason("borrows", "update") : "Đánh dấu độc giả đã ra khỏi thư viện"}>
            <span>
              <LibIuhButton
                size="small"
                variant="outlined"
                color="warning"
                startIcon={<LogoutIcon sx={logoutIconFontSizeSx} />}
                disabled={!canUpdate}
                onClick={() => {
                  if (!canUpdate) return;
                  setExitPatron(row);
                }}
                sx={buttonOutlinedTextTransformFontWeightSx}
              >
                Đánh dấu ra
              </LibIuhButton>
            </span>
          </LibIuhTooltip>
        </LibIuhStack>
      ),
    },
  ], [canUpdate]);

  return (
    <LibIuhStack spacing={3}>
      <LibIuhPageHeader
        title="Độc giả đang có mặt"
        subtitle="Giám sát lưu lượng phòng đọc thời gian thực qua hệ thống Camera AI & Cổng kiểm soát"
        icon={PeopleIcon}
        statBadges={`${patrons.length} độc giả đang ở trong thư viện · Cập nhật: ${lastUpdate.toLocaleTimeString("vi-VN")}`}
        onRefresh={load}
        actions={
          <LibIuhCenteredStack direction="row" spacing={1.5}>
            <LibIuhBox
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                px: 1.5,
                py: 0.6,
                borderRadius: 2,
                border: "1px solid",
                borderColor: sseConnected ? "rgba(16, 185, 129, 0.3)" : "rgba(245, 158, 11, 0.3)",
                bgcolor: sseConnected ? "rgba(16, 185, 129, 0.08)" : "rgba(245, 158, 11, 0.08)",
              }}
            >
              <LibIuhBox
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  bgcolor: sseConnected ? LIB_IUH_LEGACY_COLORS["#10B981"] : LIB_IUH_LEGACY_COLORS["#F59E0B"],
                  boxShadow: sseConnected ? "0 0 0 3px rgba(16, 185, 129, 0.25)" : "none",
                  animation: sseConnected ? "pulse 2s ease-in-out infinite" : undefined,
                }}
              />
              <LibIuhTypography
                variant="caption"
                sx={{
                  fontWeight: 700,
                  fontSize: "0.75rem",
                  color: sseConnected ? LIB_IUH_LEGACY_COLORS["#059669"] : LIB_IUH_LEGACY_COLORS["#D97706"],
                  letterSpacing: 0.5,
                }}
              >
                {sseConnected ? "LIVE REAL-TIME" : "POLLING AUTO"}
              </LibIuhTypography>
            </LibIuhBox>

            <LibIuhTooltip title="Tải lại ngay">
              <LibIuhIconButton
                size="small"
                onClick={load}
                disabled={loading}
                sx={iconButtonBorderBorderColorSx}
              >
                <RefreshIcon fontSize="small" />
              </LibIuhIconButton>
            </LibIuhTooltip>
          </LibIuhCenteredStack>
        }
      />
<LibIuhPageBody>

      {/* Dãy KPI chỉ số nhanh */}
      <LibIuhGrid container spacing={2}>
        <LibIuhGrid size={{ xs: 12, sm: 6, lg: 3 }}>
          <LibIuhStatCard
            label="Đang trong phòng đọc"
            value={activeCount}
            icon={UserCheckIcon}
            gradient={`linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_COLORS.textSecondary} 100%)`}
            pct={occupancyPct}
            delta={`${occupancyPct}% sức chứa (${activeCount}/${LIBRARY_CAPACITY} chỗ)`}
            deltaColor={occupancyPct >= 90 ? "error" : occupancyPct >= 75 ? "warning" : "success"}
            index={0}
          />
        </LibIuhGrid>

        <LibIuhGrid size={{ xs: 12, sm: 6, lg: 3 }}>
          <LibIuhStatCard
            label="Lưu lại quá 8 giờ"
            value={stalePatrons.length}
            icon={WarningAmberOutlinedIcon}
            gradient={stalePatrons.length > 0 ? `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_COLORS.primaryDark} 100%)` : `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#475569"]} 0%, ${LIB_IUH_LEGACY_COLORS["#334155"]} 100%)`}
            pct={activeCount > 0 ? Math.round((stalePatrons.length / activeCount) * 100) : 0}
            delta={stalePatrons.length > 0 ? "⚠ Có thể quên check-out, cần xử lý" : "✓ 0 độc giả quá thời gian"}
            deltaColor={stalePatrons.length > 0 ? "error" : "success"}
            index={1}
          />
        </LibIuhGrid>

        <LibIuhGrid size={{ xs: 12, sm: 6, lg: 3 }}>
          <LibIuhStatCard
            label="Thời gian lưu lại TB"
            value={avgDurationText}
            icon={AccessTimeOutlinedIcon}
            gradient={`linear-gradient(135deg, ${LIB_IUH_COLORS.warning} 0%, ${LIB_IUH_COLORS.warning} 100%)`}
            delta={activeCount > 0 ? `Tính trên ${activeCount} độc giả hiện diện` : "Chưa có lượt vào"}
            deltaColor="default"
            index={2}
          />
        </LibIuhGrid>

        <LibIuhGrid size={{ xs: 12, sm: 6, lg: 3 }}>
          <LibIuhStatCard
            label="Chỗ ngồi còn trống"
            value={remainingSeats}
            icon={MeetingRoomOutlinedIcon}
            gradient={`linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#059669"]} 0%, ${LIB_IUH_LEGACY_COLORS["#047857"]} 100%)`}
            pct={Math.round((remainingSeats / LIBRARY_CAPACITY) * 100)}
            delta={`Sức chứa tối đa: ${LIBRARY_CAPACITY} chỗ`}
            deltaColor={remainingSeats <= 20 ? "error" : "success"}
            index={3}
          />
        </LibIuhGrid>
      </LibIuhGrid>

      {/* Thanh sức chứa phòng đọc trực quan */}
      <LibIuhPaper
        variant="outlined"
        sx={{
          p: 2,
          borderRadius: 1,
          bgcolor: isDark ? alpha(theme.palette.background.paper, 0.8) : "background.paper",
        }}
      >
        <LibIuhStack spacing={1.25}>
          <LibIuhStack direction={{ xs: "column", sm: "row" }} sx={stackAlignItemsJustifyContentSx}>
            <LibIuhCenteredStack direction="row" spacing={1}>
              <LibIuhBoldText variant="subtitle2">
                Mức độ lấp đầy phòng đọc:
              </LibIuhBoldText>
              <LibIuhChip
                size="small"
                label={
                  occupancyPct >= 90
                    ? "Gần đầy chỗ (Quá tải)"
                    : occupancyPct >= 70
                    ? "Đông đúc"
                    : "Thông thoáng"
                }
                color={occupancyPct >= 90 ? "error" : occupancyPct >= 70 ? "warning" : "success"}
                sx={chipHeightFontSizeSx}
              />
            </LibIuhCenteredStack>

            <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx}>
              Đã dùng: <strong>{activeCount}</strong> / {LIBRARY_CAPACITY} chỗ ({occupancyPct}%) · Còn trống <strong>{remainingSeats}</strong> chỗ
            </LibIuhTypography>
          </LibIuhStack>

          <LibIuhLinearProgress
            variant="determinate"
            value={occupancyPct}
            sx={{
              height: 8,
              borderRadius: 1,
              bgcolor: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)",
              "& .MuiLinearProgress-bar": {
                borderRadius: 1,
                bgcolor:
                  occupancyPct >= 90
                    ? LIB_IUH_LEGACY_COLORS["#EF4444"]
                    : occupancyPct >= 70
                    ? LIB_IUH_LEGACY_COLORS["#F59E0B"]
                    : LIB_IUH_LEGACY_COLORS["#10B981"],
              },
            }}
          />
        </LibIuhStack>
      </LibIuhPaper>

      {/* Cảnh báo khi có độc giả ở lại quá 8 tiếng */}
      {stalePatrons.length > 0 && (
        <LibIuhAlert
          severity="warning"
          variant="filled"
          icon={<WarningAmberOutlinedIcon />}
          sx={alertFilledBorderRadiusAlignItemsSx}
          action={
            <LibIuhButton
              size="small"
              variant="contained"
              onClick={() => setDurationFilter("over_8h")}
              sx={buttonContainedBgcolorColorSx}
            >
              Lọc {stalePatrons.length} độc giả này
            </LibIuhButton>
          }
        >
          <LibIuhBoldText variant="subtitle2">
            Phát hiện {stalePatrons.length} độc giả có mặt trong thư viện quá 8 giờ liên tục
          </LibIuhBoldText>
          <LibIuhTypography variant="caption" sx={typographyCaptionOpacityDisplaySx}>
            Hệ thống nhận diện cổng ra có thể bị gián đoạn hoặc độc giả quên quẹt thẻ lúc về. Vui lòng đối chiếu và dùng nút &ldquo;Đánh dấu ra&rdquo; để cập nhật sức chứa thực tế.
          </LibIuhTypography>
        </LibIuhAlert>
      )}

      {/* Thanh công cụ Tìm kiếm & Bộ lọc nâng cao */}
      <LibIuhPaper
        variant="outlined"
        sx={paperOutlinedPBorderRadiusSx}
      >
        <LibIuhStack
          direction={{ xs: "column", md: "row" }}
          spacing={1.5}
          sx={stackAlignItemsJustifyContentSx2}
        >
          {/* Ô tìm kiếm */}
          <LibIuhBox sx={boxFlexWidthSx}>
            <LibIuhSearchField
              value={search}
              onChange={setSearch}
              placeholder="Tìm theo tên độc giả, MSSV..."
            />
          </LibIuhBox>

          <LibIuhStack direction="row" spacing={1} sx={stackAlignItemsFlexWrapSx}>
            {/* Lọc theo Cổng */}
            <LibIuhTextField
              select
              size="small"
              value={cameraFilter}
              onChange={(e) => setCameraFilter(e.target.value)}
              sx={textFieldMinWidthSx}
            >
              <LibIuhMenuItem value="all">Tất cả cổng</LibIuhMenuItem>
              <LibIuhMenuItem value="entry_gate">Cổng vào chính</LibIuhMenuItem>
              <LibIuhMenuItem value="exit_gate">Cổng ra</LibIuhMenuItem>
              <LibIuhMenuItem value="kiosk">Kiosk tự phục vụ</LibIuhMenuItem>
            </LibIuhTextField>

            {/* Sắp xếp */}
            <LibIuhTextField
              select
              size="small"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              sx={textFieldMinWidthSx}
            >
              <LibIuhMenuItem value="newest">Vào gần nhất</LibIuhMenuItem>
              <LibIuhMenuItem value="oldest">Ở lâu nhất</LibIuhMenuItem>
              <LibIuhMenuItem value="name_asc">Tên (A → Z)</LibIuhMenuItem>
            </LibIuhTextField>

            {/* Chuyển đổi hiển thị Lưới / Bảng */}
            <LibIuhViewToggle value={viewMode} onChange={setViewMode} />
          </LibIuhStack>
        </LibIuhStack>

        <LibIuhDivider sx={dividerMySx} />

        {/* Bộ lọc Pills theo Thời gian lưu lại */}
        <LibIuhStack direction="row" spacing={1} sx={stackAlignItemsFlexWrapSx2}>
          <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx2}>
            Thời gian:
          </LibIuhTypography>

          {[
            { key: "all", label: "Tất cả", count: patrons.length },
            { key: "under_1h", label: "< 1 giờ", count: patrons.filter((p) => (Date.now() - new Date(p.entered_at).getTime()) < 3600000).length },
            { key: "1_to_4h", label: "1 - 4 giờ", count: patrons.filter((p) => { const m = (Date.now() - new Date(p.entered_at).getTime()) / 60000; return m >= 60 && m < 240; }).length },
            { key: "4_to_8h", label: "4 - 8 giờ", count: patrons.filter((p) => { const m = (Date.now() - new Date(p.entered_at).getTime()) / 60000; return m >= 240 && m < 480; }).length },
            { key: "over_8h", label: "> 8 giờ ⚠", count: stalePatrons.length, highlight: stalePatrons.length > 0 },
          ].map((pill) => {
            const isSelected = durationFilter === pill.key;
            return (
              <LibIuhChip
                key={pill.key}
                clickable
                onClick={() => setDurationFilter(pill.key as DurationFilter)}
                label={`${pill.label} (${pill.count})`}
                color={isSelected ? "primary" : pill.highlight ? "error" : "default"}
                variant={isSelected ? "filled" : "outlined"}
                sx={{
                  fontWeight: 700,
                  fontSize: "0.75rem",
                  height: 28,
                  borderRadius: "20px",
                  ...(isSelected && {
                    bgcolor: LIB_IUH_COLORS.primary,
                    "&:hover": { bgcolor: LIB_IUH_COLORS.primaryDark },
                  }),
                }}
              />
            );
          })}

          {(search || durationFilter !== "all" || cameraFilter !== "all" || sortBy !== "newest") && (
            <LibIuhButton
              size="small"
              onClick={() => {
                setSearch("");
                setDurationFilter("all");
                setCameraFilter("all");
                setSortBy("newest");
              }}
              sx={buttonTextTransformFontSizeSx}
            >
              Đặt lại
            </LibIuhButton>
          )}
        </LibIuhStack>
      </LibIuhPaper>

      {/* Danh sách hiển thị theo ViewMode */}
      <LibIuhLoadingOverlay loading={loading && patrons.length === 0} message="Đang tải danh sách độc giả...">
        {patrons.length === 0 && !loading ? (
          <LibIuhEmptyState
            icon={<LibIuhBox sx={boxLayoutSx}><MenuBookOutlinedIcon sx={menuBookOutlinedIconFontSizeSx} /></LibIuhBox>}
            title="Thư viện đang yên tĩnh"
            description="Hiện chưa có độc giả nào trong phòng đọc. Danh sách sẽ tự động cập nhật ngay khi có lượt vào từ cổng kiểm soát."
          />
        ) : filteredAndSortedPatrons.length === 0 ? (
          <LibIuhEmptyState
            icon={<SearchOutlinedIcon sx={searchOutlinedIconFontSizeColorSx} />}
            title="Không tìm thấy độc giả phù hợp"
            description="Hãy thử đổi từ khóa tìm kiếm hoặc làm mới bộ lọc thời gian/cổng kiểm soát."
            action={
              <LibIuhButton
                size="small"
                variant="outlined"
                onClick={() => {
                  setSearch("");
                  setDurationFilter("all");
                  setCameraFilter("all");
                }}
                sx={buttonOutlinedTextTransformBorderRadiusSx}
              >
                Xóa bộ lọc
              </LibIuhButton>
            }
          />
        ) : viewMode === "list" ? (
          /* VIEW 1: DẠNG BẢNG CHI TIẾT (Table View) */
          <LibIuhDataTable<ActivePatron>
            columns={tableColumns}
            rowActions={row => [
              { key: "view", label: "Xem chi tiết", onClick: () => window.location.assign("/patrons/" + row.id) },
              { key: "exit", label: "Đánh dấu ra", disabled: !canUpdate, onClick: () => setExitPatron(row) },
            ]}
            rows={filteredAndSortedPatrons}
            getRowId={(row) => row.id}
            page={page}
            rowsPerPage={rowsPerPage}
            totalCount={filteredAndSortedPatrons.length}
            onPageChange={setPage}
            onRowsPerPageChange={(ps) => {
              setRowsPerPage(ps);
              setPage(0);
            }}
          />
        ) : (
          /* VIEW 2: DẠNG LƯỚI THẺ TRỰC QUAN (Grid Cards View) */
          <LibIuhGrid container spacing={2}>
            {filteredAndSortedPatrons.map((patron, idx) => {
              const dur = formatRelativeDuration(patron.entered_at);
              const cfg = DURATION_CONFIG[dur.level];
              const percent = patron.confidence == null ? null : Math.round(patron.confidence * 100);
              const gateConfig = CAMERA_CONFIG[patron.camera_id] || {
                label: patron.camera_id || "Cổng kiểm soát",
                icon: DoorFrontOutlinedIcon,
                color: "text.secondary",
              };
              const GateIcon = gateConfig.icon;

              return (
                <LibIuhGrid key={patron.id} size={{ xs: 12, sm: 6, lg: 4 }}>
                  <LibIuhPaper
                    variant="outlined"
                    sx={{
                      borderRadius: 1,
                      position: "relative",
                      overflow: "hidden",
                      p: 2,
                      bgcolor: "background.paper",
                      transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                      borderLeft: `4px solid ${cfg.color}`,
                      animation: `${fadeInUp} 0.35s ease-out`,
                      animationDelay: `${Math.min(idx * 0.04, 0.4)}s`,
                      animationFillMode: "both",
                      "&:hover": {
                        transform: "translateY(-3px)",
                        boxShadow: isDark
                          ? "0 8px 24px rgba(0,0,0,0.4)"
                          : "0 8px 24px rgba(0,0,0,0.08)",
                        borderColor: cfg.color,
                      },
                    }}
                  >
                    <LibIuhStack spacing={1.5}>
                      {/* Hàng 1: Avatar + Tên + Badge Thời gian */}
                      <LibIuhStack direction="row" spacing={1.5} sx={stackAlignItemsJustifyContentSx3}>
                        <LibIuhStack direction="row" spacing={1.25} sx={stackAlignItemsMinWidthSx}>
                          <LibIuhAvatarUser user={patron} role="patron" size={42} />
                          <LibIuhFlexibleBox>
                            <LibIuhTypography
                              component={Link}
                              href={`/patrons/${patron.id}`}
                              noWrap
                              sx={typographyFontWeightFontSizeSx}
                            >
                              {patron.full_name || "Chưa có tên"}
                            </LibIuhTypography>
                            <LibIuhTypography
                              variant="caption"
                              color="text.secondary"
                              sx={typographyCaptionFontFamilyFontSizeSx}
                            >
                              {patron.student_code}
                            </LibIuhTypography>
                          </LibIuhFlexibleBox>
                        </LibIuhStack>

                        {/* Chip thời lượng có mặt */}
                        <LibIuhChip
                          size="small"
                          label={dur.text}
                          sx={{
                            height: 24,
                            fontWeight: 700,
                            fontSize: "0.7rem",
                            bgcolor: cfg.bg,
                            color: cfg.color,
                            border: "1px solid",
                            borderColor: alpha(cfg.color, 0.3),
                            flexShrink: 0,
                          }}
                        />
                      </LibIuhStack>

                      <LibIuhDivider sx={dividerMyBorderColorSx} />

                      {/* Hàng 2: Thông tin giờ vào & Cổng kiểm soát */}
                      <LibIuhStack direction="row" spacing={1} sx={stackAlignItemsJustifyContentSx4}>
                        <LibIuhCenteredStack direction="row" spacing={0.75}>
                          <AccessTimeOutlinedIcon sx={accessTimeOutlinedIconFontSizeColorSx} />
                          <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx}>
                            Vào lúc: <strong>{formatTime(patron.entered_at)}</strong>
                          </LibIuhTypography>
                        </LibIuhCenteredStack>

                        <LibIuhCenteredStack direction="row" spacing={0.5}>
                          <GateIcon sx={{ fontSize: 15, color: gateConfig.color }} />
                          <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx}>
                            {gateConfig.label}
                          </LibIuhTypography>
                        </LibIuhCenteredStack>
                      </LibIuhStack>

                      {/* Hàng 3: Độ khớp AI & Nút thao tác */}
                      <LibIuhStack direction="row" spacing={1} sx={stackAlignItemsJustifyContentSx5}>
                        {percent != null ? (
                          <LibIuhChip
                            size="small"
                            variant="outlined"
                            label={`${percent}% Khớp AI`}
                            color={percent >= 85 ? "success" : percent >= 70 ? "warning" : "error"}
                            sx={chipOutlinedHeightFontSizeSx2}
                          />
                        ) : (
                          <LibIuhBox />
                        )}

                        <LibIuhCenteredStack direction="row" spacing={0.5}>
                          <LibIuhTooltip title="Xem hồ sơ">
                            <LibIuhIconButton
                              component={Link}
                              href={`/patrons/${patron.id}`}
                              size="small"
                              sx={iconButtonColorBorderSx}
                            >
                              <OpenInNewIcon sx={logoutIconFontSizeSx} />
                            </LibIuhIconButton>
                          </LibIuhTooltip>

                          <LibIuhTooltip title={!canUpdate ? getPermissionDeniedReason("borrows", "update") : "Đánh dấu độc giả đã rời thư viện"}>
                            <span>
                              <LibIuhButton
                                size="small"
                                variant="outlined"
                                color="warning"
                                startIcon={<LogoutIcon sx={logoutIconFontSizeSx2} />}
                                disabled={!canUpdate}
                                onClick={() => {
                                  if (!canUpdate) return;
                                  setExitPatron(patron);
                                }}
                                sx={buttonOutlinedTextTransformFontWeightSx2}
                              >
                                Đánh dấu ra
                              </LibIuhButton>
                            </span>
                          </LibIuhTooltip>
                        </LibIuhCenteredStack>
                      </LibIuhStack>
                    </LibIuhStack>
                  </LibIuhPaper>
                </LibIuhGrid>
              );
            })}
          </LibIuhGrid>
        )}
      </LibIuhLoadingOverlay>

      {/* Hộp thoại xác nhận đánh dấu đã ra */}
      <LibIuhDialog
        open={!!exitPatron}
        onClose={() => (exiting ? undefined : setExitPatron(null))}
        maxWidth="xs"
        fullWidth
        slotProps={{ paper: { sx: { borderRadius: 3 } } }}
      >
        <LibIuhDialogTitle sx={dialogTitleMPSx}>
          Xác nhận đánh dấu độc giả đã ra?
        </LibIuhDialogTitle>
        <LibIuhDialogContent dividers sx={dialogContentPSx}>
          <LibIuhStack spacing={2} sx={stackAlignItemsTextAlignSx}>
            {exitPatron && <LibIuhAvatarUser user={exitPatron} role="patron" size={56} />}
            <LibIuhBox>
              <LibIuhBoldText variant="subtitle1">
                {exitPatron?.full_name || "Độc giả"}
              </LibIuhBoldText>
              <LibIuhMonospaceText variant="body2" color="text.secondary">
                MSSV: {exitPatron?.student_code}
              </LibIuhMonospaceText>
            </LibIuhBox>

            <LibIuhPaper variant="outlined" sx={paperOutlinedPWidthSx}>
              <LibIuhBlockText variant="caption" color="text.secondary">
                Giờ vào: <strong>{exitPatron ? formatTime(exitPatron.entered_at) : "—"}</strong>
              </LibIuhBlockText>
              <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionDisplayMtSx}>
                Thời gian có mặt: <strong>{exitPatron ? formatRelativeDuration(exitPatron.entered_at).text : "—"}</strong>
              </LibIuhTypography>
            </LibIuhPaper>

            <LibIuhTypography variant="caption" color="text.secondary">
              Thao tác này dùng khi cổng kiểm soát không nhận diện được lượt ra của độc giả. Dữ liệu phòng đọc sẽ được cập nhật ngay lập tức.
            </LibIuhTypography>
          </LibIuhStack>
        </LibIuhDialogContent>
        <LibIuhDialogActions sx={dialogActionsPxPySx}>
          <LibIuhButton onClick={() => setExitPatron(null)} disabled={exiting} variant="outlined" sx={buttonOutlinedBorderRadiusTextTransformSx}>
            Hủy
          </LibIuhButton>
          <LibIuhButton
            variant="contained"
            color="warning"
            onClick={handleForceExit}
            disabled={exiting}
            startIcon={<LogoutIcon />}
            sx={buttonContainedBorderRadiusFontWeightSx}
          >
            {exiting ? "Đang xử lý..." : "Xác nhận đã ra"}
          </LibIuhButton>
        </LibIuhDialogActions>
      </LibIuhDialog>
    </LibIuhPageBody>
</LibIuhStack>
  );
}
