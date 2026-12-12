export interface ScheduleStaff {
  id: string;
  fullName: string | null;
  email: string;
  role: string;
  status: string;
}

export interface LibraryZone {
  id: string;
  floor: number;
  zoneName: string;
  description: string | null;
  isActive: boolean;
}

export interface StaffShift {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  minStaff: number;
  maxStaff: number | null;
  isActive: boolean;
}

export interface StaffScheduleAssignment {
  id: string;
  staffId: string;
  shiftId: string;
  zoneId: string;
  workDate: string;
  status: string;
  assignedBy: string | null;
  note: string | null;
  shift?: StaffShift | null;
  zone?: LibraryZone | null;
  staff?: ScheduleStaff | null;
  attendance?: StaffAttendance | null;
}

export interface StaffAttendance {
  id: string;
  scheduleId: string;
  staffId: string;
  checkInAt: string | null;
  checkOutAt: string | null;
  status: string;
  method: string;
  invalidatedReason: string | null;
  deletedAt: string | null;
}

export interface ScheduleAssignmentList {
  items: StaffScheduleAssignment[];
  total: number;
}

export interface GeofenceConfig {
  id: string;
  zoneId: string;
  latitude: number;
  longitude: number;
  radiusMeters: number;
  addressHint: string | null;
  allowedWifiSsids: string[] | null;
  isActive: boolean;
  zone?: LibraryZone | null;
}

export interface ManualCheckInRequest {
  id: string;
  scheduleId: string;
  staffId: string;
  checkInAt: string | null;
  checkOutAt: string | null;
  status: string;
  method: string;
  invalidatedReason: string | null;
  deletedAt: string | null;
  schedule?: StaffScheduleAssignment | null;
  staff?: ScheduleStaff | null;
}

export interface ScheduleDataResult {
  staff: ScheduleStaff[];
  zones: LibraryZone[];
  shifts: StaffShift[];
  assignments: StaffScheduleAssignment[];
}

export interface ScheduleData {
  staff: ScheduleStaff[];
  zones: LibraryZone[];
  shifts: StaffShift[];
  assignments: StaffScheduleAssignment[];
  loading: boolean;
  assignmentsLoading?: boolean;
  error: string | null;
  weekStart: Date;
  days: Date[];
  from: string;
  to: string;
  goPrevWeek: () => void;
  goNextWeek: () => void;
  goToday: () => void;
  jumpToDate: (targetDate: Date) => void;
  loadData: () => Promise<void>;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
}

export interface ScheduleFilters {
  filter: string;
  zoneFilter: string;
  shiftFilter: string;
  staffFilter: string;
  staffSearch: string;
  myShiftsOnly: boolean;
  setFilter: (v: string) => void;
  setZoneFilter: (v: string) => void;
  setShiftFilter: (v: string) => void;
  setStaffFilter: (v: string) => void;
  setStaffSearch: (v: string) => void;
  setMyShiftsOnly: (v: boolean) => void;
  shiftList: StaffShift[];
  filteredAssignments: StaffScheduleAssignment[];
  filteredShifts: StaffShift[];
  weekStats: { total: number; active: number; staffCount: number };
}

export interface AutoScheduleState {
  showAutoSchedule: boolean;
  setShowAutoSchedule: (v: boolean) => void;
  autoStep: "select" | "preview";
  autoProposals: any[];
  autoSkipped: number;
  autoActualRange: { from: string; to: string } | null;
  autoLoading: boolean;
  handleAutoSchedule: (from: string, to: string) => Promise<void>;
  handleAutoScheduleConfirm: (selected?: any[]) => Promise<void>;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
}

export interface GeofenceArea {
  latitude: number;
  longitude: number;
  radiusMeters: number;
}

export interface GeofenceEvaluation {
  /** Vị trí nằm trong vùng cho phép (đã cộng sai số GPS) hay không. */
  allowed: boolean;
  /** Khoảng cách Haversine thực tế tới tâm geofence. */
  distanceMeters: number;
  /** Bán kính hiệu dụng dùng để đánh giá. */
  effectiveRadiusMeters: number;
  /** Số mét vượt quá bán kính (0 nếu nằm trong vùng). */
  overflowMeters: number;
}

export interface AssignmentCardProps {
  assignment: StaffScheduleAssignment;
  onDelete?: (id: string) => void;
  understaffed?: boolean;
}

export interface TimetableCellProps {
  assignments: StaffScheduleAssignment[];
  date?: string;
  shiftId?: string;
  isAdmin?: boolean;
  onCellClick?: (date: string, shiftId: string) => void;
  onDeleteAssignment?: (id: string) => void;
  shift?: StaffShift | null;
}

