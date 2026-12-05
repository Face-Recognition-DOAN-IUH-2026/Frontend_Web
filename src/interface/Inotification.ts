import type React from "react";

export interface Notification {
  id: string;
  userId: string;
  type: string;
  title: string;
  body: string;
  data?: Record<string, any>;
  isRead: boolean;
  createdAt: string;
  readAt?: string;
}

export interface NotificationListResponse {
  items: Notification[];
  total: number;
  unread: number;
}

export interface NotificationDropdownProps {
  anchorEl: HTMLElement | null;
  open: boolean;
  onClose: () => void;
}

export interface NotificationTypeMeta {
  icon: React.ReactNode;
  color: string;
  label: string;
  category: "borrow" | "schedule" | "system";
  route?: string;
  routeLabel?: string;
}
