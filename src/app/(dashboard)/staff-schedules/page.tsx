"use client";
import LibIuhPageBody from "@/shared/LibIuhPageBody";



import { LibIuhAlert, LibIuhBox, LibIuhButton, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogTitle, LibIuhIconButton, LibIuhMenuItem, LibIuhStack, LibIuhTextField, LibIuhToggleButton, LibIuhToggleButtonGroup, LibIuhTooltip, LibIuhTypography } from "@/shared/primitives";
import Link from "next/link";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/EditOutlined";
import LibIuhSearchField from "@/shared/LibIuhSearchField";
import LibIuhMoreActions from "@/shared/LibIuhMoreActions";
import ScheduleCalendar from "@/app/(dashboard)/_components/staff-schedule/ScheduleCalendar";
import { useState, useMemo, useCallback } from "react";
import PrevIcon from "@mui/icons-material/ArrowBack";
import NextIcon from "@mui/icons-material/ArrowForward";
import TodayIcon from "@mui/icons-material/TodayOutlined";
import PrintIcon from "@mui/icons-material/PrintOutlined";
import TotalIcon from "@mui/icons-material/AssignmentOutlined";
import MapIcon from "@mui/icons-material/PinDropOutlined";
import HistoryIcon from "@mui/icons-material/HistoryOutlined";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesomeOutlined";
import SettingsIcon from "@mui/icons-material/SettingsOutlined";
import ScheduleOutlined from "@mui/icons-material/ScheduleOutlined";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import { useAuth } from "@/lib/auth-context";
import { usePermission } from "@/lib/permission-context";
import { useScheduleData, formatDateRange, toDateInput } from "@/hooks/useScheduleData";
import { useScheduleFilters } from "@/hooks/useScheduleFilters";
import { useAutoSchedule } from "@/hooks/useAutoSchedule";
import api, { getErrorMessage } from "@/lib/api-client";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import LibIuhLoadingOverlay from "@/shared/LibIuhLoadingOverlay";
import CopyWeekDialog from "@/app/(dashboard)/_components/staff-schedule/CopyWeekDialog";
import AssignStaffDialog from "@/app/(dashboard)/_components/staff-schedule/AssignStaffDialog";
import AutoScheduleDialog from "@/app/(dashboard)/_components/staff-schedule/AutoScheduleDialog";
import AuditLogsPanel from "@/app/(dashboard)/_components/staff-schedule/AuditLogsPanel";
import GeofenceConfigPanel from "@/app/(dashboard)/_components/staff-schedule/GeofenceConfigPanel";
import TemplateManagementPanel from "@/app/(dashboard)/_components/staff-schedule/TemplateManagementPanel";
import ManualCheckInRequestsPanel from "@/app/(dashboard)/_components/staff-schedule/ManualCheckInRequestsPanel";
import AdminFixAttendanceDialog from "@/app/(dashboard)/_components/staff-schedule/AdminFixAttendanceDialog";
import type { StaffScheduleAssignment } from "@/interface/Ischedule";
import DeleteWeekDialog from "@/app/(dashboard)/_components/staff-schedule/DeleteWeekDialog";
import MyShiftPanel from "@/app/(dashboard)/_components/staff-schedule/MyShiftPanel";
import CheckInMapModal from "@/app/(dashboard)/_components/staff-schedule/CheckInMapModal";
import ScheduleFilterBar from "@/app/(dashboard)/_components/staff-schedule/ScheduleFilterBar";
import UndoSnackbar from "@/app/_components/UndoSnackbar";
import useUndo from "@/lib/hooks/useUndo";
import { useToast } from "@/lib/toast-context";
import { styled } from "@mui/material/styles";


const scheduleOutlinedFontSizeSx = { fontSize: 32 } as const;
const iconButtonBorderBorderColorSx = { border: "1px solid", borderColor: "divider", color: "text.secondary", "&:hover": { bgcolor: "action.hover", color: "primary.main" } } as const;
const LibIuhIconButtonBorderBorderColor = styled(LibIuhIconButton)(({ theme }) => theme.unstable_sx(iconButtonBorderBorderColorSx)) as typeof LibIuhIconButton;
const alertBorderRadiusSx = { borderRadius: 2 } as const;


