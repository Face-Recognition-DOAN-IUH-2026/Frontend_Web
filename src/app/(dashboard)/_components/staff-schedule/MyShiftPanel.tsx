"use client";

import type { MyShiftPanelProps, StaffScheduleAssignment } from "@/interface/Ischedule";
import { LibIuhBox, LibIuhButton, LibIuhCircularProgress, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogTitle, LibIuhIconButton, LibIuhStack, LibIuhTextField, LibIuhTooltip, LibIuhTypography } from "@/shared/primitives";
import { LibIuhShiftPanel as ShiftPanel } from "@/shared/LibIuhShiftPanel";
import { useCallback, useEffect, useState } from "react";
import { Collapse } from "@mui/material";
import LoginIcon from "@mui/icons-material/LoginOutlined";
import LogoutIcon from "@mui/icons-material/LogoutOutlined";
import MyLocationIcon from "@mui/icons-material/MyLocationOutlined";
import RefreshIcon from "@mui/icons-material/RefreshOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import api, { getErrorMessage } from "@/lib/api-client";
import { useToast } from "@/lib/toast-context";

/** BE mở cửa sổ check-in trước giờ bắt đầu ca 45 phút (ScheduleService.checkIn). */
const CHECK_IN_OPEN_MINUTES_BEFORE_SHIFT = 45;

function todayStr(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function toMinutes(time?: string | null): number | null {
  if (!time) return null;
  const [hour, minute] = time.split(":").map(Number);
  if (Number.isNaN(hour) || Number.isNaN(minute)) return null;
  return hour * 60 + minute;
}

function nowMinutes(): number {
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes();
}

function hhmm(value?: string | null): string | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value.slice(11, 16) || null;
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}

/** Đọc GPS từ trình duyệt; trả về null khi người dùng từ chối / thiết bị không hỗ trợ. */
function readBrowserLocation(): Promise<GeolocationPosition | null> {
  return new Promise((resolve) => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      resolve(null);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => resolve(position),
      () => resolve(null),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
    );
  });
}

