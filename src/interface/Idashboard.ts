import type { StatsResponse, AccessLogPublic, CameraStatus } from "@/interface/Iaccess";
import type { BorrowRecord } from "@/interface/Iborrow";
import type { StaffScheduleAssignment } from "@/interface/Ischedule";
import type { Notification } from "@/interface/Inotification";

export interface DashboardData {
  stats: StatsResponse | null;
  recentLogs: AccessLogPublic[];
  hourlyLogs: AccessLogPublic[];
  cameraStatuses: CameraStatus[];
  borrowStats: { total: number; active: number; overdue: number } | null;
  activeBorrows: BorrowRecord[];
  todaySchedule: StaffScheduleAssignment[];
  notifications: Notification[];
  loading: boolean;
  logsLoading?: boolean;
  hourlyLoading?: boolean;
  camerasLoading?: boolean;
  borrowsLoading?: boolean;
  scheduleLoading?: boolean;
  notifsLoading?: boolean;
  error: string;
  refresh: () => Promise<void>;
}

export interface DashboardSnapshot {
  stats: StatsResponse | null;
  recentLogs: AccessLogPublic[];
  hourlyLogs: AccessLogPublic[];
  cameraStatuses: CameraStatus[];
  borrowStats: { total: number; active: number; overdue: number } | null;
  activeBorrows: BorrowRecord[];
  todaySchedule: StaffScheduleAssignment[];
  notifications: Notification[];
}

export interface OverdueRow {
  id: string;
  title: string;
  barcode: string;
  dueDate: string;
  daysOverdue: number;
}

export interface BorrowSummaryCardProps {
  borrowStats: { total: number; active: number; overdue: number } | null;
  borrows: BorrowRecord[];
  loading: boolean;
}

export interface CameraStatusGridProps {
  cameras: CameraStatus[];
  loading: boolean;
}

export interface GreetingBarProps {
  userName: string;
  onRefresh: () => void;
  liveConnected: boolean;
}

export interface HourlyActivityChartProps {
  logs: AccessLogPublic[];
  loading: boolean;
}

export interface QuickActionItem {
  title: string;
  subtitle: string;
  href: string;
  icon: React.ReactNode;
  color: string;
}

export interface RecentNotificationsCardProps {
  notifications: Notification[];
  loading: boolean;
}

export interface TodayScheduleCardProps {
  assignments: StaffScheduleAssignment[];
  loading: boolean;
}
