"use client";

import Link from "next/link";
import { useState } from "react";
import useSWR, { useSWRConfig } from "swr";
import AddIcon from "@mui/icons-material/Add";
import ScheduleIcon from "@mui/icons-material/ScheduleOutlined";
import api, { getErrorMessage } from "@/lib/api-client";
import { useAuth } from "@/lib/auth-context";
import { usePermission } from "@/lib/permission-context";
import type { LibraryZone } from "@/lib/types";
import LibIuhDataTable, { type DataTableColumn } from "@/shared/LibIuhDataTable";
import LibIuhPageBody from "@/shared/LibIuhPageBody";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhSearchField from "@/shared/LibIuhSearchField";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import {
  LibIuhAlert, LibIuhButton, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent,
  LibIuhDialogTitle, LibIuhStack, LibIuhTextField, LibIuhTypography,
} from "@/shared/primitives";

const columns: DataTableColumn<LibraryZone>[] = [
  { key: "index", label: "#", width: 79, render: (_, __, index) => index + 1 },
  { key: "zoneName", label: "Tên khu vực", width: 250, sortable: true },
  { key: "description", label: "Ghi chú", sortable: true, render: (value) => value || "" },
];

export default function ScheduleZonesPage() {
  const { user } = useAuth();
  const { can } = usePermission();
  const canManage = user?.role === "admin" || (!!user && can("schedules", "update"));
  const { mutate: mutateCache } = useSWRConfig();
  const { data: zones, isLoading, error: loadError, mutate } = useSWR(
    canManage ? "schedule:zones" : null,
    async () => (await api.getScheduleZones()).filter((zone) => zone.isActive),
  );
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [showCreate, setShowCreate] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<LibraryZone | null>(null);
  const [name, setName] = useState("");
  const [floor, setFloor] = useState("1");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  if (!canManage) {
    return <LibIuhEmptyState title="Không có quyền quản lý khu vực" />;
  }

  const keyword = query.trim().toLocaleLowerCase("vi-VN");
  const rows = (zones ?? []).filter((zone) =>
    `${zone.zoneName} ${zone.description ?? ""}`.toLocaleLowerCase("vi-VN").includes(keyword),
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

  const createZone = () => save(() => api.createScheduleZone({
    zoneName: name.trim(),
    floor: Number(floor),
    description: description.trim() || null,
  }));
  const validFloor = floor !== "" && Number.isInteger(Number(floor)) && Number(floor) >= 1;

  return (
    <LibIuhStack spacing={2.5}>
      <LibIuhPageHeader
        title="Danh sách khu vực"
        breadcrumbLabel="Danh sách khu vực"
        breadcrumbLabels={{ "/staff-schedules": "Lịch trực", "staff-schedules": "Lịch trực" }}
        backHref="/staff-schedules"
        actions={<>
          <LibIuhButton component={Link} href="/staff-schedules/shifts" variant="outlined" startIcon={<ScheduleIcon />}>Ca trực</LibIuhButton>
          <LibIuhButton variant="contained" startIcon={<AddIcon />} onClick={() => {
            setName(""); setFloor("1"); setDescription(""); setError(""); setShowCreate(true);
          }}>Thêm mới khu vực</LibIuhButton>
        </>}
      />
      <LibIuhPageBody>
        <LibIuhSearchField value={query} onChange={(value) => { setQuery(value); setPage(0); }}
          placeholder="Tìm kiếm theo tên hoặc từ khóa" />
        {loadError && <LibIuhAlert severity="error" action={<LibIuhButton onClick={() => void mutate()}>Thử lại</LibIuhButton>}>
          {getErrorMessage(loadError)}
        </LibIuhAlert>}
        <LibIuhDataTable
          columns={columns} rows={rows} getRowId={(zone) => zone.id}
          loading={isLoading} emptyTitle="Không tìm thấy khu vực"
          page={page} rowsPerPage={pageSize} totalCount={rows.length}
          onPageChange={setPage} onRowsPerPageChange={(size) => { setPageSize(size); setPage(0); }}
          rowActions={(zone) => [
            { key: "delete", label: "Xóa", danger: true, onClick: () => { setError(""); setDeleteTarget(zone); } },
          ]}
        />
      </LibIuhPageBody>

      <LibIuhDialog open={showCreate} onClose={() => !saving && setShowCreate(false)} fullWidth maxWidth="sm">
        <LibIuhDialogTitle>Thêm mới khu vực</LibIuhDialogTitle>
        <LibIuhDialogContent dividers>
          <LibIuhStack spacing={2}>
            {error && <LibIuhAlert severity="error">{error}</LibIuhAlert>}
            <LibIuhTextField autoFocus required label="Tên khu vực" value={name} onChange={(event) => setName(event.target.value)} />
            <LibIuhTextField required label="Tầng" type="number" value={floor} onChange={(event) => setFloor(event.target.value)}
              slotProps={{ htmlInput: { min: 1, step: 1 } }} />
            <LibIuhTextField label="Ghi chú" multiline minRows={2} value={description} onChange={(event) => setDescription(event.target.value)} />
          </LibIuhStack>
        </LibIuhDialogContent>
        <LibIuhDialogActions>
          <LibIuhButton onClick={() => setShowCreate(false)} disabled={saving}>Hủy</LibIuhButton>
          <LibIuhButton variant="contained" onClick={createZone} disabled={saving || !name.trim() || !validFloor}>Lưu</LibIuhButton>
        </LibIuhDialogActions>
      </LibIuhDialog>

      <LibIuhDialog open={!!deleteTarget} onClose={() => !saving && setDeleteTarget(null)} fullWidth maxWidth="xs">
        <LibIuhDialogTitle>Xóa khu vực?</LibIuhDialogTitle>
        <LibIuhDialogContent dividers>
          {error && <LibIuhAlert severity="error">{error}</LibIuhAlert>}
          <LibIuhTypography>Bạn muốn xóa khu vực {deleteTarget?.zoneName}? Các phân công liên quan có thể bị ảnh hưởng.</LibIuhTypography>
        </LibIuhDialogContent>
        <LibIuhDialogActions>
          <LibIuhButton onClick={() => setDeleteTarget(null)} disabled={saving}>Hủy</LibIuhButton>
          <LibIuhButton color="error" variant="contained" disabled={saving}
            onClick={() => { if (deleteTarget) void save(() => api.deleteScheduleZone(deleteTarget.id)); }}>Xóa</LibIuhButton>
        </LibIuhDialogActions>
      </LibIuhDialog>
    </LibIuhStack>
  );
}
