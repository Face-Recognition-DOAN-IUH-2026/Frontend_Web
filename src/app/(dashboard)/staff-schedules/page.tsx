"use client";
import LibIuhPageBody from "@/shared/LibIuhPageBody";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhBox, LibIuhButton, LibIuhDivider, LibIuhIconButton, LibIuhMenuItem, LibIuhPaper, LibIuhStack, LibIuhTextField, LibIuhToggleButton, LibIuhToggleButtonGroup, LibIuhTooltip, LibIuhTypography } from "@/shared/primitives";
import { useState, useMemo } from "react";
import { LibIuhAlert as Alert, LibIuhBox as Box, LibIuhButton as Button, LibIuhDivider as Divider, LibIuhIconButton as IconButton, LibIuhMenuItem as MenuItem, LibIuhPaper as Paper, LibIuhStack as Stack, LibIuhTextField as TextField, LibIuhToggleButton as ToggleButton, LibIuhToggleButtonGroup as ToggleButtonGroup, LibIuhTooltip as Tooltip, LibIuhTypography as Typography } from "@/shared/primitives";
import PrevIcon from "@mui/icons-material/ArrowBack";
import NextIcon from "@mui/icons-material/ArrowForward";
import TodayIcon from "@mui/icons-material/TodayOutlined";
import PrintIcon from "@mui/icons-material/PrintOutlined";
import ActiveIcon from "@mui/icons-material/CheckCircleOutlined";
import TotalIcon from "@mui/icons-material/AssignmentOutlined";
import StaffIcon from "@mui/icons-material/PersonOutlined";
import MapIcon from "@mui/icons-material/PinDropOutlined";
import HistoryIcon from "@mui/icons-material/HistoryOutlined";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesomeOutlined";
import SettingsIcon from "@mui/icons-material/SettingsOutlined";
import ScheduleOutlined from "@mui/icons-material/ScheduleOutlined";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import ViewModuleRoundedIcon from "@mui/icons-material/ViewModuleRounded";
import ViewAgendaRoundedIcon from "@mui/icons-material/ViewAgendaRounded";
import { useAuth } from "@/lib/auth-context";
import { usePermission } from "@/lib/permission-context";
import { staggerSx } from "@/lib/useStaggeredAnimation";
import { useScheduleData, formatDateRange } from "@/hooks/useScheduleData";
import { useScheduleFilters } from "@/hooks/useScheduleFilters";
import { useAutoSchedule } from "@/hooks/useAutoSchedule";
import api, { getErrorMessage } from "@/lib/api-client";
import type { StaffScheduleAssignment } from "@/lib/types";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhStatCard from "@/shared/LibIuhStatCard";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import LibIuhLoadingOverlay from "@/shared/LibIuhLoadingOverlay";
import TimetableGrid from "@/app/(dashboard)/_components/staff-schedule/TimetableGrid";
import TimetableLegend from "@/app/(dashboard)/_components/staff-schedule/TimetableLegend";
import DayAgendaView from "@/app/(dashboard)/_components/staff-schedule/DayAgendaView";
import CopyWeekDialog from "@/app/(dashboard)/_components/staff-schedule/CopyWeekDialog";
import AssignStaffDialog from "@/app/(dashboard)/_components/staff-schedule/AssignStaffDialog";
import ScheduleManagementPanel from "@/app/(dashboard)/_components/staff-schedule/ScheduleManagementPanel";
import AutoScheduleDialog from "@/app/(dashboard)/_components/staff-schedule/AutoScheduleDialog";
import AuditLogsPanel from "@/app/(dashboard)/_components/staff-schedule/AuditLogsPanel";
import GeofenceConfigPanel from "@/app/(dashboard)/_components/staff-schedule/GeofenceConfigPanel";
import TemplateManagementPanel from "@/app/(dashboard)/_components/staff-schedule/TemplateManagementPanel";
import DeleteWeekDialog from "@/app/(dashboard)/_components/staff-schedule/DeleteWeekDialog";
import MyShiftPanel from "@/app/(dashboard)/_components/staff-schedule/MyShiftPanel";
import CheckInMapModal from "@/app/(dashboard)/_components/staff-schedule/CheckInMapModal";
import ScheduleFilterBar from "@/app/(dashboard)/_components/staff-schedule/ScheduleFilterBar";
import UndoSnackbar from "@/app/_components/UndoSnackbar";
import useUndo from "@/lib/hooks/useUndo";
import { useToast } from "@/lib/toast-context";
import { styled } from "@mui/material/styles";

