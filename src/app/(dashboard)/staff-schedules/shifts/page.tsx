"use client";

import { useState } from "react";
import useSWR, { useSWRConfig } from "swr";
import AddIcon from "@mui/icons-material/Add";
import api, { getErrorMessage } from "@/lib/api-client";
import { useAuth } from "@/lib/auth-context";
import { usePermission } from "@/lib/permission-context";
import type { StaffShift } from "@/lib/types";
import LibIuhDataTable, { type DataTableColumn } from "@/shared/LibIuhDataTable";
import LibIuhPageBody from "@/shared/LibIuhPageBody";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhSearchField from "@/shared/LibIuhSearchField";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import {
  LibIuhAlert, LibIuhButton, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent,
  LibIuhDialogTitle, LibIuhStack, LibIuhTextField, LibIuhTypography,
} from "@/shared/primitives";

const columns: DataTableColumn<StaffShift>[] = [
  { key: "index", label: "#", width: 79, render: (_, __, index) => index + 1 },
  { key: "name", label: "Tên ca trực", width: 250, sortable: true },
  { key: "startTime", label: "Giờ bắt đầu", sortable: true, render: (value) => value.slice(0, 5) },
  { key: "endTime", label: "Giờ kết thúc", sortable: true, render: (value) => value.slice(0, 5) },
  { key: "minStaff", label: "Số thủ thư tối thiểu", sortable: true },
];

