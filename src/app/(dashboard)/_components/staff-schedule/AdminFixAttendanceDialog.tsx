"use client";

import { useEffect, useState } from "react";
import type { StaffScheduleAssignment } from "@/interface/Ischedule";
import {
  LibIuhAlert,
  LibIuhButton,
  LibIuhCircularProgress,
  LibIuhDialog,
  LibIuhDialogActions,
  LibIuhDialogContent,
  LibIuhDialogTitle,
  LibIuhMenuItem,
  LibIuhStack,
  LibIuhTextField,
  LibIuhTypography,
} from "@/shared/primitives";
import api, { getErrorMessage } from "@/lib/api-client";
import { useToast } from "@/lib/toast-context";
import { ADMIN_FIX_STATUS_OPTIONS } from "./attendanceMeta";

interface AdminFixAttendanceDialogProps {
  open: boolean;
  assignment: StaffScheduleAssignment | null;
  onClose: () => void;
  onSaved: () => void;
}

function toDatetimeLocal(value?: string | null, fallbackDate?: string): string {
  if (value) {
    const d = new Date(value);
    if (!Number.isNaN(d.getTime())) {
      const pad = (n: number) => String(n).padStart(2, "0");
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
    }
  }
  return fallbackDate ? `${fallbackDate}T08:00` : "";
}

/** Dialog cho phép Admin/Quản lý chỉnh sửa trực tiếp giờ vào, giờ ra và trạng thái chấm công của một phân công ca trực. */
export default function AdminFixAttendanceDialog({
  open,
  assignment,
  onClose,
  onSaved,
}: AdminFixAttendanceDialogProps) {
  const { toast } = useToast();
  const [checkInAt, setCheckInAt] = useState("");
  const [checkOutAt, setCheckOutAt] = useState("");
  const [status, setStatus] = useState("completed");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open && assignment) {
      setCheckInAt(toDatetimeLocal(assignment.attendance?.checkInAt, assignment.workDate));
      setCheckOutAt(assignment.attendance?.checkOutAt ? toDatetimeLocal(assignment.attendance.checkOutAt) : "");
      setStatus(
        assignment.attendance?.status && assignment.attendance.status !== "pending_manual"
          ? assignment.attendance.status
          : "completed",
      );
      setError("");
    }
  }, [open, assignment]);

  const handleSave = async () => {
    if (!assignment) return;
    setSaving(true);
    setError("");
    try {
      const payload: { checkInAt?: string; checkOutAt?: string; status?: string } = { status };
      if (checkInAt) payload.checkInAt = new Date(checkInAt).toISOString();
      if (checkOutAt) payload.checkOutAt = new Date(checkOutAt).toISOString();

      await api.adminFixAttendance(assignment.id, payload);
      toast.success("Đã cập nhật chấm công.");
      onSaved();
      onClose();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const staffName = assignment?.staff?.fullName || assignment?.staff?.email || "Nhân viên";
  const shiftLabel = assignment?.shift
    ? `${assignment.shift.name} (${assignment.shift.startTime.slice(0, 5)} – ${assignment.shift.endTime.slice(0, 5)})`
    : "Ca trực";

  return (
    <LibIuhDialog open={open} onClose={() => !saving && onClose()} maxWidth="xs" fullWidth>
      <LibIuhDialogTitle>Sửa chấm công</LibIuhDialogTitle>
      <LibIuhDialogContent>
        <LibIuhStack spacing={2} sx={{ pt: 1 }}>
          <LibIuhTypography variant="body2" color="text.secondary">
            {staffName} • {assignment?.workDate} • {shiftLabel}
          </LibIuhTypography>

          {error ? <LibIuhAlert severity="error">{error}</LibIuhAlert> : null}

          <LibIuhTextField
            label="Giờ vào (Check-in)"
            type="datetime-local"
            size="small"
            fullWidth
            value={checkInAt}
            onChange={(e) => setCheckInAt(e.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
          />

          <LibIuhTextField
            label="Giờ ra (Check-out)"
            type="datetime-local"
            size="small"
            fullWidth
            value={checkOutAt}
            onChange={(e) => setCheckOutAt(e.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
          />

          <LibIuhTextField
            select
            label="Trạng thái chấm công"
            size="small"
            fullWidth
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            {ADMIN_FIX_STATUS_OPTIONS.map((opt) => (
              <LibIuhMenuItem key={opt.value} value={opt.value}>
                {opt.label}
              </LibIuhMenuItem>
            ))}
          </LibIuhTextField>
        </LibIuhStack>
      </LibIuhDialogContent>
      <LibIuhDialogActions>
        <LibIuhButton onClick={onClose} disabled={saving}>Hủy</LibIuhButton>
        <LibIuhButton
          variant="contained"
          onClick={handleSave}
          disabled={saving}
          startIcon={saving ? <LibIuhCircularProgress size={16} color="inherit" /> : undefined}
        >
          {saving ? "Đang lưu..." : "Lưu chấm công"}
        </LibIuhButton>
      </LibIuhDialogActions>
    </LibIuhDialog>
  );
}
