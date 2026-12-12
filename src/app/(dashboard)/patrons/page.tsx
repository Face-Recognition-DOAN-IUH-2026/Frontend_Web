"use client";
import type { LibIuhFilterOption } from "@/interface/Inavigation";
import type { PatronCreate, PatronPublic, PatronUpdate } from "@/interface/Ipatrons";
import LibIuhFilterTabs from "@/shared/LibIuhFilterTabs";
import LibIuhMoreActions from "@/shared/LibIuhMoreActions";
import LibIuhSearchField from "@/shared/LibIuhSearchField";
import FileDownloadIcon from "@mui/icons-material/FileDownloadOutlined";
import FileUploadIcon from "@mui/icons-material/FileUploadOutlined";
import LibIuhPageBody from "@/shared/LibIuhPageBody";
import { collectTablePages } from "@/lib/table-collections";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhChip, LibIuhCircularProgress, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogTitle, LibIuhDrawer, LibIuhIconButton, LibIuhMenuItem, LibIuhStack, LibIuhTextField, LibIuhTooltip, LibIuhTypography, LibIuhBoldText, LibIuhCenteredStack, LibIuhMonospaceText, LibIuhSemiboldText } from "@/shared/primitives";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/DeleteOutlined";
import EditIcon from "@mui/icons-material/EditOutlined";
import PeopleIcon from "@mui/icons-material/PeopleOutlined";
import PersonAddOutlinedIcon from "@mui/icons-material/PersonAddOutlined";
import UpdateIcon from "@mui/icons-material/UpdateOutlined";
import api, { getErrorMessage } from "@/lib/api-client";
import { usePermission, getPermissionDeniedReason } from "@/lib/permission-context";
import { initials } from "@/lib/utils";
import { useToast } from "@/lib/toast-context";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import LibIuhLoadingOverlay from "@/shared/LibIuhLoadingOverlay";
import LibIuhConfirmDialog from "@/shared/LibIuhConfirmDialog";
import PatronListView from "@/app/(dashboard)/_components/ui/PatronListView";
import PatronImportWizard from "@/app/(dashboard)/_components/ui/PatronImportWizard";
import CreatePatronDialog from "@/app/(dashboard)/_components/ui/CreatePatronDialog";
import { LibIuhOtpPinInput } from "@/shared";

const buttonContainedBgcolorFontWeightSx = {
  bgcolor: LIB_IUH_COLORS.primary,
  fontWeight: 700,
  borderRadius: 2,
  textTransform: "none",
  boxShadow: "0 2px 8px rgba(48, 79, 254, 0.25)",
  "&:hover": { bgcolor: LIB_IUH_COLORS.primaryDark },
} as const;

const peopleIconFontSizeSx = { fontSize: 32 } as const;
const boxWidthDisplaySx = { width: { xs: "100vw", sm: 440 }, display: "flex", flexDirection: "column", height: "100%" } as const;
const stackAlignItemsJustifyContentSx = { alignItems: "center", justifyContent: "space-between", px: 2.5, py: 2, borderBottom: 1, borderColor: "divider" } as const;
const stackFlexOverflowSx = { flex: 1, overflow: "auto", px: 2.5, py: 2.5 } as const;
const stackPxPySx = { px: 2.5, py: 2, borderTop: 1, borderColor: "divider" } as const;

export type FilterValue = "all" | "active" | "inactive" | "suspended" | "expired" | "has_face" | "no_face" | "deleted";

const STAT_GRADIENT = {
  total: `linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_COLORS.textSecondary} 100%)`,
  active: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#059669"]} 0%, ${LIB_IUH_LEGACY_COLORS["#047857"]} 100%)`,
  expired: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#D97706"]} 0%, ${LIB_IUH_LEGACY_COLORS["#B45309"]} 100%)`,
  face: `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_COLORS.primaryDark} 100%)`,
};

