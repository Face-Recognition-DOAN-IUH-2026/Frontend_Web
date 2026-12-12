"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { ManualCheckInRequest, StaffScheduleAssignment } from "@/interface/Ischedule";
import { LIB_IUH_COLORS } from "@/constants/colors";
import LibIuhFilterTabs from "@/shared/LibIuhFilterTabs";
import {
  LibIuhAlert,
  LibIuhBox,
  LibIuhButton,
  LibIuhChip,
  LibIuhCircularProgress,
  LibIuhDialog,
  LibIuhDialogActions,
  LibIuhDialogContent,
  LibIuhDialogTitle,
  LibIuhDrawer,
  LibIuhIconButton,
  LibIuhPaper,
  LibIuhStack,
  LibIuhTab,
  LibIuhTabs,
  LibIuhTextField,
  LibIuhTypography,
} from "@/shared/primitives";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import RefreshIcon from "@mui/icons-material/RefreshOutlined";
import api, { getErrorMessage } from "@/lib/api-client";
import { useToast } from "@/lib/toast-context";
import { formatTimeHHMM, getAttendanceStatusMeta, stripManualReasonPrefix } from "./attendanceMeta";

interface ManualCheckInRequestsPanelProps {
  open: boolean;
  onClose: () => void;
  assignments: StaffScheduleAssignment[];
  canApprove: boolean;
  canUpdate: boolean;
  onChanged: () => void;
  onFixAttendance: (assignment: StaffScheduleAssignment) => void;
}

const REQUEST_FILTERS = [
  { value: "pending_manual", label: "Chờ duyệt" },
  { value: "completed", label: "Đã duyệt" },
  { value: "rejected_manual", label: "Từ chối" },
  { value: "all", label: "Tất cả" },
];

const BOARD_FILTERS = [
  { value: "all", label: "Tất cả" },
  { value: "checked", label: "Đã chấm" },
  { value: "late", label: "Đi trễ" },
  { value: "pending_manual", label: "Chờ duyệt" },
  { value: "missing", label: "Chưa chấm" },
];

function readBrowserLocation(): Promise<{ lat: number; lng: number } | null> {
  return new Promise((resolve) => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      resolve(null);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => resolve(null),
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 },
    );
  });
}

