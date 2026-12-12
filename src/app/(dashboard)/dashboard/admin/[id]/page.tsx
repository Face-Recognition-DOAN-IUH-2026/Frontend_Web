"use client";
import type { UserPublic } from "@/interface/Iauth";
import LibIuhEditButton from "@/shared/LibIuhEditButton";
import LibIuhPageBody from "@/shared/LibIuhPageBody";
import LibIuhPersonDetail from "@/shared/LibIuhPersonDetail";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhChip, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogTitle, LibIuhDivider, LibIuhGrid, LibIuhMenuItem, LibIuhPaper, LibIuhStack, LibIuhTab, LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableContainer, LibIuhTableHead, LibIuhTableRow, LibIuhTabs, LibIuhTextField, LibIuhTypography, LibIuhFlexibleBox } from "@/shared/primitives";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import { useToast } from "@/lib/toast-context";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import CalendarTodayIcon from "@mui/icons-material/CalendarTodayOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import ErrorOutlineOutlinedIcon from "@mui/icons-material/ErrorOutlineOutlined";
import FaceRetouchingNaturalOutlinedIcon from "@mui/icons-material/FaceRetouchingNaturalOutlined";
import FingerprintOutlinedIcon from "@mui/icons-material/FingerprintOutlined";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import MailIcon from "@mui/icons-material/MailOutlined";
import PersonIcon from "@mui/icons-material/PersonOutlined";
import PhoneIcon from "@mui/icons-material/PhoneOutlined";
import LocationOnIcon from "@mui/icons-material/LocationOnOutlined";
import SchoolIcon from "@mui/icons-material/SchoolOutlined";
import ShieldIcon from "@mui/icons-material/ShieldOutlined";
import VerifiedIcon from "@mui/icons-material/VerifiedOutlined";
import api, { getErrorMessage } from "@/lib/api-client";
import { usePermission } from "@/lib/permission-context";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import LibIuhLoadingOverlay from "@/shared/LibIuhLoadingOverlay";
import LibIuhAvatarUser from "@/shared/LibIuhAvatarUser";
import { staggerSx } from "@/lib/useStaggeredAnimation";
import { initials, formatDate, formatDateTime, roleLabel, statusLabel, statusColor } from "@/lib/utils";
import { useAuth } from "@/lib/auth-context";

const stackAlignItemsPySx = { alignItems: "flex-start", py: 1 } as const;
const boxColorMtSx = { color: "text.secondary", mt: 0.3, minWidth: 20 } as const;
const typographyCaptionTextTransformLetterSpacingSx = { textTransform: "uppercase", letterSpacing: 0.5 } as const;
const typographyBody2FontWeightWordBreakSx = { fontWeight: 600, wordBreak: "break-word" } as const;
const stackFlexWrapSx = { flexWrap: "wrap" } as const;
const personIconFontSizeSx = { fontSize: 56 } as const;
const alertFontWeightSx = { fontWeight: 600 } as const;
const stackPtSx = { pt: 1 } as const;

const ROLE_OPTIONS = [
  { value: "patron", label: "Độc giả (Patron)" },
  { value: "staff", label: "Nhân viên (Staff)" },
  { value: "admin", label: "Quản trị (Admin)" },
];

const STATUS_OPTIONS = [
  { value: "active", label: "Hoạt động" },
  { value: "suspended", label: "Tạm khóa" },
  { value: "inactive", label: "Không hoạt động" },
];

function MetaRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: React.ReactNode }) {
  return (
    <LibIuhStack direction="row" spacing={1.5} sx={stackAlignItemsPySx}>
      <LibIuhBox sx={boxColorMtSx}>{icon}</LibIuhBox>
      <LibIuhFlexibleBox>
        <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionTextTransformLetterSpacingSx}>
          {label}
        </LibIuhTypography>
        <LibIuhTypography variant="body2" sx={typographyBody2FontWeightWordBreakSx}>
          {value || "-"}
        </LibIuhTypography>
      </LibIuhFlexibleBox>
    </LibIuhStack>
  );
}