export default function PatronsPage() {
  const router = useRouter();
  const { can, loading: permLoading } = usePermission();
  const { toast } = useToast();
  const canReadPatron = can("patrons", "read");
  const canCreatePatron = can("patrons", "create");
  const canUpdatePatron = can("patrons", "update");
  const canDeletePatron = can("patrons", "delete");

  const [patrons, setPatrons] = useState<PatronPublic[]>([]);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [filter, setFilter] = useState<FilterValue>("all");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 350);
    return () => clearTimeout(timer);
  }, [query]);

  const [showImport, setShowImport] = useState(false);
  const [showCreate, setShowCreate] = useState(false);

  const [editTarget, setEditTarget] = useState<PatronPublic | null>(null);
  const [editForm, setEditForm] = useState<PatronUpdate>({});
  const [editSaving, setEditSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<PatronPublic | null>(null);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");

  const [restoreTarget, setRestoreTarget] = useState<PatronPublic | null>(null);
  const [restoreConfirmText, setRestoreConfirmText] = useState("");

  const [renewTarget, setRenewTarget] = useState<PatronPublic | null>(null);
  const [renewMonths, setRenewMonths] = useState(12);

  const [suspendTarget, setSuspendTarget] = useState<PatronPublic | null>(null);
  const [suspendReason, setSuspendReason] = useState("");
  const [suspendSaving, setSuspendSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { items } = await collectTablePages((skip, limit) => api.searchPatrons(debouncedQuery || undefined, undefined, skip, limit));
      setPatrons(items);
    } catch (err) {
      const msg = getErrorMessage(err) || "Không thể tải danh sách độc giả";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, [debouncedQuery, toast]);

  useEffect(() => {
    if (permLoading || !canReadPatron) return;
    load();
  }, [load, permLoading, canReadPatron]);

  const { filtered, filterOptions } = useMemo(() => {
    const now = new Date();
    const groups: Record<FilterValue, PatronPublic[]> = {
      all: patrons,
      active: patrons.filter((patron) => patron.status === "active"),
      inactive: patrons.filter((patron) => patron.status === "inactive"),
      suspended: patrons.filter((patron) => patron.status === "suspended"),
      expired: patrons.filter((patron) => !!patron.membership_expiry && new Date(patron.membership_expiry) < now),
      has_face: patrons.filter((patron) => patron.has_face),
      no_face: patrons.filter((patron) => !patron.has_face),
      deleted: patrons.filter((patron) => patron.status === "deleted"),
    };
    const options: LibIuhFilterOption<FilterValue>[] = [
      { value: "all", label: "Tất cả" },
      { value: "active", label: "Hoạt động", tone: "success" },
      { value: "inactive", label: "Tạm khóa", tone: "warning" },
      { value: "suspended", label: "Bị khóa thẻ", tone: "error" },
      { value: "expired", label: "Hết hạn", tone: "warning" },
      { value: "has_face", label: "Có khuôn mặt", tone: "success" },
      { value: "no_face", label: "Chưa có khuôn mặt", tone: "warning" },
      { value: "deleted", label: "Đã xóa", tone: "error" },
    ];
    return {
      filtered: groups[filter],
      filterOptions: options.map((option) => ({ ...option, count: groups[option.value].length })),
    };
  }, [patrons, filter]);

  const openEdit = (patron: PatronPublic) => {
    setEditTarget(patron);
    setEditForm({
      full_name: patron.full_name,
      class_name: patron.class_name || undefined,
      identity_number: patron.identity_number || undefined,
      email: patron.email || undefined,
      phone: patron.phone || undefined,
      membership_expiry: patron.membership_expiry,
      status: patron.status,
      course: patron.course || undefined,
      permanent_address: patron.permanent_address || undefined,
    });
  };

  const handleEdit = async () => {
    if (!editTarget) return;
    setEditSaving(true);
    try {
      await api.updatePatron(editTarget.id, editForm);
      setEditTarget(null);
      setEditForm({});
      await load();
      toast.success("Đã cập nhật độc giả");
    } catch (err) {
      toast.error(getErrorMessage(err) || "Cập nhật thất bại");
    } finally {
      setEditSaving(false);
    }
  };

  const handleDownloadTemplate = async () => {
    try {
      const blob = await api.downloadPatronTemplate();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "patron_import_template.xlsx";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      toast.success("Đã tải xuống biểu mẫu Excel.");
    } catch (err) {
      toast.error(getErrorMessage(err) || "Không thể tải biểu mẫu Excel");
    }
  };

  const handleRenew = async () => {
    if (!renewTarget) return;
    const next = new Date(renewTarget.membership_expiry);
    if (next < new Date()) next.setTime(Date.now());
    next.setMonth(next.getMonth() + renewMonths);
    try {
      await api.updatePatron(renewTarget.id, { membership_expiry: next.toISOString().split("T")[0] });
      setRenewTarget(null);
      setRenewMonths(12);
      await load();
      toast.success(`Đã gia hạn thẻ ${renewTarget.full_name} ${renewMonths} tháng`);
    } catch (err) {
      toast.error(getErrorMessage(err) || "Gia hạn thất bại");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget || deleteConfirmText !== "XÓA") return;
    const target = deleteTarget;
    setDeleteTarget(null);
    setDeleteConfirmText("");
    setPatrons((prev) => prev.filter((p) => p.id !== target.id));
    try {
      await api.deletePatron(target.id);
      toast.success(`Đã xóa độc giả ${target.full_name}`);
    } catch (err: any) {
      if (err?.response?.status === 404) toast.info("Độc giả đã bị xóa trước đó");
      else { toast.error(getErrorMessage(err) || "Xóa thất bại"); await load(); }
    }
  };

  const handleRestore = async () => {
    if (!restoreTarget || restoreConfirmText !== "KHÔI PHỤC") return;
    const target = restoreTarget;
    setRestoreTarget(null);
    setRestoreConfirmText("");
    setPatrons((prev) => prev.filter((p) => p.id !== target.id));
    try {
      await api.restorePatron(target.id);
      toast.success(`Đã khôi phục độc giả ${target.full_name}`);
    } catch (err: any) {
      toast.error(getErrorMessage(err) || "Khôi phục thất bại");
      await load();
    }
  };

  const handleSuspendCard = async () => {
    if (!suspendTarget || !suspendReason.trim()) return;
    setSuspendSaving(true);
    try {
      await api.suspendPatronCard(suspendTarget.id, suspendReason.trim());
      toast.success(`Đã khóa thẻ độc giả ${suspendTarget.full_name}`);
      setSuspendTarget(null);
      setSuspendReason("");
      await load();
    } catch (err: any) {
      toast.error(getErrorMessage(err) || "Khóa thẻ thất bại");
    } finally {
      setSuspendSaving(false);
    }
  };

  const handleUnlockCard = async (patron: PatronPublic) => {
    try {
      await api.unlockPatronCard(patron.id);
      toast.success(`Đã mở khóa thẻ độc giả ${patron.full_name}`);
      await load();
    } catch (err: any) {
      toast.error(getErrorMessage(err) || "Mở khóa thẻ thất bại");
    }
  };


  return (
    <LibIuhStack spacing={3}>
      <LibIuhPageHeader
        title="Danh sách độc giả"
        icon={PeopleIcon}
        actions={
          canCreatePatron ? (
            <LibIuhButton variant="contained" color="primary" data-appearance="solid" size="small" startIcon={<PersonAddOutlinedIcon />} onClick={() => setShowCreate(true)} sx={buttonContainedBgcolorFontWeightSx}
            >Thêm mới độc giả</LibIuhButton>
          ) : null
        }
      />
      <LibIuhPageBody>

        <LibIuhFilterTabs value={filter} onChange={setFilter} options={filterOptions} label="Lọc trạng thái bạn đọc" />

        <LibIuhCenteredStack direction="row" spacing={1}>
          <LibIuhSearchField
            value={query}
            onChange={setQuery}
            placeholder="Tìm theo tên, MSSV, mã thẻ..."
          />
          <LibIuhTooltip title={canCreatePatron ? "Thao tác khác" : getPermissionDeniedReason("patrons", "create")}>
            <span>
              <LibIuhMoreActions
                label="Thao tác khác"
                actions={[
                  {
                    key: "download-template",
                    label: "Tải file mẫu",
                    icon: <FileDownloadIcon />,
                    onClick: handleDownloadTemplate,
                    disabled: !canCreatePatron,
                  },
                  {
                    key: "import-excel",
                    label: "Import Excel",
                    icon: <FileUploadIcon />,
                    onClick: () => setShowImport(true),
                    disabled: !canCreatePatron,
                  },
                ]}
              />
            </span>
          </LibIuhTooltip>
        </LibIuhCenteredStack>

        {!permLoading && !canReadPatron ? (
          <LibIuhEmptyState
            icon={<PeopleIcon sx={peopleIconFontSizeSx} />}
            title="Bạn không có quyền xem danh sách độc giả"
            description={getPermissionDeniedReason("patrons", "read")}
          />
        ) : loading && filtered.length === 0 ? (
          <LibIuhLoadingOverlay loading message="Đang tải danh sách độc giả..." />
        ) : filtered.length === 0 ? (
          <LibIuhEmptyState
            icon={<PeopleIcon sx={peopleIconFontSizeSx} />}
            title="Không tìm thấy độc giả nào"
            action={<LibIuhButton size="small" onClick={() => { setQuery(""); setFilter("all"); }}>Xóa bộ lọc</LibIuhButton>}
          />
        ) : (
          <PatronListView
            patrons={filtered}
            onEdit={openEdit}
            onRenew={(p) => { setRenewTarget(p); setRenewMonths(12); }}
            onSuspendCard={(p) => { setSuspendTarget(p); setSuspendReason(""); }}
            onUnlockCard={handleUnlockCard}
            onDelete={(p) => { setDeleteTarget(p); setDeleteConfirmText(""); }}
            onRestore={(p) => { setRestoreTarget(p); setRestoreConfirmText(""); }}
          />
        )}

        <PatronImportWizard open={showImport} onClose={() => setShowImport(false)} onSuccess={load} />
        <CreatePatronDialog open={showCreate} onClose={() => setShowCreate(false)} onSuccess={load} />

        <LibIuhDrawer
          anchor="right"
          open={!!editTarget}
          onClose={() => { if (!editSaving) setEditTarget(null); }}
          slotProps={{ backdrop: { invisible: true } }}
        >
          <LibIuhBox sx={boxWidthDisplaySx}>
            <LibIuhStack direction="row" sx={stackAlignItemsJustifyContentSx}>
              <LibIuhBoldText variant="h6">Sửa độc giả</LibIuhBoldText>
              <LibIuhIconButton onClick={() => setEditTarget(null)}><CloseIcon /></LibIuhIconButton>
            </LibIuhStack>

            {editTarget ? (
              <LibIuhStack spacing={2.5} sx={stackFlexOverflowSx}>
                <LibIuhCenteredStack direction="row" spacing={2}>
                  <LibIuhAvatar sx={{ width: 48, height: 48, bgcolor: STAT_GRADIENT.total, fontWeight: 700 }}>
                    {initials(editTarget.full_name)}
                  </LibIuhAvatar>
                  <LibIuhBox>
                    <LibIuhBoldText>{editTarget.full_name}</LibIuhBoldText>
                    <LibIuhMonospaceText variant="body2" color="text.secondary">
                      {editTarget.student_code}
                    </LibIuhMonospaceText>
                  </LibIuhBox>
                </LibIuhCenteredStack>

                <LibIuhTextField label="Họ tên" value={editForm.full_name || ""} onChange={(e) => setEditForm({ ...editForm, full_name: e.target.value })} fullWidth />
                <LibIuhTextField label="Lớp" value={editForm.class_name || ""} onChange={(e) => setEditForm({ ...editForm, class_name: e.target.value })} fullWidth />
                <LibIuhTextField label="Khóa học" value={editForm.course || ""} onChange={(e) => setEditForm({ ...editForm, course: e.target.value })} fullWidth />
                <LibIuhTextField label="HKTT" value={editForm.permanent_address || ""} onChange={(e) => setEditForm({ ...editForm, permanent_address: e.target.value })} fullWidth multiline rows={2} />
                <LibIuhTextField label="CMND/CCCD" value={editForm.identity_number || ""} onChange={(e) => setEditForm({ ...editForm, identity_number: e.target.value })} fullWidth />
                <LibIuhTextField label="Email" value={editForm.email || ""} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} fullWidth />
                <LibIuhTextField label="SĐT" value={editForm.phone || ""} onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })} fullWidth />
                <LibIuhTextField label="Hạn thẻ" type="date" value={editForm.membership_expiry || ""} onChange={(e) => setEditForm({ ...editForm, membership_expiry: e.target.value })} slotProps={{ inputLabel: { shrink: true } }} fullWidth />
                <LibIuhTextField select label="Trạng thái" value={editForm.status || "active"} onChange={(e) => setEditForm({ ...editForm, status: e.target.value })} fullWidth>
                  <LibIuhMenuItem value="active">Hoạt động</LibIuhMenuItem>
                  <LibIuhMenuItem value="inactive">Tạm khóa</LibIuhMenuItem>
                </LibIuhTextField>
              </LibIuhStack>
            ) : null}

            <LibIuhStack direction="row" spacing={1.5} sx={stackPxPySx}>
              <LibIuhButton fullWidth variant="outlined" onClick={() => setEditTarget(null)} disabled={editSaving}>Hủy</LibIuhButton>
              <LibIuhTooltip title={!canUpdatePatron ? getPermissionDeniedReason("patrons", "update") : ""}>
                <span className="w-full">
                  <LibIuhButton fullWidth variant="contained" onClick={handleEdit} disabled={editSaving || !canUpdatePatron}>
                    {editSaving ? <LibIuhCircularProgress size={20} /> : "Lưu thay đổi"}
                  </LibIuhButton>
                </span>
              </LibIuhTooltip>
            </LibIuhStack>
          </LibIuhBox>
        </LibIuhDrawer>

        <LibIuhDialog open={!!renewTarget} onClose={() => { setRenewTarget(null); setRenewMonths(12); }}>
          <LibIuhDialogTitle>Gia hạn thẻ độc giả</LibIuhDialogTitle>
          <LibIuhDialogContent>
            <LibIuhStack spacing={2}>
              <LibIuhTypography>
                Gia hạn thẻ cho <strong>{renewTarget?.full_name}</strong> ({renewTarget?.student_code})
              </LibIuhTypography>
              <LibIuhTypography variant="body2" color="text.secondary">
                Hạn hiện tại: {renewTarget?.membership_expiry}
              </LibIuhTypography>
              <LibIuhTextField
                select
                label="Gia hạn thêm"
                value={renewMonths}
                onChange={(e) => setRenewMonths(Number(e.target.value))}
                fullWidth
              >
                <LibIuhMenuItem value={1}>1 tháng</LibIuhMenuItem>
                <LibIuhMenuItem value={3}>3 tháng</LibIuhMenuItem>
                <LibIuhMenuItem value={6}>6 tháng</LibIuhMenuItem>
                <LibIuhMenuItem value={12}>1 năm</LibIuhMenuItem>
                <LibIuhMenuItem value={24}>2 năm</LibIuhMenuItem>
              </LibIuhTextField>
              <LibIuhSemiboldText variant="body2" color="primary.main">
                Hạn mới: {(() => {
                  const d = new Date(renewTarget?.membership_expiry || Date.now());
                  if (d < new Date()) d.setTime(Date.now());
                  d.setMonth(d.getMonth() + renewMonths);
                  return d.toISOString().split("T")[0];
                })()}
              </LibIuhSemiboldText>
            </LibIuhStack>
          </LibIuhDialogContent>
          <LibIuhDialogActions>
            <LibIuhButton onClick={() => { setRenewTarget(null); setRenewMonths(12); }} color="inherit">Hủy</LibIuhButton>
            <LibIuhTooltip title={!canUpdatePatron ? getPermissionDeniedReason("patrons", "update") : ""}>
              <span>
                <LibIuhButton variant="contained" onClick={handleRenew} disabled={!canUpdatePatron}>Gia hạn</LibIuhButton>
              </span>
            </LibIuhTooltip>
          </LibIuhDialogActions>
        </LibIuhDialog>

        <LibIuhDialog open={!!deleteTarget} onClose={() => { setDeleteTarget(null); setDeleteConfirmText(""); }}>
          <LibIuhDialogTitle>Xóa độc giả?</LibIuhDialogTitle>
          <LibIuhDialogContent>
            <LibIuhStack spacing={2}>
              <LibIuhTypography>
                Xóa <strong>{deleteTarget?.full_name}</strong>? Thao tác này sẽ xóa dữ liệu liên quan và không thể hoàn tác từ giao diện.
              </LibIuhTypography>
              <LibIuhTypography variant="body2" color="text.secondary">
                Nhập <strong>XÓA</strong> để xác nhận:
              </LibIuhTypography>
              <LibIuhTextField
                value={deleteConfirmText}
                onChange={(e) => setDeleteConfirmText(e.target.value)}
                placeholder="Nhập XÓA"
                size="small"
                autoFocus
                fullWidth
              />
            </LibIuhStack>
          </LibIuhDialogContent>
          <LibIuhDialogActions>
            <LibIuhButton onClick={() => { setDeleteTarget(null); setDeleteConfirmText(""); }} color="inherit">Hủy</LibIuhButton>
            <LibIuhTooltip title={!canDeletePatron ? getPermissionDeniedReason("patrons", "delete") : ""}>
              <span>
                <LibIuhButton color="error" variant="contained" onClick={handleDelete} disabled={deleteConfirmText !== "XÓA" || !canDeletePatron}>
                  Xóa vĩnh viễn
                </LibIuhButton>
              </span>
            </LibIuhTooltip>
          </LibIuhDialogActions>
        </LibIuhDialog>

        <LibIuhDialog open={!!restoreTarget} onClose={() => { setRestoreTarget(null); setRestoreConfirmText(""); }}>
          <LibIuhDialogTitle>Khôi phục độc giả?</LibIuhDialogTitle>
          <LibIuhDialogContent>
            <LibIuhStack spacing={2}>
              <LibIuhTypography>
                Khôi phục <strong>{restoreTarget?.full_name}</strong>? Nếu thẻ đã hết hạn, hạn thẻ sẽ được tự động gia hạn 1 năm.
              </LibIuhTypography>
              <LibIuhTypography variant="body2" color="text.secondary">
                Nhập <strong>KHÔI PHỤC</strong> để xác nhận:
              </LibIuhTypography>
              <LibIuhTextField
                value={restoreConfirmText}
                onChange={(e) => setRestoreConfirmText(e.target.value)}
                placeholder="Nhập KHÔI PHỤC"
                size="small"
                autoFocus
                fullWidth
              />
            </LibIuhStack>
          </LibIuhDialogContent>
          <LibIuhDialogActions>
            <LibIuhButton onClick={() => { setRestoreTarget(null); setRestoreConfirmText(""); }} color="inherit">Hủy</LibIuhButton>
            <LibIuhTooltip title={!canUpdatePatron ? getPermissionDeniedReason("patrons", "update") : ""}>
              <span>
                <LibIuhButton color="success" variant="contained" onClick={handleRestore} disabled={restoreConfirmText !== "KHÔI PHỤC" || !canUpdatePatron}>
                  Khôi phục
                </LibIuhButton>
              </span>
            </LibIuhTooltip>
          </LibIuhDialogActions>
        </LibIuhDialog>

        <LibIuhDialog open={!!suspendTarget} onClose={() => { if (!suspendSaving) { setSuspendTarget(null); setSuspendReason(""); } }}>
          <LibIuhDialogTitle>Khóa thẻ độc giả?</LibIuhDialogTitle>
          <LibIuhDialogContent>
            <LibIuhStack spacing={2}>
              <LibIuhTypography>
                Khóa thẻ của <strong>{suspendTarget?.full_name}</strong> ({suspendTarget?.student_code})? Độc giả sẽ không thể mượn sách cho đến khi được mở khóa.
              </LibIuhTypography>
              <LibIuhTextField
                label="Lý do khóa thẻ"
                value={suspendReason}
                onChange={(e) => setSuspendReason(e.target.value)}
                placeholder="Ví dụ: Vi phạm nội quy thư viện"
                size="small"
                autoFocus
                fullWidth
              />
            </LibIuhStack>
          </LibIuhDialogContent>
          <LibIuhDialogActions>
            <LibIuhButton onClick={() => { setSuspendTarget(null); setSuspendReason(""); }} color="inherit" disabled={suspendSaving}>Hủy</LibIuhButton>
            <LibIuhTooltip title={!canDeletePatron ? getPermissionDeniedReason("patrons", "delete") : ""}>
              <span>
                <LibIuhButton color="error" variant="contained" onClick={handleSuspendCard} disabled={!suspendReason.trim() || suspendSaving || !canDeletePatron}>
                  {suspendSaving ? "Đang khóa..." : "Khóa thẻ"}
                </LibIuhButton>
              </span>
            </LibIuhTooltip>
          </LibIuhDialogActions>
        </LibIuhDialog>
      </LibIuhPageBody>
    </LibIuhStack>
  );
}