export default function MyShiftPanel({ onChanged, onOpenMap, refreshKey = 0 }: MyShiftPanelProps) {
  const { toast } = useToast();
  const [items, setItems] = useState<StaffScheduleAssignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionId, setActionId] = useState<string | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [manualTarget, setManualTarget] = useState<StaffScheduleAssignment | null>(null);
  const [manualNote, setManualNote] = useState("");
  const [manualSubmitting, setManualSubmitting] = useState(false);

  const handleSubmitManualCheckIn = async () => {
    if (!manualTarget || !manualNote.trim()) return;
    setManualSubmitting(true);
    try {
      await api.requestManualCheckIn(manualTarget.id, manualNote.trim());
      toast.success("Đã gửi yêu cầu chấm công thủ công. Chờ quản lý duyệt.");
      setManualTarget(null);
      setManualNote("");
      await load();
      onChanged?.();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setManualSubmitting(false);
    }
  };

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const today = todayStr();
      const result = await api.getMySchedules({ from: today, to: today });
      setItems(result.items ?? []);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load, refreshKey]);

  const handleCheckIn = async (item: StaffScheduleAssignment) => {
    setActionId(`${item.id}:check-in`);
    try {
      const position = await readBrowserLocation();
      const result = await api.checkInScheduleAssignment(item.id, {
        method: "web",
        lat: position?.coords.latitude,
        lng: position?.coords.longitude,
      });

      const location = result?.location;
      if (location?.verified === false) {
        toast.warning(`Đã check-in nhưng vị trí chưa được xác thực: ${location?.reason ?? "ngoài vùng geofence"}`);
      } else if (location?.distanceMeters != null) {
        toast.success(
          `Check-in thành công · cách tâm ${location.distanceMeters}m (bán kính ${location.radiusMeters}m)`,
        );
      } else {
        toast.success("Check-in thành công");
      }

      await load();
      onChanged?.();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setActionId(null);
    }
  };

  const handleCheckOut = async (item: StaffScheduleAssignment) => {
    setActionId(`${item.id}:check-out`);
    try {
      const position = await readBrowserLocation();
      await api.checkOutScheduleAssignment(item.id, {
        method: "web",
        lat: position?.coords.latitude,
        lng: position?.coords.longitude,
      });
      toast.success("Check-out thành công");
      await load();
      onChanged?.();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setActionId(null);
    }
  };

  const currentMinutes = nowMinutes();

  return (
    <ShiftPanel.Surface
      variant="outlined"
    >
      <ShiftPanel.Header
        direction={{ xs: "column", sm: "row" }}
        spacing={1.5}
        data-collapsed={collapsed}
      >
        <ShiftPanel.HeaderGroup direction="row" spacing={1.25}>
          <ShiftPanel.IconBox
          >
            <ShiftPanel.TitleIcon />
          </ShiftPanel.IconBox>
          <LibIuhBox>
            <ShiftPanel.HeaderGroup direction="row" spacing={1}>
              <ShiftPanel.Title variant="subtitle1">
                Ca trực hôm nay của tôi
              </ShiftPanel.Title>
              <ShiftPanel.Count
                size="small"
                label={
                  items.length > 0
                    ? `${items.length} ca trực`
                    : "Không có ca trực"
                }
                data-has-shifts={items.length > 0}
              />
            </ShiftPanel.HeaderGroup>
            <ShiftPanel.Subtitle variant="caption" color="text.secondary">
              Điểm danh GPS và đối chiếu geofence khu vực phân công
            </ShiftPanel.Subtitle>
          </LibIuhBox>
        </ShiftPanel.HeaderGroup>

        <ShiftPanel.HeaderActions direction="row" spacing={0.5}>
          <LibIuhTooltip title={collapsed ? "Mở rộng ca trực" : "Thu gọn"}>
            <LibIuhIconButton size="small" onClick={() => setCollapsed(!collapsed)}>
              {collapsed ? <KeyboardArrowDownIcon fontSize="small" /> : <KeyboardArrowUpIcon fontSize="small" />}
            </LibIuhIconButton>
          </LibIuhTooltip>
          <LibIuhTooltip title="Tải lại ca trực">
            <LibIuhIconButton size="small" onClick={load} disabled={loading}>
              <RefreshIcon fontSize="small" />
            </LibIuhIconButton>
          </LibIuhTooltip>
        </ShiftPanel.HeaderActions>
      </ShiftPanel.Header>

      <Collapse in={!collapsed}>
        {error ? (
          <ShiftPanel.ErrorAlert severity="error" onClose={() => setError(null)}>
            {error}
          </ShiftPanel.ErrorAlert>
        ) : null}

        {loading ? (
          <ShiftPanel.Loading direction="row" spacing={1}>
            <LibIuhCircularProgress size={16} />
            <LibIuhTypography variant="body2" color="text.secondary">
              Đang tải ca trực...
            </LibIuhTypography>
          </ShiftPanel.Loading>
        ) : items.length === 0 ? (
          <ShiftPanel.Empty
          >
            <LibIuhTypography variant="body2" color="text.secondary">
              Hôm nay bạn không có ca trực nào được phân công.
            </LibIuhTypography>
          </ShiftPanel.Empty>
        ) : (
          <ShiftPanel.List spacing={1.25}>
            {items.map((item) => {
            const startMin = toMinutes(item.shift?.startTime);
            const checkInOpenAt = startMin === null ? null : startMin - CHECK_IN_OPEN_MINUTES_BEFORE_SHIFT;
            const checkInOpened = checkInOpenAt === null ? true : currentMinutes >= checkInOpenAt;

            const isCancelled = item.status === "cancelled";
            const isPendingManual = item.attendance?.status === "pending_manual";
            const hasCheckedIn = !!item.attendance?.checkInAt;
            const hasCheckedOut = !!item.attendance?.checkOutAt;

            const canCheckIn = !isCancelled && !isPendingManual && !hasCheckedIn && !hasCheckedOut && item.status !== "completed" && checkInOpened;
            const canCheckOut = !isCancelled && hasCheckedIn && !hasCheckedOut;

            const checkInTime = hhmm(item.attendance?.checkInAt);
            const checkOutTime = hhmm(item.attendance?.checkOutAt);

            const statusChip = isCancelled
              ? { label: "Đã hủy", color: "error" as const }
              : hasCheckedOut
              ? { label: "Hoàn thành", color: "default" as const }
              : hasCheckedIn
              ? { label: "Đang trực", color: "success" as const }
              : isPendingManual
              ? { label: "Chờ duyệt thủ công", color: "warning" as const }
              : canCheckIn
              ? { label: "Đang mở check-in", color: "primary" as const }
              : { label: "Chưa đến giờ", color: "default" as const };

            return (
              <ShiftPanel.Shift
                key={item.id}
              >
                <ShiftPanel.ShiftDetails>
                  <ShiftPanel.ShiftHeader direction="row" spacing={1}>
                    <ShiftPanel.ShiftTitle variant="subtitle2">
                      {item.shift?.name ?? "Ca trực"}
                    </ShiftPanel.ShiftTitle>
                    <LibIuhTypography variant="caption" color="text.secondary">
                      {item.shift ? `${item.shift.startTime.slice(0, 5)} – ${item.shift.endTime.slice(0, 5)}` : ""}
                    </LibIuhTypography>
                    <ShiftPanel.Status size="small" label={statusChip.label} color={statusChip.color} />
                  </ShiftPanel.ShiftHeader>

                  <ShiftPanel.Attendance variant="caption" color="text.secondary">
                    {item.zone?.zoneName ?? "Chưa gán khu vực"}
                    {" · "}Vào: {checkInTime ?? "--:--"} · Ra: {checkOutTime ?? "--:--"}
                  </ShiftPanel.Attendance>

                  {!checkInOpened && !hasCheckedIn && !isCancelled ? (
                    <ShiftPanel.Warning variant="caption">
                      Check-in mở từ {CHECK_IN_OPEN_MINUTES_BEFORE_SHIFT} phút trước giờ bắt đầu ca.
                    </ShiftPanel.Warning>
                  ) : null}
                </ShiftPanel.ShiftDetails>

                <LibIuhStack direction="row" spacing={1}>
                  {canCheckIn ? (
                    <ShiftPanel.ActionButton
                      size="small"
                      variant="contained"
                      startIcon={<MyLocationIcon />}
                      disabled={actionId === `${item.id}:check-in`}
                      onClick={() => (onOpenMap ? onOpenMap(item) : handleCheckIn(item))}
                    >
                      {actionId === `${item.id}:check-in` ? "Đang định vị..." : onOpenMap ? "Check-in bản đồ" : "Check-in"}
                    </ShiftPanel.ActionButton>
                  ) : null}

                  {canCheckOut ? (
                    <ShiftPanel.ActionButton
                      size="small"
                      variant="outlined"
                      color="error"
                      startIcon={<LogoutIcon />}
                      disabled={actionId === `${item.id}:check-out`}
                      onClick={() => handleCheckOut(item)}
                    >
                      Check-out
                    </ShiftPanel.ActionButton>
                  ) : null}

                  {!canCheckIn && !canCheckOut && !hasCheckedIn ? (
                    <LibIuhTooltip title={isPendingManual ? "Đang chờ duyệt check-in thủ công" : "Chưa thể check-in"}>
                      <span>
                        <ShiftPanel.UnavailableButton size="small" variant="outlined" disabled startIcon={<LoginIcon />}>
                          Check-in
                        </ShiftPanel.UnavailableButton>
                      </span>
                    </LibIuhTooltip>
                  ) : null}

                  {canCheckIn ? (
                    <ShiftPanel.ActionButton
                      size="small"
                      variant="outlined"
                      color="warning"
                      onClick={() => {
                        setManualTarget(item);
                        setManualNote("");
                      }}
                    >
                      Chấm công thủ công
                    </ShiftPanel.ActionButton>
                  ) : null}
                </LibIuhStack>
              </ShiftPanel.Shift>
            );
          })}
        </ShiftPanel.List>
      )}
      </Collapse>

      <LibIuhDialog
        open={Boolean(manualTarget)}
        onClose={() => !manualSubmitting && setManualTarget(null)}
        maxWidth="xs"
        fullWidth
      >
        <LibIuhDialogTitle>Yêu cầu chấm công thủ công</LibIuhDialogTitle>
        <LibIuhDialogContent>
          <LibIuhStack spacing={1.5} sx={{ pt: 1 }}>
            <LibIuhTypography variant="body2" color="text.secondary">
              Dùng khi gặp lỗi GPS / ngoài vùng geofence hoặc không thể check-in tự động cho ca{" "}
              <strong>{manualTarget?.shift?.name ?? "ca trực"}</strong>.
            </LibIuhTypography>
            <LibIuhTextField
              label="Lý do / ghi chú"
              placeholder="VD: Điện thoại lỗi GPS, đang có mặt tại quầy mượn trả..."
              fullWidth
              multiline
              minRows={2}
              value={manualNote}
              onChange={(e) => setManualNote(e.target.value)}
            />
          </LibIuhStack>
        </LibIuhDialogContent>
        <LibIuhDialogActions>
          <LibIuhButton onClick={() => setManualTarget(null)} disabled={manualSubmitting}>
            Hủy
          </LibIuhButton>
          <LibIuhButton
            variant="contained"
            color="warning"
            onClick={handleSubmitManualCheckIn}
            disabled={manualSubmitting || !manualNote.trim()}
          >
            {manualSubmitting ? "Đang gửi..." : "Gửi yêu cầu"}
          </LibIuhButton>
        </LibIuhDialogActions>
      </LibIuhDialog>
    </ShiftPanel.Surface>
  );
}