export default function ScheduleShiftsPage() {
  const { user } = useAuth();
  const { can } = usePermission();
  const canManage = user?.role === "admin" || (!!user && can("schedules", "update"));
  const { mutate: mutateCache } = useSWRConfig();
  const { data: shifts, isLoading, error: loadError, mutate } = useSWR(
    canManage ? "schedule:shifts" : null,
    async () => (await api.getScheduleShifts()).filter((shift) => shift.isActive),
  );
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [showCreate, setShowCreate] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<StaffShift | null>(null);
  const [name, setName] = useState("");
  const [startTime, setStartTime] = useState("07:30");
  const [endTime, setEndTime] = useState("11:30");
  const [minStaff, setMinStaff] = useState("1");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  if (!canManage) {
    return <LibIuhEmptyState title="Không có quyền quản lý ca trực" />;
  }

  const keyword = query.trim().toLocaleLowerCase("vi-VN");
  const rows = (shifts ?? []).filter((shift) =>
    `${shift.name} ${shift.startTime.slice(0, 5)} ${shift.endTime.slice(0, 5)}`.toLocaleLowerCase("vi-VN").includes(keyword),
  );

  const save = async (operation: () => Promise<unknown>) => {
    setSaving(true);
    setError("");
    try {
      await operation();
      setShowCreate(false);
      setDeleteTarget(null);
      setPage(0);
      await mutate();
      await mutateCache((key) => Array.isArray(key) && key[0] === "schedule:assignments");
    } catch (cause) {
      setError(getErrorMessage(cause) || "Không thể lưu thay đổi");
    } finally {
      setSaving(false);
    }
  };

  const createShift = () => save(() => api.createScheduleShift({
    name: name.trim(),
    startTime,
    endTime,
    minStaff: Number(minStaff),
  }));
  const validStaffCount = minStaff !== "" && Number.isInteger(Number(minStaff)) && Number(minStaff) >= 1;

  return (
    <LibIuhStack spacing={2.5}>
      <LibIuhPageHeader
        title="Danh sách ca trực"
        breadcrumbLabel="Danh sách ca trực"
        breadcrumbLabels={{ "/staff-schedules": "Lịch trực", "staff-schedules": "Lịch trực" }}
        backHref="/staff-schedules"
        actions={<>
          <LibIuhButton variant="contained" startIcon={<AddIcon />} onClick={() => {
            setName("");
            setStartTime("07:30");
            setEndTime("11:30");
            setMinStaff("1");
            setError("");
            setShowCreate(true);
          }}>Thêm mới ca trực</LibIuhButton>
        </>}
      />
      <LibIuhPageBody>
        <LibIuhSearchField value={query} onChange={(value) => { setQuery(value); setPage(0); }}
          placeholder="Tìm theo tên ca hoặc giờ trực" />
        {loadError && <LibIuhAlert severity="error" action={<LibIuhButton onClick={() => void mutate()}>Thử lại</LibIuhButton>}>
          {getErrorMessage(loadError)}
        </LibIuhAlert>}
        <LibIuhDataTable
          columns={columns} rows={rows} getRowId={(shift) => shift.id}
          loading={isLoading} emptyTitle="Không tìm thấy ca trực"
          page={page} rowsPerPage={pageSize} totalCount={rows.length}
          onPageChange={setPage} onRowsPerPageChange={(size) => { setPageSize(size); setPage(0); }}
          rowActions={(shift) => [
            { key: "delete", label: "Xóa", danger: true, onClick: () => { setError(""); setDeleteTarget(shift); } },
          ]}
        />
      </LibIuhPageBody>

      <LibIuhDialog open={showCreate} onClose={() => !saving && setShowCreate(false)} fullWidth maxWidth="sm">
        <LibIuhDialogTitle>Thêm mới ca trực</LibIuhDialogTitle>
        <LibIuhDialogContent dividers>
          <LibIuhStack spacing={2}>
            {error && <LibIuhAlert severity="error">{error}</LibIuhAlert>}
            <LibIuhTextField autoFocus required label="Tên ca trực" value={name} onChange={(event) => setName(event.target.value)} />
            <LibIuhStack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <LibIuhTextField fullWidth required label="Giờ bắt đầu" type="time" value={startTime}
                slotProps={{ inputLabel: { shrink: true } }} onChange={(event) => setStartTime(event.target.value)} />
              <LibIuhTextField fullWidth required label="Giờ kết thúc" type="time" value={endTime}
                slotProps={{ inputLabel: { shrink: true } }} onChange={(event) => setEndTime(event.target.value)} />
            </LibIuhStack>
            <LibIuhTextField required label="Số thủ thư tối thiểu" type="number" value={minStaff}
              onChange={(event) => setMinStaff(event.target.value)} slotProps={{ htmlInput: { min: 1, step: 1 } }} />
          </LibIuhStack>
        </LibIuhDialogContent>
        <LibIuhDialogActions>
          <LibIuhButton onClick={() => setShowCreate(false)} disabled={saving}>Hủy</LibIuhButton>
          <LibIuhButton variant="contained" onClick={createShift} disabled={saving || !name.trim() || !startTime || !endTime || startTime === endTime || !validStaffCount}>Lưu</LibIuhButton>
        </LibIuhDialogActions>
      </LibIuhDialog>

      <LibIuhDialog open={!!deleteTarget} onClose={() => !saving && setDeleteTarget(null)} fullWidth maxWidth="xs">
        <LibIuhDialogTitle>Xóa ca trực?</LibIuhDialogTitle>
        <LibIuhDialogContent dividers>
          {error && <LibIuhAlert severity="error">{error}</LibIuhAlert>}
          <LibIuhTypography>Bạn muốn xóa ca trực {deleteTarget?.name}? Các phân công liên quan có thể bị ảnh hưởng.</LibIuhTypography>
        </LibIuhDialogContent>
        <LibIuhDialogActions>
          <LibIuhButton onClick={() => setDeleteTarget(null)} disabled={saving}>Hủy</LibIuhButton>
          <LibIuhButton color="error" variant="contained" disabled={saving}
            onClick={() => { if (deleteTarget) void save(() => api.deleteScheduleShift(deleteTarget.id)); }}>Xóa</LibIuhButton>
        </LibIuhDialogActions>
      </LibIuhDialog>
    </LibIuhStack>
  );
}
