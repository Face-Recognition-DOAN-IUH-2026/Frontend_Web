"use client";
import LibIuhPageBody from "@/shared/LibIuhPageBody";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAvatar, LibIuhBadge, LibIuhBox, LibIuhButton, LibIuhChip, LibIuhDivider, LibIuhIconButton, LibIuhInputAdornment, LibIuhList, LibIuhPagination, LibIuhPaper, LibIuhSkeleton, LibIuhStack, LibIuhTab, LibIuhTabs, LibIuhTextField, LibIuhTooltip, LibIuhTypography, LibIuhCenteredStack, LibIuhStartAlignedStack, LibIuhFlexibleBox } from "@/shared/primitives";
import React, { useEffect, useState, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import { alpha, useTheme } from "@mui/material";
import { LibIuhCollapse as Collapse, LibIuhFade as Fade, LibIuhListItemAvatar as ListItemAvatar, LibIuhListSubheader as ListSubheader } from "@/shared/primitives";

// Icons
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import DoneAllOutlinedIcon from "@mui/icons-material/DoneAllOutlined";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import OpenInNewOutlinedIcon from "@mui/icons-material/OpenInNewOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import AssignmentReturnedOutlinedIcon from "@mui/icons-material/AssignmentReturnedOutlined";
import AutoStoriesOutlinedIcon from "@mui/icons-material/AutoStoriesOutlined";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import LocalFireDepartmentOutlinedIcon from "@mui/icons-material/LocalFireDepartmentOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import PersonOffOutlinedIcon from "@mui/icons-material/PersonOffOutlined";
import SwapHorizOutlinedIcon from "@mui/icons-material/SwapHorizOutlined";
import RefreshOutlinedIcon from "@mui/icons-material/RefreshOutlined";
import ExpandMoreOutlinedIcon from "@mui/icons-material/ExpandMoreOutlined";
import ExpandLessOutlinedIcon from "@mui/icons-material/ExpandLessOutlined";
import EventNoteOutlinedIcon from "@mui/icons-material/EventNoteOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import TodayOutlinedIcon from "@mui/icons-material/TodayOutlined";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import DateRangeOutlinedIcon from "@mui/icons-material/DateRangeOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import ClearOutlinedIcon from "@mui/icons-material/ClearOutlined";
import MarkEmailReadOutlinedIcon from "@mui/icons-material/MarkEmailReadOutlined";
import MarkEmailUnreadOutlinedIcon from "@mui/icons-material/MarkEmailUnreadOutlined";
import ArrowForwardOutlinedIcon from "@mui/icons-material/ArrowForwardOutlined";
import HowToRegOutlinedIcon from "@mui/icons-material/HowToRegOutlined";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";

import api from "@/lib/api-client";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/lib/toast-context";
import type { Notification } from "@/lib/types";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import { staggerSx } from "@/lib/useStaggeredAnimation";
import { styled } from "@mui/material/styles";

const doneAllOutlinedIconFontSizeColorSx = { fontSize: 48, color: LIB_IUH_LEGACY_COLORS["#10B981"] } as const;

const todayOutlinedIconFontSizeSx = { fontSize: 16 } as const;
const stackMaxWidthMxSx = { maxWidth: 960, mx: "auto", p: { xs: 1.5, sm: 3 } } as const;
const skeletonRoundedBorderRadiusSx = { borderRadius: 3 } as const;
const skeletonRoundedBorderRadiusSx2 = { borderRadius: 2 } as const;
const skeletonRoundedBorderRadiusSx3 = { borderRadius: 2.5 } as const;
const stackMaxWidthMxSx2 = { maxWidth: 980, mx: "auto", pb: 6, px: { xs: 1, sm: 2 } } as const;
const iconButtonBorderBorderColorSx = {
  border: "1px solid",
  borderColor: "divider",
  borderRadius: 2,
  p: 0.9,
  bgcolor: "background.paper",
  transition: "all 0.2s ease",
  "&:hover": {
    bgcolor: "action.hover",
    transform: "rotate(45deg)",
  },
} as const;
const boxLayoutSx = {
  display: "grid",
  gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(4, 1fr)" },
  gap: 1.5,
} as const;
const typographyCaptionFontWeightDisplaySx = { fontWeight: 600, display: "block" } as const;
const typographyH6FontWeightLineHeightSx = { fontWeight: 700, lineHeight: 1.1 } as const;
const tabsScrollableMinHeightSx = {
  minHeight: 40,
  "& .MuiTabs-indicator": {
    height: 3,
    borderRadius: "3px 3px 0 0",
  },
  "& .MuiTab-root": {
    minHeight: 40,
    textTransform: "none",
    fontWeight: 700,
    fontSize: "0.82rem",
    px: 1.75,
    py: 0.5,
    borderRadius: 1.5,
    transition: "all 0.15s ease",
  },
} as const;
const chipHeightFontSizeSx = {
  height: 18,
  fontSize: "0.68rem",
  fontWeight: 700,
} as const;
const boxWidthSx = { width: { xs: "100%", md: 280 } } as const;
const searchOutlinedIconColorSx = { color: "text.secondary" } as const;
const boxPSx = { p: { xs: 1.5, sm: 2.5 } } as const;
const paperOutlinedLayoutSx = {
  p: 2,
  display: "flex",
  alignItems: "flex-start",
  gap: 2,
  borderRadius: 1,
  borderColor: "divider",
} as const;
const boxFlexSx = { flex: 1 } as const;
const stackMbAlignItemsSx = { mb: 1, alignItems: "center" } as const;
const skeletonRoundedBorderRadiusSx4 = { borderRadius: 1 } as const;
const skeletonRoundedBorderRadiusSx5 = { borderRadius: 1.5 } as const;
const boxPySx = { py: 6 } as const;
const searchOutlinedIconFontSizeSx = { fontSize: 44 } as const;
const buttonOutlinedMtTextTransformSx = { mt: 1, textTransform: "none", fontWeight: 700, borderRadius: 2 } as const;
const LibIuhButtonOutlinedMtTextTransform = styled(LibIuhButton)(({ theme }) => theme.unstable_sx(buttonOutlinedMtTextTransformSx)) as typeof LibIuhButton;
const menuBookOutlinedIconFontSizeSx = { fontSize: 48 } as const;
const listWidthSx = { width: "100%" } as const;
const boxMbSx = { mb: 3 } as const;
const boxLayoutSx2 = {
  display: "flex",
  alignItems: "center",
  gap: 1.5,
  mb: 1.5,
  px: 0.5,
} as const;
const typographyCaptionFontWeightFontSizeSx = {
  fontWeight: 700,
  fontSize: "0.72rem",
  letterSpacing: 0.3,
  textTransform: "uppercase",
} as const;
const dividerFlexBorderColorSx = { flex: 1, borderColor: "divider" } as const;
const stackAlignItemsJustifyContentSx = {
  alignItems: "center",
  justifyContent: "space-between",
  mb: 0.5,
  flexWrap: "wrap",
} as const;
const stackAlignItemsFlexWrapSx = { alignItems: "center", flexWrap: "wrap", gap: 0.5 } as const;
const chipHeightFontSizeSx2 = {
  height: 18,
  fontSize: "0.62rem",
  fontWeight: 900,
  borderRadius: 1,
  px: 0.3,
} as const;
const accessTimeOutlinedIconFontSizeColorSx = { fontSize: 13, color: "text.secondary" } as const;
const chipOutlinedHeightFontSizeSx = {
  height: 22,
  fontSize: "0.7rem",
  borderRadius: 1,
  borderColor: "divider",
} as const;
const stackAlignItemsJustifyContentSx2 = {
  alignItems: "center",
  justifyContent: "space-between",
  mt: 1.25,
  pt: 0.5,
} as const;
const buttonTextPMinWidthSx = {
  p: 0,
  minWidth: 0,
  fontSize: "0.75rem",
  fontWeight: 700,
  textTransform: "none",
  color: "primary.main",
} as const;
const expandLessOutlinedIconFontSizeSx = { fontSize: "14px !important" } as const;
const arrowForwardOutlinedIconFontSizeSx = { fontSize: "13px !important" } as const;
const boxLayoutSx3 = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  pt: 3.5,
  pb: 1,
  borderTop: 1,
  borderColor: "divider",
  mt: 2,
} as const;
const paginationAppearanceSx = {
  "& .MuiPaginationItem-root": {
    fontWeight: 700,
    borderRadius: 1.5,
  },
} as const;