const iconButtonColorBorderSx = { color: LIB_IUH_COLORS.warning, border: "1px solid rgba(212,175,55,0.4)", "&:hover": { bgcolor: "rgba(212,175,55,0.1)" } } as const;
const iconButtonColorBorderSx2 = { color: LIB_IUH_LEGACY_COLORS["#D97706"], border: "1px solid rgba(217,119,6,0.3)", "&:hover": { bgcolor: "rgba(217,119,6,0.1)" } } as const;
const iconButtonColorBorderSx3 = { color: LIB_IUH_LEGACY_COLORS["#EF4444"], border: "1px solid rgba(239,68,68,0.35)", "&:hover": { bgcolor: "rgba(239,68,68,0.1)" } } as const;

const scheduleOutlinedFontSizeSx = { fontSize: 32 } as const;
const iconButtonBorderBorderColorSx = { border: "1px solid", borderColor: "divider", color: "text.secondary", "&:hover": { bgcolor: "action.hover", color: "primary.main" } } as const;
const LibIuhIconButtonBorderBorderColor = styled(LibIuhIconButton)(({ theme }) => theme.unstable_sx(iconButtonBorderBorderColorSx)) as typeof LibIuhIconButton;
const todayIconFontSizeSx = { fontSize: 16 } as const;
const boxLayoutSx = { display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: 2 } as const;
const alertBorderRadiusSx = { borderRadius: 2 } as const;
const boxPxPtSx = { px: 2.5, pt: 2, pb: 1.5 } as const;
const typographyH6FontWeightSx = { fontWeight: 800 } as const;
const dividerBorderColorSx = { borderColor: "divider" } as const;
const boxWidthSx = { width: "100%" } as const;

