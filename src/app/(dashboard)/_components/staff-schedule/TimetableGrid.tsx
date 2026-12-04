"use client";

import { useMemo } from "react";
import { styled } from "@mui/material/styles";
import { LibIuhBox, LibIuhChip, LibIuhStack, LibIuhTypography, LibIuhSpacedStack } from "@/shared/primitives";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import type { StaffScheduleAssignment, StaffShift } from "@/lib/types";
import TimetableCell from "./TimetableCell";

const boxWidthOverflowXSx = { width: "100%", overflowX: "auto" } as const;
const chipBorderRadiusFontSizeSx = { borderRadius: 1, fontSize: 16, height: 32 } as const;
const boxPxPySx = { px: 1, py: 0.75, borderRadius: 1, bgcolor: "action.hover" } as const;
const typographyBody2FontWeightSx = { fontWeight: 500 } as const;
const typographyCaptionMtSx = { mt: "auto" } as const;

interface TimetableGridProps {
  days: Date[];
  shifts: StaffShift[];
  assignments: StaffScheduleAssignment[];
  filter: string;
  isAdmin?: boolean;
  onCellClick?: (date: string, shiftId: string) => void;
  onDeleteAssignment?: (id: string) => void;
}
const LibIuhCalendarGrid = styled(LibIuhBox)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(7, minmax(140px, 1fr))",
  minWidth: 980,
  borderTop: "1px solid " + theme.palette.divider,
  borderLeft: "1px solid " + theme.palette.divider,
}));
const LibIuhCalendarDay = styled(LibIuhStack)(({ theme }) => ({
  padding: 16,
  minHeight: 335,
  gap: 16,
  borderRight: "1px solid " + theme.palette.divider,
  borderBottom: "1px solid " + theme.palette.divider,
  backgroundColor: theme.palette.background.paper,
}));
const DAY_LABELS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
function toDateInput(date: Date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}
export default function TimetableGrid({
  days, shifts, assignments, filter, isAdmin, onCellClick, onDeleteAssignment,
}: TimetableGridProps) {
  const cellMap = useMemo(() => {
    const map: Record<string, StaffScheduleAssignment[]> = {};
    for (const a of assignments) {
      if (a.status === "cancelled") continue;

      if (filter === "active") {
        const now = new Date();
        const today = toDateInput(now);
        if (a.workDate !== today) continue;
        const current = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
        const start = (a.shift?.startTime || "").slice(0, 5);
        const end = (a.shift?.endTime || "").slice(0, 5);
        if (!(start && end && current >= start && current <= end)) continue;
      }
      if (filter === "future" && a.workDate <= toDateInput(new Date())) continue;
      if (filter === "past" && a.workDate >= toDateInput(new Date())) continue;

      const key = `${a.shiftId}:${a.workDate}`;
      if (!map[key]) map[key] = [];
      map[key].push(a);
    }
    return map;
  }, [assignments, filter]);

  const dayCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const a of assignments) {
      if (a.status === "cancelled") continue;
      counts[a.workDate] = (counts[a.workDate] || 0) + 1;
    }
    return counts;
  }, [assignments]);


  if (shifts.length === 0) {
    return <LibIuhEmptyState title="Chưa có ca trực nào được cấu hình" description="Quản trị viên có thể thêm ca trực trong phần quản lý ca." />;
  }
  return <LibIuhBox sx={boxWidthOverflowXSx}>
    <LibIuhCalendarGrid>
      {days.map((day, index) => {
        const date = toDateInput(day);
        const today = date === toDateInput(new Date());
        return <LibIuhCalendarDay key={date}>
          <LibIuhSpacedStack direction="row">
            <LibIuhChip label={day.getDate()} color={today ? "secondary" : "primary"} size="small" sx={chipBorderRadiusFontSizeSx} />
            <LibIuhTypography variant="caption" color="text.secondary">{DAY_LABELS[index]}</LibIuhTypography>
          </LibIuhSpacedStack>
          {shifts.map(shift => <LibIuhStack key={shift.id} spacing={0.75}>
            <LibIuhBox sx={boxPxPySx}>
              <LibIuhTypography variant="body2" sx={typographyBody2FontWeightSx}>{shift.name}</LibIuhTypography>
              <LibIuhTypography variant="caption" color="text.secondary">{shift.startTime?.slice(0, 5)} – {shift.endTime?.slice(0, 5)}</LibIuhTypography>
            </LibIuhBox>
            <TimetableCell assignments={cellMap[shift.id + ":" + date] || []} date={date} shiftId={shift.id}
              shift={shift} isAdmin={isAdmin} onCellClick={onCellClick} onDeleteAssignment={onDeleteAssignment} />
          </LibIuhStack>)}
          <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionMtSx}>
            {dayCounts[date] || 0} lượt phân công
          </LibIuhTypography>
        </LibIuhCalendarDay>;
      })}
    </LibIuhCalendarGrid>
  </LibIuhBox>;
}
