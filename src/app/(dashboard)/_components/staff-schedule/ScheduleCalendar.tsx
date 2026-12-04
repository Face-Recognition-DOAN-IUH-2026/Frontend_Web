"use client";

import { useState } from "react";
import CurtainsClosedIcon from "@mui/icons-material/CurtainsClosed";
import { getWeekDays, startOfWeek, toDateInput } from "@/hooks/useScheduleData";
import type { LibraryZone, StaffScheduleAssignment, StaffShift } from "@/lib/types";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import LibIuhMoreActions from "@/shared/LibIuhMoreActions";
import {
  LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhDialog, LibIuhDialogActions,
  LibIuhDialogContent, LibIuhDialogTitle, LibIuhStack, LibIuhTypography,
} from "@/shared/primitives";

interface ScheduleCalendarProps {
  month?: Date;
  days: Date[];
  shifts: StaffShift[];
  zones: LibraryZone[];
  assignments: StaffScheduleAssignment[];
  statusFilter: string;
  onAdd?: (date: string, shiftId?: string) => void;
  onDelete?: (id: string) => void;
}

const weekdays = ["Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy", "Chủ nhật"];

export default function ScheduleCalendar({ month, days, shifts, zones, assignments, statusFilter, onAdd, onDelete }: ScheduleCalendarProps) {
  const [selection, setSelection] = useState<{ date: string; zoneId?: string; shiftId?: string } | null>(null);
  const now = new Date();
  const today = toDateInput(now);
  const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const shiftsById = new Map(shifts.map((shift) => [shift.id, shift]));
  const firstDay = month && startOfWeek(new Date(month.getFullYear(), month.getMonth(), 1));
  const weekCount = month && firstDay
    ? Math.ceil((new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
      + (new Date(month.getFullYear(), month.getMonth(), 1).getDay() + 6) % 7) / 7)
    : 0;
  const daysInView = firstDay
    ? Array.from({ length: weekCount }, (_, index) => {
      const start = new Date(firstDay);
      start.setDate(start.getDate() + index * 7);
      return getWeekDays(start);
    })
    : [days];
  const byDate = new Map<string, StaffScheduleAssignment[]>();
  for (const item of assignments) {
    if (item.status === "cancelled") continue;
    if (statusFilter === "active") {
      const shift = item.shift ?? shiftsById.get(item.shiftId);
      if (item.workDate !== today || !shift || time < shift.startTime.slice(0, 5) || time > shift.endTime.slice(0, 5)) continue;
    }
    if (statusFilter === "future" && item.workDate <= today) continue;
    if (statusFilter === "past" && item.workDate >= today) continue;
    const group = byDate.get(item.workDate) ?? [];
    group.push(item);
    byDate.set(item.workDate, group);
  }

  const renderDay = (day: Date, shift?: StaffShift) => {
    const date = toDateInput(day);
    const outsideMonth = !!month && day.getMonth() !== month.getMonth();
    const items = (byDate.get(date) ?? []).filter((item) => !shift || item.shiftId === shift.id);
    const zoneGroups = new Map<string, StaffScheduleAssignment[]>();
    for (const item of items) {
      const group = zoneGroups.get(item.zoneId) ?? [];
      group.push(item);
      zoneGroups.set(item.zoneId, group);
    }
    const groups = [...zoneGroups];
    return (
      <LibIuhStack key={date} spacing={1.5} sx={{ minHeight: 248, p: 2, borderRight: 1, borderBottom: 1, borderColor: "divider" }}>
        <LibIuhBox sx={{ alignSelf: "flex-start", px: 1, borderRadius: 1,
          bgcolor: date === today ? "warning.main" : outsideMonth || day.getDay() === 0 || day.getDay() === 6 ? "action.disabledBackground" : "primary.main",
          color: outsideMonth ? "text.disabled" : "primary.contrastText", fontSize: 20, lineHeight: "32px" }}>
          {String(day.getDate()).padStart(2, "0")}
        </LibIuhBox>
        {!outsideMonth && groups.slice(0, 3).map(([zoneId, group]) => {
          const people = [...new Map(group.map((item) => [item.staffId, item.staff?.fullName || item.staff?.email || "?"])).values()];
          const zone = zones.find((item) => item.id === zoneId) ?? group[0].zone;
          return (
            <LibIuhBox key={zoneId}>
              <LibIuhButton fullWidth onClick={() => setSelection({ date, zoneId, shiftId: shift?.id })}
                sx={{ justifyContent: "space-between", bgcolor: "primary.lighter", color: "text.primary", minHeight: 40, px: 1 }}>
                <LibIuhStack direction="row" spacing={0.5} sx={{ alignItems: "center", minWidth: 0 }}>
                  <CurtainsClosedIcon sx={{ fontSize: 18, color: "text.secondary" }} />
                  <LibIuhTypography variant="body2" noWrap>{zone?.zoneName || "Khu vực"}</LibIuhTypography>
                </LibIuhStack>
                <LibIuhStack direction="row" sx={{ flexShrink: 0 }}>
                  {people.slice(0, 2).map((name, index) => (
                    <LibIuhAvatar key={index} title={name} sx={{ width: 26, height: 26, fontSize: 11, border: 1, borderColor: "background.paper", ml: -0.4 }}>
                      {name.trim().split(/\s+/).at(-1)?.slice(0, 1)}
                    </LibIuhAvatar>
                  ))}
                </LibIuhStack>
              </LibIuhButton>
              <LibIuhTypography variant="caption" color="text.secondary">{people.length} thủ thư</LibIuhTypography>
            </LibIuhBox>
          );
        })}
        {!outsideMonth && groups.length > 3 && (
          <LibIuhButton size="small" onClick={() => setSelection({ date, shiftId: shift?.id })} sx={{ alignSelf: "flex-start" }}>
            + {groups.length - 3} khu vực
          </LibIuhButton>
        )}
        {!outsideMonth && !groups.length && (
          <LibIuhStack sx={{ alignItems: "center", justifyContent: "center", flex: 1 }}>
            <LibIuhTypography variant="caption" color="text.secondary">Chưa cập nhật</LibIuhTypography>
          </LibIuhStack>
        )}
        {!outsideMonth && onAdd && (shift || shifts[0]) && (
          <LibIuhButton size="small" onClick={() => onAdd(date, shift?.id)} sx={{ alignSelf: "flex-start" }}>
            + Phân công
          </LibIuhButton>
        )}
      </LibIuhStack>
    );
  };

  const details = selection
    ? (byDate.get(selection.date) ?? []).filter((item) =>
      (!selection.zoneId || item.zoneId === selection.zoneId) && (!selection.shiftId || item.shiftId === selection.shiftId),
    )
    : [];

  if (!month && !shifts.length) {
    return <LibIuhEmptyState title="Chưa có ca trực nào được cấu hình" />;
  }

  return (
    <>
      <LibIuhBox sx={{ overflowX: "auto" }}>
        <LibIuhBox sx={{
          minWidth: 890, display: "grid", gridTemplateColumns: month ? "repeat(7, minmax(0, 1fr))" : "100px repeat(7, minmax(0, 1fr))",
          borderTop: 1, borderLeft: 1, borderColor: "divider",
        }}>
          {(month ? weekdays : ["Ca trực", ...weekdays]).map((label) => (
            <LibIuhTypography key={label} variant="body2" align="center" color="text.secondary"
              sx={{ py: 1.25, bgcolor: "action.hover", borderRight: 1, borderBottom: 1, borderColor: "divider" }}>
              {label}
            </LibIuhTypography>
          ))}
          {month
            ? daysInView.flatMap((week) => week.map((day) => renderDay(day)))
            : shifts.map((shift) => [
              <LibIuhStack key={shift.id} spacing={1}
                sx={{ justifyContent: "center", alignItems: "center", p: 1, bgcolor: "action.hover", borderRight: 1, borderBottom: 1, borderColor: "divider" }}>
                <LibIuhTypography variant="body2" align="center">{shift.name}</LibIuhTypography>
                <LibIuhTypography variant="caption" color="text.secondary">
                  {shift.startTime.slice(0, 5)} – {shift.endTime.slice(0, 5)}
                </LibIuhTypography>
              </LibIuhStack>,
              ...days.map((day) => <LibIuhBox key={`${shift.id}-${toDateInput(day)}`} sx={{ display: "contents" }}>{renderDay(day, shift)}</LibIuhBox>),
            ])}
        </LibIuhBox>
      </LibIuhBox>
      <LibIuhDialog open={!!selection} onClose={() => setSelection(null)} fullWidth maxWidth="sm">
        <LibIuhDialogTitle>Thông tin lịch trực {selection?.date.split("-").reverse().join("/")}</LibIuhDialogTitle>
        <LibIuhDialogContent dividers>
          {details.map((item) => (
            <LibIuhStack key={item.id} direction="row" sx={{ alignItems: "center", justifyContent: "space-between", py: 1 }}>
              <LibIuhBox>
                <LibIuhTypography>{item.staff?.fullName || item.staff?.email || "Thủ thư"}</LibIuhTypography>
                <LibIuhTypography variant="body2" color="text.secondary">
                  {(item.zone?.zoneName ?? zones.find((zone) => zone.id === item.zoneId)?.zoneName) || "Khu vực"} · {item.shift?.name ?? shifts.find((shift) => shift.id === item.shiftId)?.name}
                </LibIuhTypography>
              </LibIuhBox>
              {onDelete && <LibIuhMoreActions label="Thao tác phân công" actions={[
                { key: "delete", label: "Xóa phân công", danger: true, onClick: () => { setSelection(null); onDelete(item.id); } },
              ]} />}
            </LibIuhStack>
          ))}
          {!details.length && <LibIuhTypography color="text.secondary">Chưa có phân công</LibIuhTypography>}
        </LibIuhDialogContent>
        <LibIuhDialogActions><LibIuhButton onClick={() => setSelection(null)}>Đóng</LibIuhButton></LibIuhDialogActions>
      </LibIuhDialog>
    </>
  );
}