// ── Notification Configuration ────────────────────────────────────────────────
interface NotificationTypeMeta {
  icon: React.ReactNode;
  color: string;
  label: string;
  category: "borrow" | "schedule" | "system";
  route?: string;
  routeLabel?: string;
}

const NOTIFICATION_CONFIG: Record<string, NotificationTypeMeta> = {
  borrow: {
    icon: <MenuBookOutlinedIcon fontSize="small" />,
    color: LIB_IUH_LEGACY_COLORS["#059669"],
    label: "Mượn sách",
    category: "borrow",
    route: "/borrow",
    routeLabel: "Xem phiếu mượn",
  },
  return: {
    icon: <AssignmentReturnedOutlinedIcon fontSize="small" />,
    color: LIB_IUH_LEGACY_COLORS["#0284C7"],
    label: "Trả sách",
    category: "borrow",
    route: "/return",
    routeLabel: "Ghi nhận trả",
  },
  book_available: {
    icon: <AutoStoriesOutlinedIcon fontSize="small" />,
    color: LIB_IUH_LEGACY_COLORS["#10B981"],
    label: "Sách có sẵn",
    category: "borrow",
    route: "/books",
    routeLabel: "Xem sách",
  },
  overdue_reminder: {
    icon: <WarningAmberOutlinedIcon fontSize="small" />,
    color: LIB_IUH_LEGACY_COLORS["#DC2626"],
    label: "Quá hạn",
    category: "borrow",
    route: "/borrow",
    routeLabel: "Xử lý quá hạn",
  },
  due_soon_reminder: {
    icon: <AccessTimeOutlinedIcon fontSize="small" />,
    color: LIB_IUH_LEGACY_COLORS["#D97706"],
    label: "Sắp đến hạn",
    category: "borrow",
    route: "/borrow",
    routeLabel: "Kiểm tra hạn",
  },
  fine_notice: {
    icon: <ReceiptLongOutlinedIcon fontSize="small" />,
    color: LIB_IUH_LEGACY_COLORS["#E11D48"],
    label: "Phí phạt",
    category: "borrow",
    route: "/borrow",
    routeLabel: "Thu phí phạt",
  },
  schedule_change: {
    icon: <CalendarMonthOutlinedIcon fontSize="small" />,
    color: LIB_IUH_LEGACY_COLORS["#8B5CF6"],
    label: "Lịch trực",
    category: "schedule",
    route: "/staff-schedules",
    routeLabel: "Mở lịch trực",
  },
  shift_reminder: {
    icon: <EventNoteOutlinedIcon fontSize="small" />,
    color: LIB_IUH_LEGACY_COLORS["#2563EB"],
    label: "Nhắc ca",
    category: "schedule",
    route: "/staff-schedules",
    routeLabel: "Xem ca trực",
  },
  staff_absence: {
    icon: <PersonOffOutlinedIcon fontSize="small" />,
    color: LIB_IUH_LEGACY_COLORS["#F59E0B"],
    label: "Vắng mặt",
    category: "schedule",
    route: "/staff-schedules",
    routeLabel: "Sắp xếp lại ca",
  },
  bid_warning: {
    icon: <WarningAmberOutlinedIcon fontSize="small" />,
    color: LIB_IUH_LEGACY_COLORS["#F59E0B"],
    label: "Đăng ký ca",
    category: "schedule",
    route: "/staff-schedules",
    routeLabel: "Duyệt đăng ký",
  },
  swap_warning: {
    icon: <SwapHorizOutlinedIcon fontSize="small" />,
    color: LIB_IUH_LEGACY_COLORS["#06B6D4"],
    label: "Đổi ca trực",
    category: "schedule",
    route: "/staff-schedules",
    routeLabel: "Duyệt đổi ca",
  },
  checkin_reminder: {
    icon: <HowToRegOutlinedIcon fontSize="small" />,
    color: LIB_IUH_LEGACY_COLORS["#4F46E5"],
    label: "Điểm danh ca",
    category: "schedule",
    route: "/staff-schedules",
    routeLabel: "Điểm danh ngay",
  },
  membership_expiry: {
    icon: <BadgeOutlinedIcon fontSize="small" />,
    color: LIB_IUH_LEGACY_COLORS["#DC2626"],
    label: "Hạn thẻ độc giả",
    category: "system",
    route: "/patrons",
    routeLabel: "Gia hạn thẻ",
  },
  anomaly_alert: {
    icon: <ShieldOutlinedIcon fontSize="small" />,
    color: LIB_IUH_LEGACY_COLORS["#DC2626"],
    label: "Cảnh báo an ninh",
    category: "system",
    route: "/history",
    routeLabel: "Lịch sử ra vào",
  },
  fire_hazard: {
    icon: <LocalFireDepartmentOutlinedIcon fontSize="small" />,
    color: LIB_IUH_LEGACY_COLORS["#DC2626"],
    label: "Báo động cháy",
    category: "system",
  },
  hazard_alert: {
    icon: <LocalFireDepartmentOutlinedIcon fontSize="small" />,
    color: LIB_IUH_LEGACY_COLORS["#DC2626"],
    label: "Nguy cơ an toàn",
    category: "system",
  },
  smoke_alert: {
    icon: <ShieldOutlinedIcon fontSize="small" />,
    color: LIB_IUH_LEGACY_COLORS["#EA580C"],
    label: "Khói bất thường",
    category: "system",
  },
  smoke_hazard: {
    icon: <ShieldOutlinedIcon fontSize="small" />,
    color: LIB_IUH_LEGACY_COLORS["#EA580C"],
    label: "Phát hiện khói",
    category: "system",
  },
  daily_report: {
    icon: <BarChartOutlinedIcon fontSize="small" />,
    color: LIB_IUH_LEGACY_COLORS["#0284C7"],
    label: "Báo cáo thống kê",
    category: "system",
    route: "/stats",
    routeLabel: "Xem thống kê",
  },
};

