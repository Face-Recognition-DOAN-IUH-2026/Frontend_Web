export interface AttendanceStatusMeta {
  label: string;
  color: "default" | "success" | "warning" | "error" | "primary";
}

export const ATTENDANCE_STATUS_META: Record<string, AttendanceStatusMeta> = {
  present: { label: "Đúng giờ", color: "success" },
  completed: { label: "Hoàn thành", color: "success" },
  late: { label: "Đi trễ", color: "warning" },
  early_leave: { label: "Về sớm", color: "warning" },
  pending_manual: { label: "Chờ duyệt thủ công", color: "warning" },
  rejected_manual: { label: "Từ chối thủ công", color: "error" },
  absent: { label: "Vắng mặt", color: "error" },
};

export const ADMIN_FIX_STATUS_OPTIONS = [
  { value: "completed", label: "Hoàn thành" },
  { value: "present", label: "Đúng giờ" },
  { value: "late", label: "Đi trễ" },
  { value: "early_leave", label: "Về sớm" },
  { value: "absent", label: "Vắng mặt" },
] as const;

export function getAttendanceStatusMeta(status?: string | null): AttendanceStatusMeta {
  if (!status) return { label: "Chưa chấm công", color: "default" };
  return ATTENDANCE_STATUS_META[status] || { label: status, color: "default" };
}

export function formatTimeHHMM(value?: string | null): string {
  if (!value) return "--:--";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value.slice(11, 16) || "--:--";
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export function stripManualReasonPrefix(reason?: string | null): string {
  if (!reason) return "";
  return reason
    .replace(/^manual_checkin_request:\s*/i, "")
    .replace(/^manual_checkin_rejected:\s*/i, "")
    .trim();
}