const STAT_GRADIENT = {
  total: `linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_COLORS.textSecondary} 100%)`,
  active: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#059669"]} 0%, ${LIB_IUH_LEGACY_COLORS["#047857"]} 100%)`,
  staff: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#3B82F6"]} 0%, ${LIB_IUH_LEGACY_COLORS["#1D4ED8"]} 100%)`,
};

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
  const canManage = isAdmin || canCreate || canUpdate || canDelete;

  const {
    staff, zones, shifts, assignments, loading, assignmentsLoading, error, setError,
    weekStart, days, from, to,
    goPrevWeek, goNextWeek, goToday, jumpToDate, loadData,
  } = useScheduleData(canManage);

  const {
    filter, zoneFilter, shiftFilter, staffSearch, myShiftsOnly,
    setFilter, setZoneFilter, setShiftFilter, setStaffSearch, setMyShiftsOnly,
    shiftList, filteredAssignments, filteredShifts, weekStats,
  } = useScheduleFilters(assignments, shifts, staff, zones, user?.id);

  const auto = useAutoSchedule(loadData, setError);

  const [viewMode, setViewMode] = useState<"grid" | "agenda">("grid");
  const [showCopyWeek, setShowCopyWeek] = useState(false);
  const [showManagement, setShowManagement] = useState(false);
  const [assignDialog, setAssignDialog] = useState<{ date: string; shiftId: string; shiftName: string } | null>(null);
  const [showAuditLogs, setShowAuditLogs] = useState(false);
  const [showGeofence, setShowGeofence] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [showDeleteWeek, setShowDeleteWeek] = useState(false);
  const [showCheckInMap, setShowCheckInMap] = useState(false);
  const [mapAssignmentId, setMapAssignmentId] = useState<string | null>(null);
  const [mapZoneName, setMapZoneName] = useState("");  const handleCellClick = (date: string, shiftId: string) => {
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

  const isCurrentWeek = from === (() => { const d = new Date(); const day = d.getDay() || 7; d.setDate(d.getDate() - day + 1); return d; })().toISOString().slice(0, 10);

  const headerActions = (
    <>
      <LibIuhTooltip title="Tuần trước">
        <LibIuhIconButtonBorderBorderColor onClick={goPrevWeek} size="small">
          <PrevIcon fontSize="small" />
        </LibIuhIconButtonBorderBorderColor>
      </LibIuhTooltip>
      <LibIuhButton onClick={goToday} size="small" variant={isCurrentWeek ? "contained" : "outlined"} startIcon={<TodayIcon sx={todayIconFontSizeSx} />}
        sx={{ borderRadius: 2, fontWeight: 700, fontSize: "0.75rem",
          ...(isCurrentWeek
            ? { bgcolor: "primary.main", "&:hover": { bgcolor: "primary.dark" } }
            : { color: "text.secondary", borderColor: "divider", "&:hover": { borderColor: "primary.main", color: "primary.main" } }
          ),
        }}
      >
        Hôm nay
      </LibIuhButton>
      <LibIuhTooltip title="Tuần sau">
        <LibIuhIconButtonBorderBorderColor onClick={goNextWeek} size="small">
          <NextIcon fontSize="small" />
        </LibIuhIconButtonBorderBorderColor>
      </LibIuhTooltip>
      {canCreate && (
        <LibIuhTooltip title="Gợi ý lịch tự động">
          <LibIuhIconButton onClick={() => auto.setShowAutoSchedule(true)} size="small" sx={iconButtonColorBorderSx}>
            <AutoAwesomeIcon fontSize="small" />
          </LibIuhIconButton>
        </LibIuhTooltip>
      )}
      {(isAdmin || canUpdate) && (
        <LibIuhTooltip title="Quản lý ca/khu vực">
          <LibIuhIconButtonBorderBorderColor onClick={() => setShowManagement(true)} size="small">
            <SettingsIcon fontSize="small" />
          </LibIuhIconButtonBorderBorderColor>
        </LibIuhTooltip>
      )}
      {(isAdmin || canCreate) && (
        <LibIuhTooltip title="Mẫu lịch">
          <LibIuhIconButtonBorderBorderColor onClick={() => setShowTemplates(true)} size="small">
            <TotalIcon fontSize="small" />
          </LibIuhIconButtonBorderBorderColor>
        </LibIuhTooltip>
      )}
      {(isAdmin || canUpdate) && (
        <LibIuhTooltip title="Geofence">
          <LibIuhIconButton onClick={() => setShowGeofence(true)} size="small" sx={iconButtonColorBorderSx2}>
            <MapIcon fontSize="small" />
          </LibIuhIconButton>
        </LibIuhTooltip>
      )}
      {canManage && (
        <LibIuhTooltip title="Nhật ký">
          <LibIuhIconButtonBorderBorderColor onClick={() => setShowAuditLogs(true)} size="small">
            <HistoryIcon fontSize="small" />
          </LibIuhIconButtonBorderBorderColor>
        </LibIuhTooltip>
      )}
      {canDelete && (
        <LibIuhTooltip title="Xóa lịch tuần này">
          <LibIuhIconButton
            onClick={() => setShowDeleteWeek(true)}
            size="small"
            sx={iconButtonColorBorderSx3}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={18} height={18}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </LibIuhIconButton>
        </LibIuhTooltip>
      )}
      <LibIuhTooltip title="In lịch">
        <LibIuhIconButtonBorderBorderColor onClick={() => window.print()} size="small">
          <PrintIcon fontSize="small" />
        </LibIuhIconButtonBorderBorderColor>
      </LibIuhTooltip>
    </>
  );

  return (
    <LibIuhStack spacing={3}>
      <LibIuhPageHeader
        title="Lịch trực theo tuần"
        subtitle={formatDateRange(days)}
        icon={ScheduleOutlined}
        onRefresh={loadData}
        actions={headerActions}
      />
<LibIuhPageBody>

      <MyShiftPanel
        onChanged={canManage ? loadData : undefined}
        onOpenMap={(item) => {
          setMapAssignmentId(item.id);
          setMapZoneName(item.shift?.name ?? item.zone?.zoneName ?? "Khu vực");
          setShowCheckInMap(true);
        }}
      />

      {mapAssignmentId && (
        <CheckInMapModal open={showCheckInMap} onClose={() => setShowCheckInMap(false)} assignmentId={mapAssignmentId} zoneName={mapZoneName} onSuccess={loadData} />
      )}

      <LibIuhBox sx={boxLayoutSx}>
        {[
          { key: "total", label: "Tổng ca tuần", value: weekStats.total, icon: TotalIcon, gradient: STAT_GRADIENT.total, pct: 100 },
          { key: "active", label: "Đang trực", value: weekStats.active, icon: ActiveIcon, gradient: STAT_GRADIENT.active, pct: weekStats.total ? (weekStats.active / weekStats.total) * 100 : 0 },
          { key: "staff", label: "Nhân viên", value: weekStats.staffCount, icon: StaffIcon, gradient: STAT_GRADIENT.staff, pct: 100 },
        ].map((s, idx) => (
          <LibIuhStatCard key={s.key} label={s.label} value={s.value} icon={s.icon} gradient={s.gradient} pct={s.pct} index={idx} />
        ))}
      </LibIuhBox>

      <ScheduleFilterBar
        filter={filter}
        setFilter={setFilter}
        zoneFilter={zoneFilter}
        setZoneFilter={setZoneFilter}
        shiftFilter={shiftFilter}
        setShiftFilter={setShiftFilter}
        staffSearch={staffSearch}
        setStaffSearch={setStaffSearch}
        myShiftsOnly={myShiftsOnly}
        setMyShiftsOnly={setMyShiftsOnly}
        zones={zones}
        shiftList={shiftList}
      />

      {error ? (
        <LibIuhAlert severity="error" onClose={() => setError(null)} sx={alertBorderRadiusSx}>{error}</LibIuhAlert>
      ) : null}

      <LibIuhLoadingOverlay loading={loading} message="Đang tải lịch trực...">
        <LibIuhPaper
          variant="outlined"
          sx={{
            borderRadius: 1,
            bgcolor: "background.paper",
            borderColor: "divider",
            overflow: "hidden",
            height: "auto",
            display: "block",
            boxShadow: (theme) =>
              theme.palette.mode === "dark"
                ? "0 4px 20px rgba(0, 0, 0, 0.25)"
                : "0 2px 10px rgba(0, 0, 0, 0.03)",
          }}
        >
          <Box sx={boxPxPtSx}>
            <Typography variant="h6" sx={typographyH6FontWeightSx}>
              Bảng phân công trực theo tuần
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {formatDateRange(days)}
            </Typography>
          </Box>
          <Divider sx={dividerBorderColorSx} />
          <Box sx={boxWidthSx}>
            <TimetableGrid
              days={days} shifts={filteredShifts} assignments={filteredAssignmentsWithUndo}
              filter={filter} isAdmin={canManage}
              onCellClick={canCreate ? handleCellClick : undefined}
              onDeleteAssignment={canDelete ? handleDeleteAssignment : undefined}
            />
          </Box>
          <Divider sx={dividerBorderColorSx} />
          <Box sx={{ p: { xs: 1.5, sm: 2 }, bgcolor: (theme) => theme.palette.mode === "dark" ? "rgba(15, 23, 42, 0.4)" : "rgba(248, 250, 252, 0.6)" }}>
            <TimetableLegend />
          </Box>
        </LibIuhPaper>
      </LibIuhLoadingOverlay>

      <AssignStaffDialog
        open={!!assignDialog} date={assignDialog?.date || ""} shiftId={assignDialog?.shiftId || ""} shiftName={assignDialog?.shiftName || ""}
        shifts={shiftList} zones={zones} staff={staff}
        existingAssignments={assignments.filter((a) => a.shiftId === assignDialog?.shiftId && a.workDate === assignDialog?.date && a.status !== "cancelled")}
        dayAssignments={assignments.filter((a) => a.workDate === assignDialog?.date && a.status !== "cancelled")}
        onClose={() => setAssignDialog(null)}
        onAssigned={() => { setAssignDialog(null); loadData(); }}
      />

      <ScheduleManagementPanel open={showManagement} onClose={() => setShowManagement(false)} zones={zones} shifts={shiftList} onUpdate={loadData} />
      <AuditLogsPanel open={showAuditLogs} onClose={() => setShowAuditLogs(false)} />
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
