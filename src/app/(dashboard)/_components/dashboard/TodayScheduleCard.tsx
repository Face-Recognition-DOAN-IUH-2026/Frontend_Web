"use client";


import { LibIuhBox, LibIuhButton, LibIuhChip, LibIuhStack, LibIuhTypography, LibIuhBoldText } from "@/shared/primitives";
import Link from "next/link";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CalendarIcon from "@mui/icons-material/CalendarMonthOutlined";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import type { StaffScheduleAssignment } from "@/lib/types";

const calendarIconFontSizeColorSx = { fontSize: 40, color: "text.disabled" } as const;
const stackPSx = { p: 2.5 } as const;
const stackAlignItemsJustifyContentSx = {
  alignItems: "center",
  justifyContent: "space-between",
  p: 1.5,
  borderRadius: 2,
  border: "1px solid",
  borderColor: "divider",
} as const;
const stackAlignItemsMinWidthSx = { alignItems: "center", minWidth: 0 } as const;
const chipFontWeightFontSizeSx = { fontWeight: 600, fontSize: "0.72rem" } as const;

interface TodayScheduleCardProps {
  assignments: StaffScheduleAssignment[];
  loading: boolean;
}

function formatShiftTime(startTime?: string, endTime?: string) {
  if (!startTime || !endTime) return "";
  return `${startTime.slice(0, 5)} - ${endTime.slice(0, 5)}`;
}

function statusColor(status: string) {
  const map: Record<string, "success" | "warning" | "error" | "info" | "default"> = {
    approved: "success",
    confirmed: "success",
    checked_in: "success",
    pending: "warning",
    pending_confirm: "warning",
    pending_admin_confirm: "warning",
    unchecked: "error",
    absent: "error",
    cancelled: "default",
  };
  return map[status] || "default";
}

function statusLabel(status: string) {
  const map: Record<string, string> = {
    approved: "Đã duyệt",
    confirmed: "Đã xác nhận",
    checked_in: "Đã check-in",
    pending: "Chờ duyệt",
    pending_confirm: "Chờ xác nhận",
    pending_admin_confirm: "Chờ admin",
    unchecked: "Chưa check-in",
    absent: "Vắng mặt",
    cancelled: "Đã hủy",
  };
  return map[status] || status;
}

export default function TodayScheduleCard({ assignments, loading }: TodayScheduleCardProps) {
  return (
    <LibIuhDashboardCard
      title="Lịch trực hôm nay"
      subtitle={`${assignments.length} ca trực`}
      actions={
        <LibIuhButton component={Link} href="/staff-schedules" endIcon={<ArrowForwardIcon />} size="small">
          Xem lịch
        </LibIuhButton>
      }
      noPadding
    >
      {assignments.length === 0 ? (
        <LibIuhEmptyState
          icon={<CalendarIcon sx={calendarIconFontSizeColorSx} />}
          title="Hôm nay không có ca trực"
        />
      ) : (
        <LibIuhStack spacing={1} sx={stackPSx}>
          {assignments.slice(0, 6).map((a) => (
            <LibIuhStack
              key={a.id}
              direction="row"
              spacing={1.5}
              sx={stackAlignItemsJustifyContentSx}
            >
              <LibIuhStack direction="row" spacing={1.5} sx={stackAlignItemsMinWidthSx}>
                <LibIuhBox>
                  <LibIuhBoldText variant="body2" noWrap>
                    {a.shift?.name || "Ca trực"} · {formatShiftTime(a.shift?.startTime, a.shift?.endTime)}
                  </LibIuhBoldText>
                  <LibIuhTypography variant="caption" color="text.secondary" noWrap>
                    {a.staff?.fullName || a.staffId} · {a.zone?.zoneName || a.zoneId}
                  </LibIuhTypography>
                </LibIuhBox>
              </LibIuhStack>
              <LibIuhChip size="small" label={statusLabel(a.status)} color={statusColor(a.status)} sx={chipFontWeightFontSizeSx} />
            </LibIuhStack>
          ))}
        </LibIuhStack>
      )}
    </LibIuhDashboardCard>
  );
}