export default function StaffSchedulesPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const { can } = usePermission();
  const isAdmin = user?.role === "admin";
  const isStaff = !!user;

  // Quyền thao tác lịch: Admin toàn quyền, hoặc nhân viên được cấp quyền riêng qua RBAC
  const canCreate = isAdmin || can("schedules", "create");
  const canUpdate = isAdmin || can("schedules", "update");
  const canDelete = isAdmin || can("schedules", "delete");
  const canApprove = isAdmin || can("schedules", "approve");
  const canManage = isAdmin || canCreate || canUpdate || canDelete || canApprove;

  const [viewMode, setViewMode] = useState<"month" | "week">("month");
  const [month, setMonth] = useState(() => new Date());
  const [editing, setEditing] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const {
    staff, zones, shifts, assignments, loading, assignmentsLoading, error, setError,
    days, from, to,
    goPrevWeek, goNextWeek, goToday, jumpToDate, loadData,
  } = useScheduleData(canManage, viewMode === "month" ? month : undefined);

  const {
    filter, zoneFilter, shiftFilter, staffFilter, staffSearch, myShiftsOnly,
    setFilter, setZoneFilter, setShiftFilter, setStaffFilter, setStaffSearch, setMyShiftsOnly,
    shiftList, filteredAssignments, filteredShifts,
  } = useScheduleFilters(assignments, shifts, staff, zones, user?.id);

  const auto = useAutoSchedule(loadData, setError);

  const [newAssignment, setNewAssignment] = useState<{ date: string; shiftId: string } | null>(null);
  const [showCopyWeek, setShowCopyWeek] = useState(false);
  const [assignDialog, setAssignDialog] = useState<{ date: string; shiftId: string; shiftName: string } | null>(null);
  const [showAuditLogs, setShowAuditLogs] = useState(false);
  const [showAttendancePanel, setShowAttendancePanel] = useState(false);
  const [fixTarget, setFixTarget] = useState<StaffScheduleAssignment | null>(null);
  const [showGeofence, setShowGeofence] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [showDeleteWeek, setShowDeleteWeek] = useState(false);
  const [showCheckInMap, setShowCheckInMap] = useState(false);
  const [mapAssignmentId, setMapAssignmentId] = useState<string | null>(null);
  const [mapZoneName, setMapZoneName] = useState("");
  const [myShiftRefreshKey, setMyShiftRefreshKey] = useState(0);

  const refreshAll = useCallback(async () => {
    await loadData();
    setMyShiftRefreshKey((k) => k + 1);
  }, [loadData]);

  const handleCellClick = (date: string, shiftId?: string) => {
    if (!shiftId) {
      setNewAssignment({ date, shiftId: shiftList[0]?.id || "" });
      return;
    }
    const shift = shifts.find((s) => s.id === shiftId);
    setAssignDialog({ date, shiftId, shiftName: shift?.name || "" });
  };

  const [confirmingId, setConfirmingId] = useState<string | null>(null);

  const { pendingDelete, countdown, markForDelete, undo } = useUndo<string>({
    onConfirm: async (id) => {
      setConfirmingId(id);
      try {
        await api.deleteScheduleAssignment(id);
        await loadData();
        toast.success("Đã xóa vĩnh viễn phân công trực.");
      } catch (err) {
        const msg = getErrorMessage(err);
        setError(msg);
        toast.error(msg);
      } finally {
        setConfirmingId(null);
      }
    },
  });

  const hiddenIds = useMemo(() => new Set([pendingDelete, confirmingId].filter(Boolean) as string[]), [pendingDelete, confirmingId]);
  const filteredAssignmentsWithUndo = useMemo(
    () => filteredAssignments.filter((a) => !hiddenIds.has(a.id)),
    [filteredAssignments, hiddenIds],
  );

  const handleDeleteAssignment = (id: string) => markForDelete(id);

  if (!isStaff) {
    return (
      <LibIuhEmptyState
        icon={<ScheduleOutlined sx={scheduleOutlinedFontSizeSx} />}
        title="Không có quyền truy cập"
        description="Bạn không có quyền xem trang này."
      />
    );
  }

  const visibleMonth = viewMode === "month" ? month : days[3];
  const today = new Date();
  const isThisMonth = today.getFullYear() === visibleMonth.getFullYear() && today.getMonth() === visibleMonth.getMonth();
  const monthTitle = `Tháng ${visibleMonth.getMonth() + 1}, ${visibleMonth.getFullYear()}`;
  const moveMonth = (step: number) => {
    const next = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + step, 1);
    setMonth(next);
    if (viewMode === "week") jumpToDate(new Date(next.getFullYear(), next.getMonth(), 4));
  };

  const changeView = (value: "month" | "week") => {
    if (value === viewMode) return;
    if (value === "week") {
      jumpToDate(isThisMonth ? today : new Date(month.getFullYear(), month.getMonth(), 4));
    } else {
      setMonth(days[3]);
    }
    setViewMode(value);
  };

  const headerActions = (
    <>
      {canUpdate && (
        <>
          <LibIuhButton component={Link} href="/staff-schedules/zones" startIcon={<SettingsIcon />} variant="outlined">
            Khu vực
          </LibIuhButton>
          <LibIuhButton component={Link} href="/staff-schedules/shifts" startIcon={<ScheduleOutlined />} variant="outlined">
            Ca trực
          </LibIuhButton>
        </>
      )}
      {(canApprove || canUpdate) && (
        <LibIuhButton variant="outlined" startIcon={<FactCheckOutlinedIcon />} onClick={() => setShowAttendancePanel(true)}>
          Chấm công
        </LibIuhButton>
      )}
      {canUpdate && (
        <LibIuhButton variant="contained" color="warning" startIcon={<EditIcon />} onClick={() => setEditing(!editing)}>
          {editing ? "Xong" : "Chỉnh sửa lịch"}
        </LibIuhButton>
      )}
      {canCreate && (
        <LibIuhButton variant="contained" startIcon={<AddIcon />}
          onClick={() => handleCellClick(viewMode === "month"
            ? toDateInput(isThisMonth ? today : new Date(month.getFullYear(), month.getMonth(), 1))
            : from)}
          disabled={!shiftList.length || !zones.length}>
          Thêm mới lịch
        </LibIuhButton>
      )}
      <LibIuhMoreActions label="Thao tác lịch trực" actions={[
        { key: "today", label: "Hôm nay", icon: <TodayIcon />, onClick: () => { goToday(); setMonth(new Date()); } },
        { key: "filters", label: "Bộ lọc", onClick: () => setShowFilters(!showFilters) },
        { key: "auto", label: "Gợi ý lịch tự động", icon: <AutoAwesomeIcon />, hidden: !canCreate, onClick: () => auto.setShowAutoSchedule(true) },
        { key: "templates", label: "Mẫu lịch", icon: <TotalIcon />, hidden: !canCreate, onClick: () => setShowTemplates(true) },
        { key: "copy", label: "Sao chép tuần", icon: <ContentCopyRoundedIcon />, hidden: !canCreate || viewMode !== "week", onClick: () => setShowCopyWeek(true) },
        { key: "geofence", label: "Geofence", icon: <MapIcon />, hidden: !canUpdate, onClick: () => setShowGeofence(true) },
        { key: "audit", label: "Nhật ký", icon: <HistoryIcon />, hidden: !canManage, onClick: () => setShowAuditLogs(true) },
        { key: "delete", label: "Xóa lịch tuần này", danger: true, hidden: !canDelete || viewMode !== "week", onClick: () => setShowDeleteWeek(true) },
        { key: "print", label: "In lịch", icon: <PrintIcon />, onClick: () => window.print() },
      ]} />
    </>
  );

  return (
    <LibIuhStack spacing={3}>
      <LibIuhPageHeader
        title={monthTitle}
        onRefresh={refreshAll}
        actions={(
          <>
            <LibIuhIconButton aria-label="Tháng trước" onClick={() => moveMonth(-1)} size="small"><PrevIcon fontSize="small" /></LibIuhIconButton>
            <LibIuhIconButton aria-label="Tháng sau" onClick={() => moveMonth(1)} size="small"><NextIcon fontSize="small" /></LibIuhIconButton>
            {headerActions}
          </>
        )}
      />
<LibIuhPageBody>

      {mapAssignmentId && (
        <CheckInMapModal open={showCheckInMap} onClose={() => setShowCheckInMap(false)} assignmentId={mapAssignmentId} zoneName={mapZoneName} onSuccess={refreshAll} />
      )}

      <LibIuhStack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
        <LibIuhSearchField value={staffSearch} onChange={setStaffSearch} placeholder="Tìm kiếm theo tên hoặc từ khóa" />
        <LibIuhTextField
          select size="small" value={staffFilter} onChange={(event) => setStaffFilter(event.target.value)}
          slotProps={{ select: { displayEmpty: true, inputProps: { "aria-label": "Tên thủ thư" } } }}
          sx={{ width: { xs: "100%", sm: 300 }, "& .MuiInputBase-root": { minHeight: 48 } }}
        >
          <LibIuhMenuItem value="">Tên thủ thư</LibIuhMenuItem>
          {staff.map((person) => <LibIuhMenuItem key={person.id} value={person.id}>{person.fullName || person.email}</LibIuhMenuItem>)}
        </LibIuhTextField>
      </LibIuhStack>

      {showFilters && (
      <ScheduleFilterBar
        filter={filter}
        setFilter={setFilter}
        zoneFilter={zoneFilter}
        setZoneFilter={setZoneFilter}
        shiftFilter={shiftFilter}
        setShiftFilter={setShiftFilter}
        myShiftsOnly={myShiftsOnly}
        setMyShiftsOnly={setMyShiftsOnly}
        zones={zones}
        shiftList={shiftList}
      />
      )}

      {error ? (
        <LibIuhAlert severity="error" onClose={() => setError(null)} sx={alertBorderRadiusSx}>{error}</LibIuhAlert>
      ) : null}

      <LibIuhStack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1 }}>
        <LibIuhStack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          <LibIuhIconButtonBorderBorderColor aria-label="Kỳ trước" size="small" onClick={viewMode === "month" ? () => moveMonth(-1) : goPrevWeek}><PrevIcon fontSize="small" /></LibIuhIconButtonBorderBorderColor>
          <LibIuhTypography variant="h6">{viewMode === "month" ? `Tháng ${month.getMonth() + 1}` : formatDateRange(days)}</LibIuhTypography>
          <LibIuhIconButtonBorderBorderColor aria-label="Kỳ sau" size="small" onClick={viewMode === "month" ? () => moveMonth(1) : goNextWeek}><NextIcon fontSize="small" /></LibIuhIconButtonBorderBorderColor>
        </LibIuhStack>
        <LibIuhToggleButtonGroup exclusive value={viewMode} size="small" aria-label="Chế độ hiển thị lịch"
          onChange={(_, value) => { if (value) changeView(value); }}>
          <LibIuhToggleButton value="month">Tháng</LibIuhToggleButton>
          <LibIuhToggleButton value="week">Tuần</LibIuhToggleButton>
        </LibIuhToggleButtonGroup>
      </LibIuhStack>

      <LibIuhLoadingOverlay loading={loading || !!assignmentsLoading} message="Đang tải lịch trực...">
        <ScheduleCalendar
          month={viewMode === "month" ? month : undefined}
          days={days}
          shifts={filteredShifts}
          zones={zones}
          assignments={filteredAssignmentsWithUndo}
          statusFilter={filter}
          onAdd={canCreate && (editing || !canUpdate) ? handleCellClick : undefined}
          onDelete={canDelete && (editing || !canUpdate) ? handleDeleteAssignment : undefined}
        />
      </LibIuhLoadingOverlay>

      <MyShiftPanel
        refreshKey={myShiftRefreshKey}
        onChanged={loadData}
        onOpenMap={(item) => {
          setMapAssignmentId(item.id);
          setMapZoneName(item.shift?.name ?? item.zone?.zoneName ?? "Khu vực");
          setShowCheckInMap(true);
        }}
      />

      <LibIuhDialog open={!!newAssignment} onClose={() => setNewAssignment(null)} fullWidth maxWidth="xs">
        <LibIuhDialogTitle>Thêm mới lịch</LibIuhDialogTitle>
        {newAssignment && (
          <>
            <LibIuhDialogContent dividers>
              <LibIuhStack spacing={2}>
                <LibIuhTextField label="Ngày trực" type="date" value={newAssignment.date}
                  slotProps={{ inputLabel: { shrink: true } }}
                  onChange={(event) => setNewAssignment({ ...newAssignment, date: event.target.value })} />
                <LibIuhTextField label="Ca trực" select value={newAssignment.shiftId}
                  onChange={(event) => setNewAssignment({ ...newAssignment, shiftId: event.target.value })}>
                  {shiftList.map((shift) => <LibIuhMenuItem key={shift.id} value={shift.id}>{shift.name}</LibIuhMenuItem>)}
                </LibIuhTextField>
              </LibIuhStack>
            </LibIuhDialogContent>
            <LibIuhDialogActions>
              <LibIuhButton onClick={() => setNewAssignment(null)}>Hủy</LibIuhButton>
              <LibIuhButton variant="contained" disabled={!newAssignment.date || !newAssignment.shiftId}
                onClick={() => {
                  handleCellClick(newAssignment.date, newAssignment.shiftId);
                  setNewAssignment(null);
                }}>
                Tiếp tục
              </LibIuhButton>
            </LibIuhDialogActions>
          </>
        )}
      </LibIuhDialog>
      <AssignStaffDialog
        open={!!assignDialog} date={assignDialog?.date || ""} shiftId={assignDialog?.shiftId || ""} shiftName={assignDialog?.shiftName || ""}
        shifts={shiftList} zones={zones} staff={staff}
        existingAssignments={assignments.filter((a) => a.shiftId === assignDialog?.shiftId && a.workDate === assignDialog?.date && a.status !== "cancelled")}
        dayAssignments={assignments.filter((a) => a.workDate === assignDialog?.date && a.status !== "cancelled")}
        onClose={() => setAssignDialog(null)}
        onAssigned={() => { setAssignDialog(null); loadData(); }}
      />

      <AuditLogsPanel open={showAuditLogs} onClose={() => setShowAuditLogs(false)} />
      <ManualCheckInRequestsPanel
        open={showAttendancePanel}
        onClose={() => setShowAttendancePanel(false)}
        assignments={assignments}
        canApprove={canApprove}
        canUpdate={canUpdate}
        onChanged={refreshAll}
        onFixAttendance={(assignment) => setFixTarget(assignment)}
      />
      <AdminFixAttendanceDialog
        open={Boolean(fixTarget)}
        assignment={fixTarget}
        onClose={() => setFixTarget(null)}
        onSaved={refreshAll}
      />
      <GeofenceConfigPanel open={showGeofence} onClose={() => setShowGeofence(false)} zones={zones} onUpdated={loadData} />
      <TemplateManagementPanel open={showTemplates} onClose={() => setShowTemplates(false)} zones={zones} shifts={shifts} staff={staff} onUpdated={loadData} />
      <AutoScheduleDialog
        open={auto.showAutoSchedule}
        onClose={() => { auto.setShowAutoSchedule(false); }}
        onConfirm={auto.handleAutoSchedule}
        onConfirmFinal={auto.handleAutoScheduleConfirm}
        loading={auto.autoLoading} step={auto.autoStep}
        proposals={auto.autoProposals} skippedCount={auto.autoSkipped} actualRange={auto.autoActualRange}
      />
      <DeleteWeekDialog
        open={showDeleteWeek} onClose={() => setShowDeleteWeek(false)}
        weekFrom={from} weekTo={to}
        affectedCount={assignments.filter(a => a.status !== "cancelled" && a.workDate >= from && a.workDate <= to).length}
        onDeleted={loadData}
      />

      <CopyWeekDialog
        open={showCopyWeek}
        onClose={() => setShowCopyWeek(false)}
        currentWeekFrom={from}
        currentWeekTo={to}
        onCopied={loadData}
      />

      <UndoSnackbar
        open={!!pendingDelete}
        message="Đã xóa lịch trực"
        countdown={countdown}
        onUndo={undo}
      />
      </LibIuhPageBody>
    </LibIuhStack>

  );
}