function getConfig(type: string): NotificationTypeMeta {
  return (
    NOTIFICATION_CONFIG[type] || {
      icon: <NotificationsOutlinedIcon fontSize="small" />,
      color: LIB_IUH_LEGACY_COLORS["#0284C7"],
      label: "Hệ thống",
      category: "system",
    }
  );
}

function formatRelativeTime(isoString: string): string {
  const now = new Date();
  const date = new Date(isoString);
  const diffMs = now.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffSec < 60) return "Vừa xong";
  if (diffMin < 60) return `${diffMin} phút trước`;
  if (diffHour < 24) return `${diffHour} giờ trước`;
  if (diffDay === 1) return "Hôm qua";
  if (diffDay < 7) return `${diffDay} ngày trước`;
  return date.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatExactDate(isoString: string): string {
  try {
    const d = new Date(isoString);
    return d.toLocaleString("vi-VN", {
      weekday: "short",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  } catch {
    return isoString;
  }
}

type TabCategory = "all" | "unread" | "borrow" | "schedule" | "system";

export default function NotificationsPage() {
  const router = useRouter();
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { toast } = useToast();

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState<TabCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [unreadCount, setUnreadCount] = useState(0);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const pageSize = 20;

  useEffect(() => {
    if (!authLoading && !isAuthenticated) router.push("/login");
  }, [isAuthenticated, authLoading, router]);

  const fetchNotifications = useCallback(
    async (isManualRefresh = false) => {
      if (!isAuthenticated) return;
      try {
        if (isManualRefresh) setRefreshing(true);
        else setLoading(true);

        const isUnreadOnly = activeTab === "unread";
        const result = await api.getNotifications({
          unread_only: isUnreadOnly ? true : undefined,
          skip: (page - 1) * pageSize,
          limit: pageSize,
        });

        setNotifications(result.items);
        setTotal(result.total);
        if (typeof result.unread === "number") {
          setUnreadCount(result.unread);
        } else {
          setUnreadCount(result.items.filter((n) => !n.isRead).length);
        }
      } catch {
        // Fallback gracefully
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [isAuthenticated, activeTab, page]
  );

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const handleMarkAllRead = async () => {
    try {
      await api.markAllNotificationsAsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      setUnreadCount(0);
      toast.success("Đã đánh dấu đọc tất cả thông báo.");
    } catch {
      toast.error("Không thể đánh dấu đọc tất cả thông báo.");
    }
  };

  const handleMarkAsRead = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    try {
      await api.markNotificationAsRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
      toast.success("Đã đánh dấu thông báo là đã đọc.");
    } catch {
      toast.error("Không thể đánh dấu đọc thông báo.");
    }
  };

  const handleNotificationClick = async (notification: Notification) => {
    if (!notification.isRead) {
      try {
        await api.markNotificationAsRead(notification.id);
        setNotifications((prev) =>
          prev.map((n) =>
            n.id === notification.id ? { ...n, isRead: true } : n
          )
        );
        setUnreadCount((prev) => Math.max(0, prev - 1));
      } catch {
        // Graceful fallback
      }
    }
    const config = getConfig(notification.type);
    if (config.route) {
      router.push(config.route);
    }
  };

  const toggleExpand = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Filter list by selected Tab and Search Query
  const filteredNotifications = useMemo(() => {
    let list = notifications;

    if (activeTab === "unread") {
      list = list.filter((n) => !n.isRead);
    } else if (activeTab !== "all") {
      list = list.filter((n) => {
        const cfg = getConfig(n.type);
        return cfg.category === activeTab;
      });
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      list = list.filter((n) => {
        const titleMatch = n.title?.toLowerCase().includes(query);
        const bodyMatch = n.body?.toLowerCase().includes(query);
        const labelMatch = getConfig(n.type).label.toLowerCase().includes(query);
        const dataMatch = n.data
          ? JSON.stringify(n.data).toLowerCase().includes(query)
          : false;
        return titleMatch || bodyMatch || labelMatch || dataMatch;
      });
    }

    return list;
  }, [notifications, activeTab, searchQuery]);

  // Tab Counts for Quick Badges
  const tabCounts = useMemo(() => {
    const counts = {
      all: total,
      unread: unreadCount,
      borrow: 0,
      schedule: 0,
      system: 0,
    };
    notifications.forEach((n) => {
      const cat = getConfig(n.type).category;
      if (cat in counts) {
        counts[cat as keyof typeof counts]++;
      }
    });
    return counts;
  }, [notifications, total, unreadCount]);

  // Group notifications by relative date
  const groupedNotifications = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);

    const groups: {
      today: Notification[];
      yesterday: Notification[];
      thisWeek: Notification[];
      earlier: Notification[];
    } = {
      today: [],
      yesterday: [],
      thisWeek: [],
      earlier: [],
    };

    filteredNotifications.forEach((item) => {
      const itemDate = new Date(item.createdAt);
      if (itemDate >= today) {
        groups.today.push(item);
      } else if (itemDate >= yesterday) {
        groups.yesterday.push(item);
      } else if (itemDate >= weekAgo) {
        groups.thisWeek.push(item);
      } else {
        groups.earlier.push(item);
      }
    });

    return [
      {
        key: "today",
        title: "Hôm nay",
        icon: <TodayOutlinedIcon sx={todayOutlinedIconFontSizeSx} />,
        color: LIB_IUH_LEGACY_COLORS["#2563EB"],
        items: groups.today,
      },
      {
        key: "yesterday",
        title: "Hôm qua",
        icon: <DateRangeOutlinedIcon sx={todayOutlinedIconFontSizeSx} />,
        color: LIB_IUH_LEGACY_COLORS["#64748B"],
        items: groups.yesterday,
      },
      {
        key: "thisWeek",
        title: "Trong 7 ngày qua",
        icon: <DateRangeOutlinedIcon sx={todayOutlinedIconFontSizeSx} />,
        color: LIB_IUH_LEGACY_COLORS["#8B5CF6"],
        items: groups.thisWeek,
      },
      {
        key: "earlier",
        title: "Trước đó",
        icon: <HistoryOutlinedIcon sx={todayOutlinedIconFontSizeSx} />,
        color: LIB_IUH_LEGACY_COLORS["#94A3B8"],
        items: groups.earlier,
      },
    ].filter((g) => g.items.length > 0);
  }, [filteredNotifications]);

  const totalPages = Math.ceil(total / pageSize);

  if (authLoading) {
    return (
      <LibIuhStack spacing={2.5} sx={stackMaxWidthMxSx}>
        <LibIuhSkeleton variant="rounded" height={70} sx={skeletonRoundedBorderRadiusSx} />
        <LibIuhSkeleton variant="rounded" height={52} sx={skeletonRoundedBorderRadiusSx2} />
        <LibIuhSkeleton variant="rounded" height={110} sx={skeletonRoundedBorderRadiusSx3} />
        <LibIuhSkeleton variant="rounded" height={110} sx={skeletonRoundedBorderRadiusSx3} />
        <LibIuhSkeleton variant="rounded" height={110} sx={skeletonRoundedBorderRadiusSx3} />
      </LibIuhStack>
    );
  }

  return (
    <LibIuhStack spacing={3} sx={stackMaxWidthMxSx2}>
      {/* ── HEADER ──────────────────────────────────────────────────────── */}
      <LibIuhPageHeader
        title="Trung tâm Thông báo"
        subtitle="Quản lý và theo dõi thông tin mượn trả sách, lịch trực nhân sự và các cảnh báo hệ thống"
        icon={NotificationsOutlinedIcon}
        statBadges={unreadCount > 0 ? `${unreadCount} thông báo mới` : undefined}
        onRefresh={() => fetchNotifications(true)}
        actions={
          <LibIuhCenteredStack direction="row" spacing={1.5}>
            <LibIuhButton
              size="small"
              variant={unreadCount > 0 ? "contained" : "outlined"}
              color="primary"
              startIcon={<DoneAllOutlinedIcon />}
              onClick={handleMarkAllRead}
              disabled={unreadCount === 0 || loading}
              sx={{
                textTransform: "none",
                fontWeight: 700,
                borderRadius: 2,
                px: 2,
                py: 0.8,
                fontSize: "0.82rem",
                boxShadow: unreadCount > 0 ? "0 4px 12px rgba(37,99,235,0.25)" : "none",
                "&:hover": {
                  boxShadow: unreadCount > 0 ? "0 6px 16px rgba(37,99,235,0.35)" : "none",
                },
              }}
            >
              Đánh dấu tất cả đã đọc
            </LibIuhButton>
            <LibIuhTooltip title="Tải lại danh sách" arrow>
              <LibIuhIconButton
                size="small"
                onClick={() => fetchNotifications(true)}
                disabled={loading || refreshing}
                sx={iconButtonBorderBorderColorSx}
              >
                <RefreshOutlinedIcon
                  fontSize="small"
                  sx={{
                    animation: refreshing ? "spin 1s linear infinite" : "none",
                    "@keyframes spin": {
                      "0%": { transform: "rotate(0deg)" },
                      "100%": { transform: "rotate(360deg)" },
                    },
                  }}
                />
              </LibIuhIconButton>
            </LibIuhTooltip>
          </LibIuhCenteredStack>
        }
      />
<LibIuhPageBody>

      {/* ── OVERVIEW SUMMARY STRIP ──────────────────────────────────────── */}
      <LibIuhBox
        sx={boxLayoutSx}
      >
        {/* Total Metric */}
        <LibIuhPaper
          variant="outlined"
          onClick={() => {
            setActiveTab("all");
            setPage(1);
          }}
          sx={{
            p: 1.75,
            borderRadius: 1,
            borderColor: activeTab === "all" ? "primary.main" : "divider",
            bgcolor: activeTab === "all" ? (isDark ? alpha(LIB_IUH_LEGACY_COLORS["#2563EB"], 0.12) : LIB_IUH_LEGACY_COLORS["#EFF6FF"]) : "background.paper",
            cursor: "pointer",
            transition: "all 0.2s ease",
            "&:hover": {
              borderColor: "primary.main",
              transform: "translateY(-2px)",
              boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
            },
          }}
        >
          <LibIuhCenteredStack direction="row" spacing={1.25}>
            <LibIuhAvatar
              sx={{
                width: 38,
                height: 38,
                borderRadius: 2,
                bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#2563EB"], 0.12),
                color: LIB_IUH_LEGACY_COLORS["#2563EB"],
              }}
            >
              <NotificationsOutlinedIcon fontSize="small" />
            </LibIuhAvatar>
            <LibIuhBox>
              <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontWeightDisplaySx}>
                Tổng số
              </LibIuhTypography>
              <LibIuhTypography variant="h6" sx={typographyH6FontWeightLineHeightSx}>
                {total}
              </LibIuhTypography>
            </LibIuhBox>
          </LibIuhCenteredStack>
        </LibIuhPaper>

        {/* Unread Metric */}
        <LibIuhPaper
          variant="outlined"
          onClick={() => {
            setActiveTab("unread");
            setPage(1);
          }}
          sx={{
            p: 1.75,
            borderRadius: 1,
            borderColor: activeTab === "unread" ? LIB_IUH_LEGACY_COLORS["#DC2626"] : "divider",
            bgcolor: activeTab === "unread" ? (isDark ? alpha(LIB_IUH_LEGACY_COLORS["#DC2626"], 0.15) : LIB_IUH_LEGACY_COLORS["#FEF2F2"]) : "background.paper",
            cursor: "pointer",
            transition: "all 0.2s ease",
            "&:hover": {
              borderColor: LIB_IUH_LEGACY_COLORS["#DC2626"],
              transform: "translateY(-2px)",
              boxShadow: "0 4px 12px rgba(220,38,38,0.1)",
            },
          }}
        >
          <LibIuhCenteredStack direction="row" spacing={1.25}>
            <LibIuhAvatar
              sx={{
                width: 38,
                height: 38,
                borderRadius: 2,
                bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#DC2626"], 0.12),
                color: LIB_IUH_LEGACY_COLORS["#DC2626"],
              }}
            >
              {unreadCount > 0 ? <MarkEmailUnreadOutlinedIcon fontSize="small" /> : <MarkEmailReadOutlinedIcon fontSize="small" />}
            </LibIuhAvatar>
            <LibIuhBox>
              <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontWeightDisplaySx}>
                Chưa đọc
              </LibIuhTypography>
              <LibIuhTypography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  lineHeight: 1.1,
                  color: unreadCount > 0 ? LIB_IUH_LEGACY_COLORS["#DC2626"] : "text.primary",
                }}
              >
                {unreadCount}
              </LibIuhTypography>
            </LibIuhBox>
          </LibIuhCenteredStack>
        </LibIuhPaper>

        {/* Borrow & Return Metric */}
        <LibIuhPaper
          variant="outlined"
          onClick={() => {
            setActiveTab("borrow");
            setPage(1);
          }}
          sx={{
            p: 1.75,
            borderRadius: 1,
            borderColor: activeTab === "borrow" ? LIB_IUH_LEGACY_COLORS["#059669"] : "divider",
            bgcolor: activeTab === "borrow" ? (isDark ? alpha(LIB_IUH_LEGACY_COLORS["#059669"], 0.12) : LIB_IUH_LEGACY_COLORS["#ECFDF5"]) : "background.paper",
            cursor: "pointer",
            transition: "all 0.2s ease",
            "&:hover": {
              borderColor: LIB_IUH_LEGACY_COLORS["#059669"],
              transform: "translateY(-2px)",
              boxShadow: "0 4px 12px rgba(5,150,105,0.08)",
            },
          }}
        >
          <LibIuhCenteredStack direction="row" spacing={1.25}>
            <LibIuhAvatar
              sx={{
                width: 38,
                height: 38,
                borderRadius: 2,
                bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#059669"], 0.12),
                color: LIB_IUH_LEGACY_COLORS["#059669"],
              }}
            >
              <MenuBookOutlinedIcon fontSize="small" />
            </LibIuhAvatar>
            <LibIuhBox>
              <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontWeightDisplaySx}>
                Mượn & Trả
              </LibIuhTypography>
              <LibIuhTypography variant="h6" sx={typographyH6FontWeightLineHeightSx}>
                {tabCounts.borrow}
              </LibIuhTypography>
            </LibIuhBox>
          </LibIuhCenteredStack>
        </LibIuhPaper>

        {/* Schedule Metric */}
        <LibIuhPaper
          variant="outlined"
          onClick={() => {
            setActiveTab("schedule");
            setPage(1);
          }}
          sx={{
            p: 1.75,
            borderRadius: 1,
            borderColor: activeTab === "schedule" ? LIB_IUH_LEGACY_COLORS["#8B5CF6"] : "divider",
            bgcolor: activeTab === "schedule" ? (isDark ? alpha(LIB_IUH_LEGACY_COLORS["#8B5CF6"], 0.12) : LIB_IUH_LEGACY_COLORS["#F5F3FF"]) : "background.paper",
            cursor: "pointer",
            transition: "all 0.2s ease",
            "&:hover": {
              borderColor: LIB_IUH_LEGACY_COLORS["#8B5CF6"],
              transform: "translateY(-2px)",
              boxShadow: "0 4px 12px rgba(139,92,246,0.08)",
            },
          }}
        >
          <LibIuhCenteredStack direction="row" spacing={1.25}>
            <LibIuhAvatar
              sx={{
                width: 38,
                height: 38,
                borderRadius: 2,
                bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#8B5CF6"], 0.12),
                color: LIB_IUH_LEGACY_COLORS["#8B5CF6"],
              }}
            >
              <CalendarMonthOutlinedIcon fontSize="small" />
            </LibIuhAvatar>
            <LibIuhBox>
              <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontWeightDisplaySx}>
                Lịch trực
              </LibIuhTypography>
              <LibIuhTypography variant="h6" sx={typographyH6FontWeightLineHeightSx}>
                {tabCounts.schedule}
              </LibIuhTypography>
            </LibIuhBox>
          </LibIuhCenteredStack>
        </LibIuhPaper>
      </LibIuhBox>

      {/* ── MAIN CONTENT CONTAINER ──────────────────────────────────────── */}
      <LibIuhPaper
        variant="outlined"
        sx={{
          borderRadius: 1,
          borderColor: "divider",
          bgcolor: "background.paper",
          overflow: "hidden",
          boxShadow: isDark ? "0 4px 20px rgba(0,0,0,0.25)" : "0 2px 12px rgba(0,0,0,0.03)",
        }}
      >
        {/* ── CONTROLS ROW: TABS & SEARCH INPUT ──────────────────────────── */}
        <LibIuhBox
          sx={{
            p: 1.5,
            borderBottom: 1,
            borderColor: "divider",
            bgcolor: isDark ? alpha(LIB_IUH_COLORS.white, 0.02) : LIB_IUH_LEGACY_COLORS["#F8FAFC"],
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 1.5,
            alignItems: { xs: "stretch", md: "center" },
            justifyContent: "space-between",
          }}
        >
          {/* Segmented Category Tabs */}
          <LibIuhTabs
            value={activeTab}
            onChange={(_, val) => {
              setActiveTab(val);
              setPage(1);
            }}
            variant="scrollable"
            scrollButtons="auto"
            sx={tabsScrollableMinHeightSx}
          >
            <LibIuhTab
              value="all"
              label={
                <LibIuhCenteredStack direction="row" spacing={0.75}>
                  <span>Tất cả</span>
                  <LibIuhChip
                    size="small"
                    label={total}
                    sx={{
                      height: 18,
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      bgcolor: activeTab === "all" ? alpha(LIB_IUH_LEGACY_COLORS["#2563EB"], 0.15) : (isDark ? alpha(LIB_IUH_COLORS.white, 0.08) : LIB_IUH_LEGACY_COLORS["#E2E8F0"]),
                      color: activeTab === "all" ? "primary.main" : "text.secondary",
                    }}
                  />
                </LibIuhCenteredStack>
              }
            />
            <LibIuhTab
              value="unread"
              label={
                <LibIuhCenteredStack direction="row" spacing={0.75}>
                  <span>Chưa đọc</span>
                  {unreadCount > 0 && (
                    <LibIuhChip
                      size="small"
                      label={unreadCount}
                      color="error"
                      sx={chipHeightFontSizeSx}
                    />
                  )}
                </LibIuhCenteredStack>
              }
            />
            <LibIuhTab value="borrow" label="Mượn & Trả" />
            <LibIuhTab value="schedule" label="Lịch trực" />
            <LibIuhTab value="system" label="Hệ thống & An ninh" />
          </LibIuhTabs>

          {/* Quick Search Field */}
          <LibIuhBox sx={boxWidthSx}>
            <LibIuhTextField
              size="small"
              fullWidth
              placeholder="Tìm kiếm thông báo..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <LibIuhInputAdornment position="start">
                      <SearchOutlinedIcon fontSize="small" sx={searchOutlinedIconColorSx} />
                    </LibIuhInputAdornment>
                  ),
                  endAdornment: searchQuery ? (
                    <LibIuhInputAdornment position="end">
                      <LibIuhIconButton size="small" onClick={() => setSearchQuery("")} edge="end">
                        <ClearOutlinedIcon fontSize="small" />
                      </LibIuhIconButton>
                    </LibIuhInputAdornment>
                  ) : null,
                  sx: {
                    borderRadius: 2,
                    fontSize: "0.82rem",
                    bgcolor: isDark ? "background.paper" : LIB_IUH_COLORS.white,
                  },
                },
              }}
            />
          </LibIuhBox>
        </LibIuhBox>

        {/* ── NOTIFICATIONS LIST ─────────────────────────────────────────── */}
        <LibIuhBox sx={boxPSx}>
          {loading ? (
            <LibIuhStack spacing={2}>
              {[1, 2, 3, 4, 5].map((i) => (
                <LibIuhPaper
                  key={i}
                  variant="outlined"
                  sx={paperOutlinedLayoutSx}
                >
                  <LibIuhSkeleton variant="rounded" width={44} height={44} sx={skeletonRoundedBorderRadiusSx2} />
                  <LibIuhBox sx={boxFlexSx}>
                    <LibIuhStack direction="row" spacing={1} sx={stackMbAlignItemsSx}>
                      <LibIuhSkeleton variant="rounded" width={70} height={20} sx={skeletonRoundedBorderRadiusSx4} />
                      <LibIuhSkeleton variant="text" width="40%" height={22} />
                    </LibIuhStack>
                    <LibIuhSkeleton variant="text" width="90%" height={18} />
                    <LibIuhSkeleton variant="text" width="60%" height={18} />
                  </LibIuhBox>
                  <LibIuhSkeleton variant="rounded" width={32} height={32} sx={skeletonRoundedBorderRadiusSx5} />
                </LibIuhPaper>
              ))}
            </LibIuhStack>
          ) : filteredNotifications.length === 0 ? (
            <LibIuhBox sx={boxPySx}>
              {searchQuery ? (
                <LibIuhEmptyState
                  icon={<SearchOutlinedIcon sx={searchOutlinedIconFontSizeSx} />}
                  title="Không tìm thấy thông báo nào"
                  description={`Không có kết quả nào khớp với từ khóa "${searchQuery}". Vui lòng thử từ khóa khác.`}
                  action={
                    <LibIuhButtonOutlinedMtTextTransform
                      variant="outlined"
                      size="small"
                      onClick={() => setSearchQuery("")}
                    >
                      Xóa bộ lọc tìm kiếm
                    </LibIuhButtonOutlinedMtTextTransform>
                  }
                />
              ) : activeTab === "unread" ? (
                <LibIuhEmptyState
                  icon={<DoneAllOutlinedIcon sx={doneAllOutlinedIconFontSizeColorSx} />}
                  title="Tuyệt vời! Không còn thông báo chưa đọc"
                  description="Bạn đã cập nhật và xử lý hết tất cả các thông báo mới nhất."
                  action={
                    <LibIuhButtonOutlinedMtTextTransform
                      variant="outlined"
                      size="small"
                      onClick={() => setActiveTab("all")}
                    >
                      Xem tất cả thông báo
                    </LibIuhButtonOutlinedMtTextTransform>
                  }
                />
              ) : activeTab === "borrow" ? (
                <LibIuhEmptyState
                  icon={<MenuBookOutlinedIcon sx={menuBookOutlinedIconFontSizeSx} />}
                  title="Không có thông báo mượn trả sách"
                  description="Các cập nhật về mượn sách, trả sách và nhắc hạn sẽ hiển thị tại đây."
                />
              ) : activeTab === "schedule" ? (
                <LibIuhEmptyState
                  icon={<CalendarMonthOutlinedIcon sx={menuBookOutlinedIconFontSizeSx} />}
                  title="Không có thông báo lịch trực"
                  description="Lịch trực ca, thông báo đổi ca và nhắc ca sẽ hiển thị tại đây."
                />
              ) : activeTab === "system" ? (
                <LibIuhEmptyState
                  icon={<ShieldOutlinedIcon sx={menuBookOutlinedIconFontSizeSx} />}
                  title="Không có thông báo hệ thống"
                  description="Các cảnh báo an ninh, bảo trì và trạng thái hệ thống sẽ hiển thị tại đây."
                />
              ) : (
                <LibIuhEmptyState
                  icon={<NotificationsOutlinedIcon sx={menuBookOutlinedIconFontSizeSx} />}
                  title="Hộp thư thông báo trống"
                  description="Bạn chưa có thông báo nào được lưu trong hệ thống."
                />
              )}
            </LibIuhBox>
          ) : (
            <LibIuhList disablePadding sx={listWidthSx}>
              {groupedNotifications.map((group) => (
                <LibIuhBox key={group.key} sx={boxMbSx}>
                  {/* Modern Date Section Header */}
                  <LibIuhBox
                    sx={boxLayoutSx2}
                  >
                    <LibIuhStack
                      direction="row"
                      spacing={0.75}
                      sx={{
                        alignItems: "center",
                        bgcolor: isDark ? alpha(group.color, 0.15) : alpha(group.color, 0.08),
                        color: group.color,
                        px: 1.25,
                        py: 0.4,
                        borderRadius: 1.5,
                      }}
                    >
                      {group.icon}
                      <LibIuhTypography
                        variant="caption"
                        sx={typographyCaptionFontWeightFontSizeSx}
                      >
                        {group.title}
                      </LibIuhTypography>
                    </LibIuhStack>
                    <LibIuhChip
                      size="small"
                      label={`${group.items.length} tin`}
                      sx={{
                        height: 20,
                        fontSize: "0.68rem",
                        fontWeight: 700,
                        bgcolor: isDark ? alpha(LIB_IUH_COLORS.white, 0.06) : LIB_IUH_LEGACY_COLORS["#F1F5F9"],
                        color: "text.secondary",
                      }}
                    />
                    <LibIuhDivider sx={dividerFlexBorderColorSx} />
                  </LibIuhBox>

                  {/* Notification Items */}
                  <LibIuhStack spacing={1.5}>
                    {group.items.map((notification, idx) => {
                      const config = getConfig(notification.type);
                      const isExpanded = expandedIds.has(notification.id);
                      const hasRoute = Boolean(config.route);
                      const isUnread = !notification.isRead;

                      return (
                        <LibIuhPaper
                          key={notification.id}
                          variant="outlined"
                          onClick={() => handleNotificationClick(notification)}
                          sx={{
                            borderRadius: 1,
                            p: { xs: 1.75, sm: 2 },
                            display: "flex",
                            flexDirection: "column",
                            gap: 1.25,
                            cursor: "pointer",
                            transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                            position: "relative",
                            borderLeft: 4,
                            borderLeftColor: isUnread ? config.color : "transparent",
                            bgcolor: isUnread
                              ? isDark
                                ? alpha(config.color, 0.09)
                                : alpha(config.color, 0.035)
                              : "background.paper",
                            borderColor: isUnread
                              ? alpha(config.color, 0.35)
                              : "divider",
                            boxShadow: isUnread
                              ? `0 2px 8px ${alpha(config.color, 0.08)}`
                              : "none",
                            "&:hover": {
                              bgcolor: isDark
                                ? alpha(LIB_IUH_COLORS.white, 0.04)
                                : alpha(config.color, 0.06),
                              borderColor: config.color,
                              transform: "translateY(-1px)",
                              boxShadow: `0 4px 16px ${alpha(config.color, 0.14)}`,
                            },
                            ...staggerSx(idx),
                          }}
                        >
                          <LibIuhStartAlignedStack direction="row" spacing={2}>
                            {/* Avatar with Dot Indicator */}
                            <LibIuhBadge
                              variant="dot"
                              invisible={notification.isRead}
                              color="error"
                              overlap="circular"
                              anchorOrigin={{ vertical: "top", horizontal: "right" }}
                              sx={{
                                "& .MuiBadge-badge": {
                                  width: 10,
                                  height: 10,
                                  borderRadius: "50%",
                                  border: `2px solid ${isDark ? LIB_IUH_LEGACY_COLORS["#1E293B"] : LIB_IUH_COLORS.white}`,
                                  boxShadow: `0 0 6px ${alpha(LIB_IUH_LEGACY_COLORS["#DC2626"], 0.6)}`,
                                },
                              }}
                            >
                              <LibIuhAvatar
                                sx={{
                                  width: 44,
                                  height: 44,
                                  borderRadius: 2,
                                  bgcolor: alpha(config.color, 0.14),
                                  color: config.color,
                                  border: `1px solid ${alpha(config.color, 0.28)}`,
                                }}
                              >
                                {config.icon}
                              </LibIuhAvatar>
                            </LibIuhBadge>

                            {/* Main Body */}
                            <LibIuhFlexibleBox>
                              {/* Meta Header Row */}
                              <LibIuhStack
                                direction="row"
                                spacing={1}
                                sx={stackAlignItemsJustifyContentSx}
                              >
                                <LibIuhStack direction="row" spacing={1} sx={stackAlignItemsFlexWrapSx}>
                                  <LibIuhChip
                                    size="small"
                                    label={config.label}
                                    sx={{
                                      height: 22,
                                      fontSize: "0.7rem",
                                      fontWeight: 700,
                                      bgcolor: alpha(config.color, 0.12),
                                      color: config.color,
                                      borderRadius: 1.25,
                                    }}
                                  />
                                  {isUnread && (
                                    <LibIuhChip
                                      size="small"
                                      label="MỚI"
                                      color="error"
                                      sx={chipHeightFontSizeSx2}
                                    />
                                  )}
                                </LibIuhStack>

                                <LibIuhTooltip title={formatExactDate(notification.createdAt)} arrow>
                                  <LibIuhTypography
                                    variant="caption"
                                    sx={{
                                      color: isUnread ? "text.primary" : "text.secondary",
                                      fontWeight: isUnread ? 700 : 500,
                                      fontSize: "0.75rem",
                                      display: "inline-flex",
                                      alignItems: "center",
                                      gap: 0.5,
                                    }}
                                  >
                                    <AccessTimeOutlinedIcon sx={accessTimeOutlinedIconFontSizeColorSx} />
                                    {formatRelativeTime(notification.createdAt)}
                                  </LibIuhTypography>
                                </LibIuhTooltip>
                              </LibIuhStack>

                              {/* Title */}
                              <LibIuhTypography
                                variant="subtitle2"
                                sx={{
                                  fontWeight: isUnread ? 800 : 600,
                                  fontSize: "0.92rem",
                                  color: "text.primary",
                                  lineHeight: 1.35,
                                  mb: 0.5,
                                }}
                              >
                                {notification.title}
                              </LibIuhTypography>

                              {/* Message Content */}
                              <LibIuhTypography
                                variant="body2"
                                color="text.secondary"
                                sx={{
                                  fontSize: "0.84rem",
                                  lineHeight: 1.55,
                                  whiteSpace: "pre-wrap",
                                  wordBreak: "break-word",
                                  display: isExpanded ? "block" : "-webkit-box",
                                  WebkitLineClamp: isExpanded ? "unset" : 2,
                                  WebkitBoxOrient: "vertical",
                                  overflow: isExpanded ? "visible" : "hidden",
                                }}
                              >
                                {notification.body}
                              </LibIuhTypography>

                              {/* Structured Metadata (if available) */}
                              {notification.data && Object.keys(notification.data).length > 0 && (
                                <Collapse in={isExpanded} timeout="auto">
                                  <LibIuhBox
                                    sx={{
                                      mt: 1.5,
                                      p: 1.25,
                                      borderRadius: 1.5,
                                      bgcolor: isDark ? alpha(LIB_IUH_COLORS.white, 0.04) : LIB_IUH_LEGACY_COLORS["#F8FAFC"],
                                      border: `1px solid ${isDark ? alpha(LIB_IUH_COLORS.white, 0.08) : LIB_IUH_LEGACY_COLORS["#E2E8F0"]}`,
                                      display: "flex",
                                      flexWrap: "wrap",
                                      gap: 1,
                                    }}
                                  >
                                    {Object.entries(notification.data).map(([k, v]) => {
                                      if (typeof v === "object" && v !== null) return null;
                                      return (
                                        <LibIuhChip
                                          key={k}
                                          size="small"
                                          variant="outlined"
                                          label={`${k}: ${String(v)}`}
                                          sx={chipOutlinedHeightFontSizeSx}
                                        />
                                      );
                                    })}
                                  </LibIuhBox>
                                </Collapse>
                              )}

                              {/* Bottom Action Row */}
                              <LibIuhStack
                                direction="row"
                                spacing={1}
                                sx={stackAlignItemsJustifyContentSx2}
                              >
                                {/* Expand / Collapse text button */}
                                <LibIuhBox>
                                  {(notification.body?.length ?? 0) > 100 && (
                                    <LibIuhButton
                                      size="small"
                                      variant="text"
                                      onClick={(e) => toggleExpand(e, notification.id)}
                                      endIcon={
                                        isExpanded ? (
                                          <ExpandLessOutlinedIcon sx={expandLessOutlinedIconFontSizeSx} />
                                        ) : (
                                          <ExpandMoreOutlinedIcon sx={expandLessOutlinedIconFontSizeSx} />
                                        )
                                      }
                                      sx={buttonTextPMinWidthSx}
                                    >
                                      {isExpanded ? "Thu gọn chi tiết" : "Xem toàn bộ nội dung"}
                                    </LibIuhButton>
                                  )}
                                </LibIuhBox>

                                {/* Action Buttons */}
                                <LibIuhCenteredStack direction="row" spacing={1}>
                                  {hasRoute && (
                                    <LibIuhButton
                                      size="small"
                                      variant="outlined"
                                      color="primary"
                                      endIcon={<ArrowForwardOutlinedIcon sx={arrowForwardOutlinedIconFontSizeSx} />}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleNotificationClick(notification);
                                      }}
                                      sx={{
                                        py: 0.3,
                                        px: 1.25,
                                        fontSize: "0.75rem",
                                        fontWeight: 700,
                                        textTransform: "none",
                                        borderRadius: 1.5,
                                        bgcolor: isDark ? alpha(config.color, 0.1) : alpha(config.color, 0.05),
                                        borderColor: alpha(config.color, 0.3),
                                        color: config.color,
                                        "&:hover": {
                                          borderColor: config.color,
                                          bgcolor: alpha(config.color, 0.15),
                                        },
                                      }}
                                    >
                                      {config.routeLabel || "Xem ngay"}
                                    </LibIuhButton>
                                  )}

                                  {isUnread && (
                                    <LibIuhTooltip title="Đánh dấu đã đọc" arrow>
                                      <LibIuhIconButton
                                        size="small"
                                        color="primary"
                                        onClick={(e) => handleMarkAsRead(e, notification.id)}
                                        sx={{
                                          p: 0.6,
                                          borderRadius: 1.5,
                                          bgcolor: isDark ? alpha(LIB_IUH_COLORS.white, 0.06) : LIB_IUH_LEGACY_COLORS["#F1F5F9"],
                                          border: "1px solid",
                                          borderColor: "divider",
                                          "&:hover": {
                                            bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.15),
                                            color: LIB_IUH_LEGACY_COLORS["#10B981"],
                                            borderColor: LIB_IUH_LEGACY_COLORS["#10B981"],
                                          },
                                        }}
                                      >
                                        <CheckCircleOutlinedIcon sx={todayOutlinedIconFontSizeSx} />
                                      </LibIuhIconButton>
                                    </LibIuhTooltip>
                                  )}
                                </LibIuhCenteredStack>
                              </LibIuhStack>
                            </LibIuhFlexibleBox>
                          </LibIuhStartAlignedStack>
                        </LibIuhPaper>
                      );
                    })}
                  </LibIuhStack>
                </LibIuhBox>
              ))}
            </LibIuhList>
          )}

          {/* ── PAGINATION ────────────────────────────────────────────── */}
          {totalPages > 1 && (
            <LibIuhBox
              sx={boxLayoutSx3}
            >
              <LibIuhPagination
                count={totalPages}
                page={page}
                onChange={(_, p) => {
                  setPage(p);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                color="primary"
                shape="rounded"
                size="medium"
                showFirstButton
                showLastButton
                sx={paginationAppearanceSx}
              />
            </LibIuhBox>
          )}
        </LibIuhBox>
      </LibIuhPaper>
    </LibIuhPageBody>
</LibIuhStack>
  );
}
