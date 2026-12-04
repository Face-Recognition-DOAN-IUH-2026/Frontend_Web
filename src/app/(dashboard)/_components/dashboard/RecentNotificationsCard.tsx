"use client";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAvatar, LibIuhButton, LibIuhStack, LibIuhTypography, LibIuhFlexibleBox, LibIuhBlockText } from "@/shared/primitives";
import Link from "next/link";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import WarningIcon from "@mui/icons-material/WarningAmberOutlined";
import BookIcon from "@mui/icons-material/MenuBookOutlined";
import CalendarIcon from "@mui/icons-material/CalendarMonthOutlined";
import PersonIcon from "@mui/icons-material/PersonOutlineOutlined";
import NotificationsIcon from "@mui/icons-material/NotificationsNoneOutlined";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import type { Notification } from "@/lib/types";

const warningIconFontSizeSx = { fontSize: 18 } as const;
const notificationsIconFontSizeColorSx = { fontSize: 40, color: "text.disabled" } as const;
const stackPSx = { p: 1.5 } as const;
const stackAlignItemsPSx = {
  alignItems: "flex-start",
  p: 1.25,
  borderRadius: 2,
  transition: "background 0.15s",
  "&:hover": { bgcolor: "action.hover" },
} as const;
const typographyCaptionWhiteSpaceFlexShrinkSx = { whiteSpace: "nowrap", flexShrink: 0 } as const;

interface RecentNotificationsCardProps {
  notifications: Notification[];
  loading: boolean;
}

const TYPE_CONFIG: Record<string, { icon: React.ReactNode; color: string }> = {
  borrow_overdue: { icon: <WarningIcon sx={warningIconFontSizeSx} />, color: LIB_IUH_LEGACY_COLORS["#DC2626"] },
  book_available: { icon: <BookIcon sx={warningIconFontSizeSx} />, color: LIB_IUH_LEGACY_COLORS["#059669"] },
  schedule_change: { icon: <CalendarIcon sx={warningIconFontSizeSx} />, color: LIB_IUH_LEGACY_COLORS["#D97706"] },
  membership_expiry: { icon: <PersonIcon sx={warningIconFontSizeSx} />, color: LIB_IUH_COLORS.primary },
};

function relativeTime(dateStr: string) {
  const now = Date.now();
  const then = new Date(dateStr).getTime();
  const diff = Math.floor((now - then) / 1000);
  if (diff < 60) return "vừa xong";
  if (diff < 3600) return `${Math.floor(diff / 60)} phút trước`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} giờ trước`;
  return `${Math.floor(diff / 86400)} ngày trước`;
}

export default function RecentNotificationsCard({ notifications, loading }: RecentNotificationsCardProps) {
  return (
    <LibIuhDashboardCard
      title="Thông báo gần đây"
      actions={
        <LibIuhButton component={Link} href="/notifications" endIcon={<ArrowForwardIcon />} size="small">
          Xem tất cả
        </LibIuhButton>
      }
      noPadding
    >
      {notifications.length === 0 ? (
        <LibIuhEmptyState
          icon={<NotificationsIcon sx={notificationsIconFontSizeColorSx} />}
          title="Không có thông báo mới"
        />
      ) : (
        <LibIuhStack spacing={0.5} sx={stackPSx}>
          {notifications.slice(0, 5).map((n) => {
            const config = TYPE_CONFIG[n.type] || { icon: <NotificationsIcon sx={warningIconFontSizeSx} />, color: LIB_IUH_LEGACY_COLORS["#6B7280"] };
            return (
              <LibIuhStack
                key={n.id}
                direction="row"
                spacing={1.5}
                sx={stackAlignItemsPSx}
              >
                <LibIuhAvatar sx={{ bgcolor: config.color, width: 32, height: 32 }}>
                  {config.icon}
                </LibIuhAvatar>
                <LibIuhFlexibleBox>
                  <LibIuhTypography variant="body2" sx={{ fontWeight: n.isRead ? 600 : 800 }} noWrap>
                    {n.title}
                  </LibIuhTypography>
                  <LibIuhBlockText variant="caption" color="text.secondary" noWrap>
                    {n.body}
                  </LibIuhBlockText>
                </LibIuhFlexibleBox>
                <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionWhiteSpaceFlexShrinkSx}>
                  {relativeTime(n.createdAt)}
                </LibIuhTypography>
              </LibIuhStack>
            );
          })}
        </LibIuhStack>
      )}
    </LibIuhDashboardCard>
  );
}