/** Drawer quản lý chấm công: duyệt/từ chối yêu cầu chấm công thủ công và theo dõi tổng hợp trạng thái chấm công nhân viên. */
export default function ManualCheckInRequestsPanel({
  open,
  onClose,
  assignments,
  canApprove,
  canUpdate,
  onChanged,
  onFixAttendance,
}: ManualCheckInRequestsPanelProps) {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState(0);
  const [requestStatus, setRequestStatus] = useState("pending_manual");
  const [boardFilter, setBoardFilter] = useState("all");
  const [requests, setRequests] = useState<ManualCheckInRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [actingId, setActingId] = useState<string | null>(null);

  const [rejectTarget, setRejectTarget] = useState<ManualCheckInRequest | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  const [approveTarget, setApproveTarget] = useState<ManualCheckInRequest | null>(null);
  const [approveTime, setApproveTime] = useState("");

  const loadRequests = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await api.listManualCheckInRequests(requestStatus === "all" ? undefined : requestStatus);
      setRequests(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [requestStatus]);

  useEffect(() => {
    if (open && activeTab === 0) {
      loadRequests();
    }
  }, [open, activeTab, loadRequests]);

  const filteredBoard = useMemo(() => {
    const active = assignments.filter((a) => a.status !== "cancelled");
    if (boardFilter === "all") return active;
    if (boardFilter === "checked") return active.filter((a) => !!a.attendance?.checkInAt);
    if (boardFilter === "late") return active.filter((a) => a.attendance?.status === "late");
    if (boardFilter === "pending_manual") return active.filter((a) => a.attendance?.status === "pending_manual");
    if (boardFilter === "missing") return active.filter((a) => !a.attendance?.checkInAt && a.attendance?.status !== "pending_manual");
    return active;
  }, [assignments, boardFilter]);

  const handleConfirmApprove = async () => {
    if (!approveTarget) return;
    setActingId(approveTarget.id);
    try {
      const coords = await readBrowserLocation();
      await api.approveManualCheckIn(approveTarget.id, {
        checkInAt: approveTime ? new Date(approveTime).toISOString() : undefined,
        ...(coords ? { lat: coords.lat, lng: coords.lng } : {}),
      });
      toast.success("Đã duyệt chấm công thủ công.");
      setApproveTarget(null);
      setApproveTime("");
      await loadRequests();
      onChanged();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setActingId(null);
    }
  };

  const handleConfirmReject = async () => {
    if (!rejectTarget || !rejectReason.trim()) return;
    setActingId(rejectTarget.id);
    try {
      await api.rejectManualCheckIn(rejectTarget.id, rejectReason.trim());
      toast.success("Đã từ chối yêu cầu chấm công thủ công.");
      setRejectTarget(null);
      setRejectReason("");
      await loadRequests();
      onChanged();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setActingId(null);
    }
  };

  return (
    <>
      <LibIuhDrawer anchor="right" open={open} onClose={onClose} sx={{ zIndex: 9999 }}>
        <LibIuhBox sx={{ width: { xs: "100%", sm: 580 }, height: "100%", display: "flex", flexDirection: "column" }}>
          <LibIuhBox
            sx={{
              px: 3,
              py: 2,
              borderBottom: 1,
              borderColor: "divider",
              background: `linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_COLORS.textSecondary} 100%)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <LibIuhBox sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <FactCheckOutlinedIcon sx={{ color: LIB_IUH_COLORS.warning }} />
              <LibIuhBox>
                <LibIuhTypography variant="subtitle2" sx={{ fontWeight: 700, color: "common.white" }}>
                  Quản lý chấm công
                </LibIuhTypography>
                <LibIuhTypography variant="caption" sx={{ color: "rgba(255,255,255,0.75)" }}>
                  Duyệt yêu cầu thủ công & theo dõi chấm công nhân viên
                </LibIuhTypography>
              </LibIuhBox>
            </LibIuhBox>
            <LibIuhStack direction="row" spacing={0.5}>
              <LibIuhIconButton
                size="small"
                onClick={() => (activeTab === 0 ? loadRequests() : onChanged())}
                sx={{ color: "rgba(255,255,255,0.85)" }}
              >
                <RefreshIcon fontSize="small" />
              </LibIuhIconButton>
              <LibIuhIconButton size="small" onClick={onClose} sx={{ color: "rgba(255,255,255,0.85)" }}>
                <CloseIcon fontSize="small" />
              </LibIuhIconButton>
            </LibIuhStack>
          </LibIuhBox>

          <LibIuhTabs
            value={activeTab}
            onChange={(_, v) => setActiveTab(v)}
            variant="fullWidth"
            sx={{ borderBottom: 1, borderColor: "divider" }}
          >
            <LibIuhTab label="Yêu cầu thủ công" />
            <LibIuhTab label={`Theo dõi (${assignments.filter((a) => a.status !== "cancelled").length})`} />
          </LibIuhTabs>

          {activeTab === 0 ? (
            <LibIuhBox sx={{ p: 2, flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 1.5 }}>
              <LibIuhFilterTabs
                options={REQUEST_FILTERS}
                value={requestStatus}
                onChange={setRequestStatus}
              />

              {error ? <LibIuhAlert severity="error">{error}</LibIuhAlert> : null}

              {loading ? (
                <LibIuhBox sx={{ display: "flex", justifyContent: "center", py: 5 }}>
                  <LibIuhCircularProgress size={28} />
                </LibIuhBox>
              ) : requests.length === 0 ? (
                <LibIuhTypography variant="body2" color="text.secondary" sx={{ textAlign: "center", py: 5 }}>
                  Không có yêu cầu chấm công thủ công nào.
                </LibIuhTypography>
              ) : (
                <LibIuhStack spacing={1.25}>
                  {requests.map((req) => {
                    const meta = getAttendanceStatusMeta(req.status);
                    const isPending = req.status === "pending_manual";
                    const staffName = req.staff?.fullName || req.staff?.email || "Nhân viên";
                    const reasonText = stripManualReasonPrefix(req.invalidatedReason);
                    const fallbackAssignment = assignments.find((a) => a.id === req.scheduleId);
                    const sched = req.schedule ?? (req as { assignment?: typeof fallbackAssignment }).assignment ?? fallbackAssignment;
                    const shiftName = sched?.shift?.name || fallbackAssignment?.shift?.name || "Ca trực";
                    const shiftTime = sched?.shift
                      ? ` (${sched.shift.startTime.slice(0, 5)}–${sched.shift.endTime.slice(0, 5)})`
                      : fallbackAssignment?.shift
                        ? ` (${fallbackAssignment.shift.startTime.slice(0, 5)}–${fallbackAssignment.shift.endTime.slice(0, 5)})`
                        : "";
                    const zoneName = sched?.zone?.zoneName || fallbackAssignment?.zone?.zoneName || "Khu vực";
                    const workDate = sched?.workDate || fallbackAssignment?.workDate || "—";
                    return (
                      <LibIuhPaper key={req.id} variant="outlined" sx={{ p: 1.5, borderRadius: 2 }}>
                        <LibIuhStack spacing={0.75}>
                          <LibIuhBox sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 1 }}>
                            <LibIuhTypography variant="subtitle2" sx={{ fontWeight: 700 }}>
                              {staffName}
                            </LibIuhTypography>
                            <LibIuhChip size="small" label={meta.label} color={meta.color} />
                          </LibIuhBox>
                          <LibIuhTypography variant="caption" color="text.secondary">
                            {workDate} • {shiftName}{shiftTime} • {zoneName}
                          </LibIuhTypography>
                          {reasonText ? (
                            <LibIuhTypography variant="body2" color="text.secondary">
                              Lý do: {reasonText}
                            </LibIuhTypography>
                          ) : null}
                          {req.checkInAt ? (
                            <LibIuhTypography variant="caption" color="success.main">
                              Đã ghi nhận vào lúc: {formatTimeHHMM(req.checkInAt)}
                            </LibIuhTypography>
                          ) : null}
                          {isPending && canApprove ? (
                            <LibIuhStack direction="row" spacing={1} sx={{ pt: 0.5 }}>
                              <LibIuhButton
                                size="small"
                                variant="contained"
                                color="success"
                                startIcon={<CheckCircleOutlineIcon />}
                                disabled={actingId === req.id}
                                onClick={() => {
                                  setApproveTarget(req);
                                  setApproveTime("");
                                }}
                              >
                                Duyệt
                              </LibIuhButton>
                              <LibIuhButton
                                size="small"
                                variant="outlined"
                                color="error"
                                startIcon={<CancelOutlinedIcon />}
                                disabled={actingId === req.id}
                                onClick={() => {
                                  setRejectTarget(req);
                                  setRejectReason("");
                                }}
                              >
                                Từ chối
                              </LibIuhButton>
                            </LibIuhStack>
                          ) : null}
                        </LibIuhStack>
                      </LibIuhPaper>
                    );
                  })}
                </LibIuhStack>
              )}
            </LibIuhBox>
          ) : (
            <LibIuhBox sx={{ p: 2, flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 1.5 }}>
              <LibIuhFilterTabs
                options={BOARD_FILTERS}
                value={boardFilter}
                onChange={setBoardFilter}
              />

              {filteredBoard.length === 0 ? (
                <LibIuhTypography variant="body2" color="text.secondary" sx={{ textAlign: "center", py: 5 }}>
                  Không có ca trực nào khớp bộ lọc.
                </LibIuhTypography>
              ) : (
                <LibIuhStack spacing={1.25}>
                  {filteredBoard.map((a) => {
                    const meta = getAttendanceStatusMeta(a.attendance?.status);
                    const staffName = a.staff?.fullName || a.staff?.email || "Nhân viên";
                    return (
                      <LibIuhPaper key={a.id} variant="outlined" sx={{ p: 1.5, borderRadius: 2 }}>
                        <LibIuhBox sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 1 }}>
                          <LibIuhStack spacing={0.5} sx={{ minWidth: 0 }}>
                            <LibIuhTypography variant="subtitle2" sx={{ fontWeight: 700 }} noWrap>
                              {staffName}
                            </LibIuhTypography>
                            <LibIuhTypography variant="caption" color="text.secondary">
                              {a.workDate} • {a.shift?.name || "Ca trực"} • {a.zone?.zoneName || "Khu vực"}
                            </LibIuhTypography>
                            <LibIuhTypography variant="caption" color="text.secondary">
                              Vào: {formatTimeHHMM(a.attendance?.checkInAt)} • Ra: {formatTimeHHMM(a.attendance?.checkOutAt)}
                            </LibIuhTypography>
                          </LibIuhStack>
                          <LibIuhStack direction="row" spacing={0.5} sx={{ alignItems: "center", flexShrink: 0 }}>
                            <LibIuhChip size="small" label={meta.label} color={meta.color} />
                            {canUpdate ? (
                              <LibIuhIconButton size="small" title="Sửa chấm công" onClick={() => onFixAttendance(a)}>
                                <EditOutlinedIcon fontSize="small" />
                              </LibIuhIconButton>
                            ) : null}
                          </LibIuhStack>
                        </LibIuhBox>
                      </LibIuhPaper>
                    );
                  })}
                </LibIuhStack>
              )}
            </LibIuhBox>
          )}
        </LibIuhBox>
      </LibIuhDrawer>

      <LibIuhDialog open={Boolean(approveTarget)} onClose={() => !actingId && setApproveTarget(null)} maxWidth="xs" fullWidth>
        <LibIuhDialogTitle>Duyệt chấm công thủ công</LibIuhDialogTitle>
        <LibIuhDialogContent>
          <LibIuhStack spacing={2} sx={{ pt: 1 }}>
            <LibIuhTypography variant="body2" color="text.secondary">
              Xác nhận duyệt chấm công cho{" "}
              <strong>{approveTarget?.staff?.fullName || approveTarget?.staff?.email}</strong>. Để trống giờ vào nếu muốn dùng giờ hiện tại.
            </LibIuhTypography>
            <LibIuhTextField
              label="Giờ vào tùy chọn"
              type="datetime-local"
              size="small"
              fullWidth
              value={approveTime}
              onChange={(e) => setApproveTime(e.target.value)}
              slotProps={{ inputLabel: { shrink: true } }}
            />
          </LibIuhStack>
        </LibIuhDialogContent>
        <LibIuhDialogActions>
          <LibIuhButton onClick={() => setApproveTarget(null)} disabled={Boolean(actingId)}>Hủy</LibIuhButton>
          <LibIuhButton variant="contained" color="success" onClick={handleConfirmApprove} disabled={Boolean(actingId)}>
            Xác nhận duyệt
          </LibIuhButton>
        </LibIuhDialogActions>
      </LibIuhDialog>

      <LibIuhDialog open={Boolean(rejectTarget)} onClose={() => !actingId && setRejectTarget(null)} maxWidth="xs" fullWidth>
        <LibIuhDialogTitle>Từ chối chấm công thủ công</LibIuhDialogTitle>
        <LibIuhDialogContent>
          <LibIuhStack spacing={2} sx={{ pt: 1 }}>
            <LibIuhTextField
              label="Lý do từ chối"
              fullWidth
              multiline
              minRows={2}
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="Nhập lý do từ chối..."
            />
          </LibIuhStack>
        </LibIuhDialogContent>
        <LibIuhDialogActions>
          <LibIuhButton onClick={() => setRejectTarget(null)} disabled={Boolean(actingId)}>Hủy</LibIuhButton>
          <LibIuhButton
            variant="contained"
            color="error"
            onClick={handleConfirmReject}
            disabled={Boolean(actingId) || !rejectReason.trim()}
          >
            Từ chối
          </LibIuhButton>
        </LibIuhDialogActions>
      </LibIuhDialog>
    </>
  );
}