export default function UserDetailPage() {
  const { toast } = useToast();
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user: currentUser, isLoading: isAuthLoading, isAuthenticated } = useAuth();
  const { can, canAccessPage, loading: permLoading } = usePermission();

  const canViewUsers = currentUser?.role === "admin" || (canAccessPage("/dashboard/admin") && can("settings", "read"));
  const canUpdateUsers = currentUser?.role === "admin" || can("settings", "update");
  const canDeleteUsers = currentUser?.role === "admin" || can("settings", "delete");

  const [user, setUser] = useState<UserPublic | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState(0);

  useEffect(() => {
    if (!isAuthLoading && !permLoading) {
      if (!isAuthenticated) {
        router.push("/login");
      } else if (!canViewUsers) {
        router.push("/dashboard");
      }
    }
  }, [isAuthLoading, permLoading, isAuthenticated, canViewUsers, router]);

  const [editForm, setEditForm] = useState({
    full_name: "",
    phone: "",
    student_code: "",
    class_name: "",
    course: "",
    identity_number: "",
    permanent_address: "",
    card_number: "",
    issue_date: "",
    membership_expiry: "",
    role: "",
    status: "active",
  });
  const [showEdit, setShowEdit] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editError, setEditError] = useState("");

  const [showDelete, setShowDelete] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [roleOptions, setRoleOptions] = useState(ROLE_OPTIONS);

  const loadUser = useCallback(async () => {
    const matrixPromise = api.getPermissionMatrix().catch(() => null);
    try {
      const [data, matrixRes] = await Promise.all([api.getUser(id), matrixPromise]);
      setUser(data);
      if (matrixRes?.roles) {
        const baseValues = new Set(ROLE_OPTIONS.map((r) => r.value));
        const customOpts = Object.entries(matrixRes.roles)
          .filter(([key]) => !baseValues.has(key.toLowerCase()) && key.toLowerCase() !== "user")
          .map(([key, cfg]) => ({ value: key, label: `${cfg?.label || key} (${key})` }));
        setRoleOptions([...ROLE_OPTIONS, ...customOpts]);
      }
    } catch {
      try {
        const list = await api.listUsers();
        const found = list.users.find((u) => u.id === id);
        if (found) setUser(found);
        else setUser(null);
      } catch {
        setUser(null);
      }
    }
  }, [id]);

  useEffect(() => {
    if (isAuthLoading || permLoading || !isAuthenticated || !canViewUsers) return;
    (async () => {
      setLoading(true);
      await loadUser();
      setLoading(false);
    })();
  }, [loadUser, isAuthLoading, permLoading, isAuthenticated, canViewUsers]);

  const openEdit = () => {
    if (!user) return;
    setEditForm({
      full_name: user.full_name || "",
      phone: user.phone || "",
      student_code: user.student_code || "",
      class_name: user.class_name || "",
      course: user.course || "",
      identity_number: user.identity_number || "",
      permanent_address: user.permanentAddress || user.permanent_address || "",
      card_number: user.card_number || "",
      issue_date: user.issue_date || "",
      membership_expiry: user.membership_expiry || "",
      role: user.role,
      status: user.status || "active",
    });
    setEditError("");
    setShowEdit(true);
  };

  useEffect(() => {
    if (!user) return;
    const action = new URLSearchParams(window.location.search).get("action");
    if (action === "edit") openEdit();
    if (action === "delete") setShowDelete(true);
  }, [user?.id]);

  const handleSave = async () => {
    setEditError("");
    setSaving(true);
    try {
      const data: Record<string, string> = {};
      if (editForm.full_name) data.full_name = editForm.full_name;
      if (editForm.phone) data.phone = editForm.phone;
      if (editForm.student_code) data.student_code = editForm.student_code;
      if (editForm.class_name) data.class_name = editForm.class_name;
      if (editForm.course) data.course = editForm.course;
      if (editForm.identity_number) data.identity_number = editForm.identity_number;
      if (editForm.permanent_address) data.permanent_address = editForm.permanent_address;
      if (editForm.card_number) data.card_number = editForm.card_number;
      if (editForm.issue_date) data.issue_date = editForm.issue_date;
      if (editForm.membership_expiry) data.membership_expiry = editForm.membership_expiry;
      data.role = editForm.role;
      data.status = editForm.status;

      const updated = await api.updateUser(id, data);
      setUser(updated);
      setShowEdit(false);
      toast.success("Đã cập nhật thông tin người dùng.");
      await loadUser();
    } catch (err: any) {
      const status = err?.response?.status;
      const msg = getErrorMessage(err) || "Lưu thất bại";
      const fullMsg = status === 409 ? `${msg} — Số thẻ hoặc mã sinh viên đã tồn tại.` : msg;
      setEditError(fullMsg);
      toast.error(fullMsg);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!user || deleteConfirmText !== "XÓA") return;
    try {
      await api.deleteUser(user.id);
      toast.success("Đã xóa người dùng.");
      router.push("/dashboard/admin");
    } catch (err: any) {
      toast.error(`Xóa thất bại: ${getErrorMessage(err) || "Lỗi không xác định"}`);
    }
  };

  const expired = !user ? false : user.membership_expiry != null && new Date(user.membership_expiry) < new Date();
  const isSuspended = user?.status === "suspended";

  const headerActions = user && (canUpdateUsers || canDeleteUsers) ? (
    <LibIuhStack direction="row" spacing={1} sx={stackFlexWrapSx}>
      {canUpdateUsers && (
        <LibIuhEditButton variant="outlined" startIcon={<EditOutlinedIcon />} onClick={openEdit}></LibIuhEditButton>
      )}
      {canDeleteUsers && (
        <LibIuhButton color="error" variant="outlined" startIcon={<DeleteOutlineOutlinedIcon />} onClick={() => setShowDelete(true)}>
          Xóa
        </LibIuhButton>
      )}
    </LibIuhStack>
  ) : null;

  return (
    <LibIuhLoadingOverlay loading={loading} message="Đang tải hồ sơ người dùng...">
      {!user ? (
        <LibIuhEmptyState
          icon={<PersonIcon sx={personIconFontSizeSx} />}
          title="Không tìm thấy người dùng"
          description="Hồ sơ có thể đã bị xóa hoặc ID không hợp lệ."
          action={
            <LibIuhButton variant="contained" startIcon={<PersonIcon />} onClick={() => router.push("/dashboard/admin")}>
              Quay lại danh sách
            </LibIuhButton>
          }
        />
      ) : (
        <LibIuhStack spacing={3}>
          <LibIuhPageHeader
            backHref="/dashboard/admin"
            title="Chi tiết người dùng"
            subtitle={`Email: ${user.email}`}
            icon={AdminPanelSettingsOutlinedIcon}
            actions={headerActions}
          />
<LibIuhPageBody>

          {isSuspended && user.suspended_reason && (
            <LibIuhAlert severity="error" sx={alertFontWeightSx}>
              Lý do khóa: {user.suspended_reason}
            </LibIuhAlert>
          )}

          <LibIuhPersonDetail key={user.id} user={user} />

          {/* Edit dialog */}
          <LibIuhDialog open={showEdit} onClose={() => !saving && setShowEdit(false)} fullWidth maxWidth="sm">
            <LibIuhDialogTitle>Sửa thông tin người dùng</LibIuhDialogTitle>
            <LibIuhDialogContent>
              <LibIuhStack spacing={2} sx={stackPtSx}>
                {editError && <LibIuhAlert severity="error">{editError}</LibIuhAlert>}

                <LibIuhTextField label="Họ và tên" value={editForm.full_name} onChange={(e) => setEditForm({ ...editForm, full_name: e.target.value })} fullWidth />
                <LibIuhTypography variant="caption" color="text.secondary">Email không thể chỉnh sửa từ đây (yêu cầu luồng OTP).</LibIuhTypography>

                <LibIuhTextField label="Số điện thoại" value={editForm.phone} onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })} fullWidth />
                <LibIuhTextField label="Mã sinh viên" value={editForm.student_code} onChange={(e) => setEditForm({ ...editForm, student_code: e.target.value })} fullWidth helperText="Phải là duy nhất nếu điền" />
                <LibIuhTextField label="Lớp" value={editForm.class_name} onChange={(e) => setEditForm({ ...editForm, class_name: e.target.value })} fullWidth />
                <LibIuhTextField label="Khóa học" value={editForm.course} onChange={(e) => setEditForm({ ...editForm, course: e.target.value })} fullWidth />
                <LibIuhTextField label="Số CCCD/CMND" value={editForm.identity_number} onChange={(e) => setEditForm({ ...editForm, identity_number: e.target.value })} fullWidth />
                <LibIuhTextField label="Địa chỉ thường trú" value={editForm.permanent_address} onChange={(e) => setEditForm({ ...editForm, permanent_address: e.target.value })} fullWidth />
                <LibIuhTextField label="Số thẻ thư viện" value={editForm.card_number} onChange={(e) => setEditForm({ ...editForm, card_number: e.target.value })} fullWidth helperText="Phải là duy nhất nếu điền" />
                <LibIuhTextField label="Ngày cấp thẻ" type="date" value={editForm.issue_date} onChange={(e) => setEditForm({ ...editForm, issue_date: e.target.value })} fullWidth slotProps={{ inputLabel: { shrink: true } }} />
                <LibIuhTextField label="Hạn membership" type="date" value={editForm.membership_expiry} onChange={(e) => setEditForm({ ...editForm, membership_expiry: e.target.value })} fullWidth slotProps={{ inputLabel: { shrink: true } }} helperText={editForm.membership_expiry && new Date(editForm.membership_expiry) < new Date() ? "Đã hết hạn" : ""} />

                <LibIuhTextField select label="Vai trò" value={editForm.role} onChange={(e) => setEditForm({ ...editForm, role: e.target.value })} fullWidth>
                  {roleOptions.map((o) => (
                    <LibIuhMenuItem key={o.value} value={o.value}>{o.label}</LibIuhMenuItem>
                  ))}
                </LibIuhTextField>

                <LibIuhTextField select label="Trạng thái" value={editForm.status} onChange={(e) => setEditForm({ ...editForm, status: e.target.value })} fullWidth>
                  {STATUS_OPTIONS.map((o) => (
                    <LibIuhMenuItem key={o.value} value={o.value}>{o.label}</LibIuhMenuItem>
                  ))}
                </LibIuhTextField>
              </LibIuhStack>
            </LibIuhDialogContent>
            <LibIuhDialogActions>
              <LibIuhButton onClick={() => setShowEdit(false)} disabled={saving}>Hủy</LibIuhButton>
              <LibIuhButton variant="contained" onClick={handleSave} disabled={saving}>
                {saving ? "Đang lưu..." : "Lưu thay đổi"}
              </LibIuhButton>
            </LibIuhDialogActions>
          </LibIuhDialog>

          {/* Delete dialog */}
          <LibIuhDialog open={showDelete} onClose={() => { setShowDelete(false); setDeleteConfirmText(""); }} fullWidth maxWidth="xs">
            <LibIuhDialogTitle>Xóa người dùng?</LibIuhDialogTitle>
            <LibIuhDialogContent>
              <LibIuhStack spacing={2}>
                <LibIuhTypography color="text.secondary">
                  Hồ sơ <strong>{user.full_name || user.email}</strong> sẽ bị xóa khỏi hệ thống.
                </LibIuhTypography>
                <LibIuhTypography variant="body2" color="text.secondary">
                  Nhập <strong>XÓA</strong> để xác nhận:
                </LibIuhTypography>
                <LibIuhTextField value={deleteConfirmText} onChange={(e) => setDeleteConfirmText(e.target.value)} placeholder="Nhập XÓA" size="small" autoFocus fullWidth />
              </LibIuhStack>
            </LibIuhDialogContent>
            <LibIuhDialogActions>
              <LibIuhButton onClick={() => { setShowDelete(false); setDeleteConfirmText(""); }}>Hủy</LibIuhButton>
              <LibIuhButton color="error" variant="contained" onClick={handleDelete} disabled={deleteConfirmText !== "XÓA"}>Xóa vĩnh viễn</LibIuhButton>
            </LibIuhDialogActions>
          </LibIuhDialog>
        </LibIuhPageBody>
</LibIuhStack>
      )}
    </LibIuhLoadingOverlay>
  );
}