export interface CopyWeekDialogProps {
  open: boolean;
  onClose: () => void;
  currentWeekFrom: string; // YYYY-MM-DD (target week start - Monday)
  currentWeekTo: string;   // YYYY-MM-DD (target week end - Sunday)
  onCopied: () => void;
}

export interface DayAgendaViewProps {
  days: Date[];
  shifts: StaffShift[];
  assignments: StaffScheduleAssignment[];
  filter: string;
  isAdmin?: boolean;
  onCellClick?: (date: string, shiftId: string) => void;
  onDeleteAssignment?: (id: string) => void;
}

export interface ScheduleFilterBarProps {
  filter: string;
  setFilter: (val: string) => void;
  zoneFilter: string;
  setZoneFilter: (val: string) => void;
  shiftFilter: string;
  setShiftFilter: (val: string) => void;
  staffSearch?: string;
  setStaffSearch?: (value: string) => void;
  myShiftsOnly?: boolean;
  setMyShiftsOnly?: (value: boolean) => void;
  zones: LibraryZone[];
  shiftList: StaffShift[];
}

export interface LibraryScheduleItem {
  days: string;
  hours: string;
}

export interface LibraryScheduleData {
  schedule: LibraryScheduleItem[];
  note?: string;
}

export interface LibraryHoursCardProps {
  data: LibraryScheduleData;
}

export interface AssignStaffDialogProps {
  open: boolean;
  date: string;
  shiftId: string;
  shiftName: string;
  shifts: StaffShift[];
  zones: LibraryZone[];
  staff: ScheduleStaff[];
  existingAssignments: StaffScheduleAssignment[];
  dayAssignments: StaffScheduleAssignment[];
  onClose: () => void;
  onAssigned: () => void;
}

export interface AssignStaffDialogFormValues {
  zoneId: string;
  staffId: string;
  forceSave: boolean;
}

export interface AuditLogsPanelProps {
  open: boolean;
  onClose: () => void;
}

export interface QuickOption {
  label: string;
  sub: string;
  from: string;
  to: string;
}

export interface ProposedItem {
  staffId: string;
  shiftId: string;
  zoneId: string;
  workDate: string;
  note: string;
  staffName?: string;
  shiftName?: string;
  zoneName?: string;
}

export interface AutoScheduleDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (from: string, to: string) => void;
  onConfirmFinal: (selected: ProposedItem[]) => void;
  loading?: boolean;
  step: "select" | "preview";
  proposals: ProposedItem[];
  skippedCount: number;
  actualRange?: { from: string; to: string } | null;
}

export interface LatLng {
  lat: number;
  lng: number;
}

export interface CheckInMapInnerProps {
  center: LatLng;
  radiusMeters: number | null;
  user: LatLng | null;
  allowed: boolean;
  style?: React.CSSProperties;
}

export interface CheckInMapModalProps {
  open: boolean;
  onClose: () => void;
  assignmentId: string;
  zoneName: string;
  onSuccess: () => void;
}

export interface DeleteWeekDialogProps {
  open: boolean;
  onClose: () => void;
  weekFrom: string;
  weekTo: string;
  affectedCount?: number;
  onDeleted: () => void;
}

export interface GeofenceConfigPanelProps {
  open: boolean;
  onClose: () => void;
  zones: LibraryZone[];
  onUpdated: () => void;
}

export interface MyShiftPanelProps {
  /** Gọi sau khi check-in/out thành công để trang cha tải lại dữ liệu. */
  onChanged?: () => void;
  /** Mở bản đồ xác nhận vị trí cho ca này. */
  onOpenMap?: (item: StaffScheduleAssignment) => void;
  /** Tăng giá trị này từ trang cha để buộc panel tải lại ca trực hôm nay. */
  refreshKey?: number;
}

export interface ScheduleCalendarProps {
  month?: Date;
  days: Date[];
  shifts: StaffShift[];
  zones: LibraryZone[];
  assignments: StaffScheduleAssignment[];
  statusFilter: string;
  onAdd?: (date: string, shiftId?: string) => void;
  onDelete?: (id: string) => void;
}

export interface ScheduleManagementPanelProps {
  open: boolean;
  onClose: () => void;
  zones: LibraryZone[];
  shifts: StaffShift[];
  onUpdate: () => void;
}

export interface TemplateManagementPanelProps {
  open: boolean;
  onClose: () => void;
  zones: LibraryZone[];
  shifts: StaffShift[];
  staff: ScheduleStaff[];
  onUpdated: () => void;
}

export interface TimetableGridProps {
  days: Date[];
  shifts: StaffShift[];
  assignments: StaffScheduleAssignment[];
  filter: string;
  isAdmin?: boolean;
  onCellClick?: (date: string, shiftId: string) => void;
  onDeleteAssignment?: (id: string) => void;
}
