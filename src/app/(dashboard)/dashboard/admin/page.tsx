"use client";
import type { DataTableColumn } from "@/interface/Itable";
import type { UserPublic } from "@/interface/Iauth";
import LibIuhCreateButton from "@/shared/LibIuhCreateButton";
import LibIuhPageBody from "@/shared/LibIuhPageBody";
import { collectTablePages } from "@/lib/table-collections";
import LibIuhFilterTabs from "@/shared/LibIuhFilterTabs";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhChip, LibIuhCircularProgress, LibIuhDrawer, LibIuhCard, LibIuhDivider, LibIuhIconButton, LibIuhInputAdornment, LibIuhLinearProgress, LibIuhPaper, LibIuhStack, LibIuhTextField, LibIuhTypography, LibIuhToggleButton, LibIuhToggleButtonGroup, LibIuhTooltip, LibIuhCenteredStack, LibIuhSpacedStack } from "@/shared/primitives";
import { useEffect, useState, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { CardActionArea, alpha, useTheme } from "@mui/material";
import LibIuhDataTable from "@/shared/LibIuhDataTable";
import { useToast } from "@/lib/toast-context";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import FaceRetouchingNaturalOutlinedIcon from "@mui/icons-material/FaceRetouchingNaturalOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import AccountBoxOutlinedIcon from "@mui/icons-material/AccountBoxOutlined";
import CloseIcon from "@mui/icons-material/Close";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import SupervisorAccountOutlinedIcon from "@mui/icons-material/SupervisorAccountOutlined";
import RefreshOutlinedIcon from "@mui/icons-material/RefreshOutlined";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import FilterAltOffOutlinedIcon from "@mui/icons-material/FilterAltOffOutlined";
import LibIuhSearchField from "@/shared/LibIuhSearchField";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhAvatarUser from "@/shared/LibIuhAvatarUser";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import { staggerSx } from "@/lib/useStaggeredAnimation";
import api, { getErrorMessage } from "@/lib/api-client";
import { useAuth } from "@/lib/auth-context";
import { usePermission, getPermissionDeniedReason } from "@/lib/permission-context";
import { shimmer } from "@/lib/animations";
import { roleLabel } from "@/lib/utils";

const typographyH4FontWeightColorSx = { fontWeight: 900, color: LIB_IUH_LEGACY_COLORS["#065F46"], my: 0.5 } as const;
const typographyCaptionFontWeightColorSx5 = { fontWeight: 700, color: LIB_IUH_LEGACY_COLORS["#059669"] } as const;
const typographyH4FontWeightColorSx2 = { fontWeight: 900, color: LIB_IUH_COLORS.text, my: 0.5 } as const;
const typographyH4FontWeightColorSx3 = { fontWeight: 900, color: LIB_IUH_COLORS.primary, my: 0.5 } as const;
const circularProgressColorSx = { color: LIB_IUH_LEGACY_COLORS["#FFF"] } as const;

const typographyFontWeightFontSizeSx = { fontWeight: 700, fontSize: "0.92rem", color: "text.primary" } as const;
const typographyCaptionLayoutSx = { display: "flex", alignItems: "center", gap: 0.4 } as const;
const emailOutlinedIconFontSizeSx = { fontSize: 13 } as const;
const chipHeightFontSizeSx = { height: 18, fontSize: "0.68rem", fontFamily: "monospace", fontWeight: 700 } as const;
const shieldOutlinedIconFontSizeColorSx = { fontSize: "14px !important", color: "#B8860B !important" } as const;
const badgeOutlinedIconFontSizeColorSx = { fontSize: "14px !important", color: "#0A2540 !important" } as const;
const schoolOutlinedIconFontSizeColorSx = { fontSize: "14px !important", color: "#1E6091 !important" } as const;
const faceRetouchingNaturalOutlinedIconFontSizeColorSx = { fontSize: "15px !important", color: "#059669 !important" } as const;
const accountBoxOutlinedIconFontSizeColorSx = { fontSize: "15px !important", color: "#94A3B8 !important" } as const;
const stackJustifyContentSx = { justifyContent: "flex-end" } as const;
const buttonOutlinedBorderRadiusFontWeightSx = {
  borderRadius: 2,
  fontWeight: 700,
  fontSize: "0.78rem",
  py: 0.4,
  px: 1.2,
} as const;
const arrowForwardIconFontSizeSx = { fontSize: "14px !important" } as const;
const stackMinHeightAlignItemsSx = { minHeight: 400, alignItems: "center", justifyContent: "center" } as const;
const stackMaxWidthMxSx = { maxWidth: 1300, mx: "auto", pb: 8 } as const;
const stackFlexWrapGapSx = { flexWrap: "wrap", gap: 1, alignItems: "center" } as const;
const buttonOutlinedBorderRadiusFontWeightSx2 = {
  borderRadius: 2,
  fontWeight: 700,
  borderColor: "divider",
  color: "text.primary",
  "&:hover": { borderColor: "primary.main" },
} as const;
const iconButtonBorderBorderColorSx = { border: "1px solid", borderColor: "divider", borderRadius: 2 } as const;
const boxLayoutSx = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" },
  gap: 2.5,
} as const;
const stackJustifyContentAlignItemsSx = { justifyContent: "space-between", alignItems: "flex-start", mb: 1.5 } as const;
const typographyCaptionFontWeightColorSx = { fontWeight: 700, color: "text.secondary", textTransform: "uppercase", letterSpacing: 0.5 } as const;
const boxWidthMbSx = { width: "100%", mb: 1 } as const;
const typographyCaptionFontWeightColorSx2 = { fontWeight: 700, color: "text.secondary", display: "block", mt: 1 } as const;
const stackPBorderBottomSx = { p: 2.5, borderBottom: 1, borderColor: "divider" } as const;
const stackAlignItemsJustifyContentSx = { alignItems: { md: "center" }, justifyContent: "space-between" } as const;
const stackAlignItemsJustifyContentSx2 = { alignItems: { sm: "center" }, justifyContent: "space-between", flexWrap: "wrap", gap: 1 } as const;
const stackAlignItemsFlexWrapSx = { alignItems: "center", flexWrap: "wrap", gap: 1 } as const;
const typographyCaptionFontWeightColorSx3 = { fontWeight: 700, color: "text.secondary", mr: 0.5 } as const;
const chipBorderRadiusFontWeightSx = { borderRadius: "8px", fontWeight: 700 } as const;
const dividerHeightMySx = { height: 20, my: "auto" } as const;
const buttonTextBorderRadiusFontWeightSx = { borderRadius: 2, fontWeight: 700, fontSize: "0.78rem" } as const;
const typographyCaptionFontWeightColorSx4 = { fontWeight: 700, color: "text.secondary" } as const;
const boxPSx = { p: 2 } as const;
const drawerAppearanceSx = {
  "& .MuiDrawer-paper": {
    width: { xs: "100%", sm: 500 },
    bgcolor: "background.default",
  },
} as const;
const typographyH6FontWeightSx = { fontWeight: 900 } as const;
const typographyCaptionOpacityMtSx = { opacity: 0.9, mt: 0.5, display: "block" } as const;
const iconButtonColorBgcolorSx = {
  color: "white",
  bgcolor: "rgba(255,255,255,0.15)",
  "&:hover": { bgcolor: "rgba(255,255,255,0.25)" },
} as const;
const boxPFlexSx = { p: 3, flex: 1, overflowY: "auto" } as const;
const alertBorderRadiusSx = { borderRadius: 2 } as const;
const typographyCaptionColorMbSx = {
  color: "text.secondary",
  mb: 2,
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: 1,
  display: "block",
} as const;
const textFieldAppearanceSx = { "& .MuiOutlinedInput-root": { borderRadius: 2.5 } } as const;
const personOutlineOutlinedIconColorSx = { color: "text.secondary" } as const;
const buttonOutlinedAlignSelfBorderRadiusSx = { alignSelf: "flex-start", borderRadius: 2, fontWeight: 700, fontSize: "0.8rem" } as const;
const badgeOutlinedIconFontSizeSx = { fontSize: 24 } as const;
const cardActionAreaLayoutSx = { p: 2, display: "flex", alignItems: "flex-start", gap: 2 } as const;
const boxFlexSx = { flex: 1 } as const;
const typographyCaptionColorMtSx = { color: "text.secondary", mt: 0.4, display: "block", lineHeight: 1.4 } as const;
const boxPBgcolorSx = { p: 2.5, bgcolor: "background.paper", borderTop: 1, borderColor: "divider" } as const;
const buttonOutlinedBorderRadiusFontWeightSx3 = { borderRadius: 1, fontWeight: 700 } as const;

export default function AdminPage() {
  const theme = useTheme();
  const { user, isLoading, isAuthenticated } = useAuth();
  const { can, canAccessPage, loading: permLoading } = usePermission();
  const canCreateUser = user?.role === "admin" || can("settings", "create");
  const canExportUsers = user?.role === "admin" || can("settings", "print");
  const router = useRouter();
  const { toast } = useToast();

  const [users, setUsers] = useState<UserPublic[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  // Bộ lọc
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | "admin" | "staff" | "patron">("all");
  const [faceFilter, setFaceFilter] = useState<"all" | "has_face" | "no_face">("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "suspended" | "deleted">("all");

  // Phân trang
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Drawer Thêm người dùng
  const [showCreate, setShowCreate] = useState(false);
  const [creating, setCreating] = useState(false);
  const [createForm, setCreateForm] = useState({
    email: "",
    password: "",
    full_name: "",
    phone: "",
    role: "staff",
  });
  const [createError, setCreateError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [customRoleOptions, setCustomRoleOptions] = useState<Array<{ role: string; label: string; desc: string }>>([]);

  useEffect(() => {
    if (!isLoading && !permLoading) {
      if (!isAuthenticated) {
        router.push("/login");
      } else if (user?.role !== "admin" && !canAccessPage("/dashboard/admin")) {
        router.push("/dashboard");
      }
    }
  }, [isLoading, permLoading, isAuthenticated, user, canAccessPage, router]);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const [data, matrixRes] = await Promise.all([
        collectTablePages(async (skip, limit) => {
          const response = await api.listUsers({ skip, limit });
          return { items: response.users || [], total: response.total ?? response.users.length };
        }),
        api.getPermissionMatrix().catch(() => null),
      ]);
      setUsers(data.items);
      setTotal(data.first.total);
      if (matrixRes?.roles) {
        const BUILTIN_HIDDEN = new Set(["staff", "admin", "patron", "user"]);
        const extras = Object.entries(matrixRes.roles)
          .filter(([key]) => !BUILTIN_HIDDEN.has(key.toLowerCase()))
          .map(([key, cfg]) => ({
            role: key,
            label: `${cfg?.label || key} (${key})`,
            desc: `Vai trò tùy biến (${Array.isArray(cfg?.allowedPages) ? cfg.allowedPages.length : 0} trang) — cấu hình tại /dynamic-admin.`,
          }));
        setCustomRoleOptions(extras);
      }
    } catch (err: any) {
      const msg = getErrorMessage(err) || "Không thể tải danh sách người dùng.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    let lastSync = Date.now();
    const refreshIfVisible = () => {
      if (document.visibilityState !== "visible") return;
      if (Date.now() - lastSync < 2000) return;
      lastSync = Date.now();
      load();
    };
    window.addEventListener("focus", refreshIfVisible);
    document.addEventListener("visibilitychange", refreshIfVisible);
    return () => {
      window.removeEventListener("focus", refreshIfVisible);
      document.removeEventListener("visibilitychange", refreshIfVisible);
    };
  }, [load]);

  useEffect(() => {
    setPage(0);
  }, [search, roleFilter, faceFilter, statusFilter]);

  // Bộ lọc đa tiêu chí
  const filtered = useMemo(() => {
    let list = users;

    // 1. Vai trò
    if (roleFilter !== "all") {
      list = list.filter((u) => u.role === roleFilter);
    }

    // 2. Sinh trắc học Face-ID
    if (faceFilter === "has_face") {
      list = list.filter((u) => Boolean(u.has_face));
    } else if (faceFilter === "no_face") {
      list = list.filter((u) => !u.has_face);
    }

    // 3. Trạng thái hoạt động
    if (statusFilter !== "all") {
      list = list.filter((u) => (u.status || "active") === statusFilter);
    }

    // 4. Từ khóa tìm kiếm
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter(
        (u) =>
          u.email.toLowerCase().includes(q) ||
          (u.full_name && u.full_name.toLowerCase().includes(q)) ||
          ((u as any).student_code && (u as any).student_code.toLowerCase().includes(q)) ||
          ((u as any).phone && (u as any).phone.includes(q))
      );
    }

    return list;
  }, [users, roleFilter, faceFilter, statusFilter, search]);

  const hasActiveFilters =
    search.trim() !== "" || roleFilter !== "all" || faceFilter !== "all" || statusFilter !== "all";

  const resetFilters = () => {
    setSearch("");
    setRoleFilter("all");
    setFaceFilter("all");
    setStatusFilter("all");
  };

  // Tạo mật khẩu ngẫu nhiên an toàn
  const generateRandomPassword = () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%";
    let pass = "";
    for (let i = 0; i < 10; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCreateForm((prev) => ({ ...prev, password: pass }));
    setShowPassword(true);
    toast.info("Đã tạo mật khẩu ngẫu nhiên.");
  };

  // Xử lý tạo người dùng mới qua api.adminCreateUser (không làm mất session admin!)
  const handleCreate = async () => {
    if (!createForm.email.trim() || !createForm.password.trim()) {
      setCreateError("Vui lòng nhập đầy đủ Email và Mật khẩu khởi tạo.");
      return;
    }

    if (createForm.password.length < 6) {
      setCreateError("Mật khẩu cần ít nhất 6 ký tự để đảm bảo an toàn.");
      return;
    }

    try {
      setCreating(true);
      setCreateError("");

      await api.adminCreateUser({
        email: createForm.email.trim(),
        password: createForm.password,
        full_name: createForm.full_name.trim() || undefined,
        role: createForm.role,
        phone: createForm.phone.trim() || undefined,
        skip_verification: true,
      } as any);

      setShowCreate(false);
      setCreateForm({
        email: "",
        password: "",
        full_name: "",
        phone: "",
        role: "staff",
      });
      toast.success("Tạo tài khoản thành công! Người dùng có thể đăng nhập ngay.");
      load();
    } catch (err: any) {
      const errorMsg = getErrorMessage(err) || "Tạo người dùng thất bại. Vui lòng thử lại.";
      setCreateError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setCreating(false);
    }
  };

  // Xuất file CSV danh sách người dùng
  const handleExportCSV = () => {
    if (filtered.length === 0) {
      toast.warning("Không có dữ liệu để xuất.");
      return;
    }

    const headers = ["ID", "Họ và tên", "Email", "Số điện thoại", "Vai trò", "Sinh trắc Face-ID", "Trạng thái"];
    const rows = filtered.map((u) => [
      u.id,
      `"${(u.full_name || "").replace(/"/g, '""')}"`,
      `"${u.email}"`,
      `"${(u as any).phone || ""}"`,
      roleLabel(u.role),
      u.has_face ? "Đã đăng ký" : "Chưa đăng ký",
      u.status === "active" ? "Hoạt động" : u.status === "suspended" ? "Tạm khóa" : "Chưa kích hoạt",
    ]);

    const csvContent = "\uFEFF" + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `danh_sach_thanh_vien_iuh_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Đã xuất danh sách thành viên thành công!");
  };

  // Cấu hình cột hiển thị DataTable
  const columns: DataTableColumn<UserPublic>[] = [
    {
      key: "email",
      label: "Thành viên",
      sortable: true,
      render: (_, item) => (
        <LibIuhCenteredStack direction="row" spacing={1.5}>
          <LibIuhAvatarUser user={item} size={40} />
          <LibIuhBox>
            <LibIuhTypography sx={typographyFontWeightFontSizeSx} noWrap>
              {item.full_name || item.email.split("@")[0]}
            </LibIuhTypography>
            <LibIuhCenteredStack direction="row" spacing={0.8}>
              <LibIuhTypography variant="caption" color="text.secondary" noWrap sx={typographyCaptionLayoutSx}>
                <EmailOutlinedIcon sx={emailOutlinedIconFontSizeSx} />
                {item.email}
              </LibIuhTypography>
              {(item as any).student_code && (
                <LibIuhChip
                  size="small"
                  label={(item as any).student_code}
                  sx={chipHeightFontSizeSx}
                />
              )}
            </LibIuhCenteredStack>
          </LibIuhBox>
        </LibIuhCenteredStack>
      ),
    },
    {
      key: "role",
      label: "Vai trò",
      sortable: true,
      render: (_, item) => {
        const isAdmin = item.role === "admin";
        const isStaff = item.role === "staff";

        return (
          <LibIuhChip
            size="small"
            icon={
              isAdmin ? (
                <ShieldOutlinedIcon sx={shieldOutlinedIconFontSizeColorSx} />
              ) : isStaff ? (
                <BadgeOutlinedIcon sx={badgeOutlinedIconFontSizeColorSx} />
              ) : (
                <SchoolOutlinedIcon sx={schoolOutlinedIconFontSizeColorSx} />
              )
            }
            label={roleLabel(item.role)}
            sx={{
              fontWeight: 700,
              fontSize: "0.75rem",
              borderRadius: "8px",
              bgcolor: isAdmin
                ? alpha(LIB_IUH_COLORS.warning, 0.15)
                : isStaff
                ? alpha(LIB_IUH_COLORS.text, 0.1)
                : alpha(LIB_IUH_LEGACY_COLORS["#1E6091"], 0.1),
              color: isAdmin ? LIB_IUH_LEGACY_COLORS["#8B6F00"] : isStaff ? LIB_IUH_COLORS.text : LIB_IUH_LEGACY_COLORS["#1E6091"],
              border: "1px solid",
              borderColor: isAdmin
                ? alpha(LIB_IUH_COLORS.warning, 0.3)
                : isStaff
                ? alpha(LIB_IUH_COLORS.text, 0.2)
                : alpha(LIB_IUH_LEGACY_COLORS["#1E6091"], 0.2),
            }}
          />
        );
      },
    },
    {
      key: "has_face",
      label: "Sinh trắc học AI",
      sortable: true,
      render: (_, item) => (
        <LibIuhChip
          size="small"
          icon={
            item.has_face ? (
              <FaceRetouchingNaturalOutlinedIcon sx={faceRetouchingNaturalOutlinedIconFontSizeColorSx} />
            ) : (
              <AccountBoxOutlinedIcon sx={accountBoxOutlinedIconFontSizeColorSx} />
            )
          }
          label={item.has_face ? "Face-ID Sẵn sàng" : "Chưa đăng ký"}
          sx={{
            fontWeight: 600,
            fontSize: "0.75rem",
            borderRadius: "8px",
            bgcolor: item.has_face ? alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.12) : alpha(LIB_IUH_LEGACY_COLORS["#94A3B8"], 0.12),
            color: item.has_face ? LIB_IUH_LEGACY_COLORS["#059669"] : LIB_IUH_LEGACY_COLORS["#64748B"],
            border: "1px solid",
            borderColor: item.has_face ? alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.3) : alpha(LIB_IUH_LEGACY_COLORS["#94A3B8"], 0.2),
          }}
        />
      ),
    },
    {
      key: "status",
      label: "Trạng thái",
      sortable: true,
      render: (_, item) => {
        const isActive = (item.status || "active") === "active";
        const isSuspended = item.status === "suspended";

        return (
          <LibIuhCenteredStack direction="row" spacing={0.8}>
            <LibIuhBox
              sx={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                bgcolor: isActive ? LIB_IUH_LEGACY_COLORS["#10B981"] : isSuspended ? LIB_IUH_LEGACY_COLORS["#EF4444"] : LIB_IUH_LEGACY_COLORS["#94A3B8"],
                boxShadow: isActive ? "0 0 6px #10B981" : "none",
              }}
            />
            <LibIuhTypography
              variant="body2"
              sx={{
                fontWeight: 700,
                fontSize: "0.82rem",
                color: isActive ? LIB_IUH_LEGACY_COLORS["#059669"] : isSuspended ? LIB_IUH_LEGACY_COLORS["#DC2626"] : "text.secondary",
              }}
            >
              {isActive ? "Đang hoạt động" : isSuspended ? "Tạm khóa" : "Chưa kích hoạt"}
            </LibIuhTypography>
          </LibIuhCenteredStack>
        );
      },
    },
    {
      key: "id",
      label: "Thao tác",
      align: "right",
      render: (_, item) => (
        <LibIuhStack direction="row" spacing={1} sx={stackJustifyContentSx}>
          <LibIuhButton
            size="small"
            variant="outlined"
            endIcon={<ArrowForwardIcon sx={arrowForwardIconFontSizeSx} />}
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/dashboard/admin/${item.id}`);
            }}
            sx={buttonOutlinedBorderRadiusFontWeightSx}
          >
            Chi tiết
          </LibIuhButton>
        </LibIuhStack>
      ),
    },
  ];

  if (isLoading) {
    return (
      <LibIuhStack sx={stackMinHeightAlignItemsSx}>
        <LibIuhCircularProgress sx={{ color: LIB_IUH_COLORS.primary, animation: `${shimmer} 1.5s ease-in-out infinite` }} />
      </LibIuhStack>
    );
  }

  if (!isAuthenticated) return null;

  // Thống kê nhanh
  const adminCount = users.filter((u) => u.role === "admin").length;
  const staffCount = users.filter((u) => u.role === "staff").length;
  const patronCount = users.filter((u) => u.role === "patron").length;
  const faceCount = users.filter((u) => u.has_face).length;
  const noFaceCount = Math.max(0, total - faceCount);
  const faceRate = total > 0 ? Math.round((faceCount / total) * 100) : 0;

  return (
    <LibIuhStack spacing={3} sx={stackMaxWidthMxSx}>
      {/* 1. Header chuẩn IUH */}
      <LibIuhBox sx={staggerSx(0)}>
        <LibIuhPageHeader
          title="Danh sách người dùng"
          subtitle="Quản lý tài khoản quản trị, nhân viên thư viện và độc giả; kiểm soát độ phủ sinh trắc học Face-ID."
          icon={AdminPanelSettingsOutlinedIcon}
          actions={
            <LibIuhStack direction="row" spacing={1.5} sx={stackFlexWrapGapSx}>
              <LibIuhTooltip title={!canExportUsers ? getPermissionDeniedReason("settings", "print") : ""}>
                <span>
                  <LibIuhButton
                    variant="outlined"
                    startIcon={<FileDownloadOutlinedIcon />}
                    disabled={!canExportUsers}
                    onClick={() => {
                      if (!canExportUsers) return;
                      handleExportCSV();
                    }}
                    sx={buttonOutlinedBorderRadiusFontWeightSx2}
                  >
                    Xuất CSV
                  </LibIuhButton>
                </span>
              </LibIuhTooltip>

              {canCreateUser && (
                <LibIuhCreateButton moduleName="người dùng"
                  variant="contained"
                  startIcon={<AddOutlinedIcon />}
                  onClick={() => {
                    setCreateError("");
                    setShowCreate(true);
                  }}
                  sx={{
                    borderRadius: 2,
                    fontWeight: 700,
                  }}
                ></LibIuhCreateButton>
              )}

              <LibIuhIconButton
                onClick={load}
                size="small"
                title="Làm mới danh sách"
                sx={iconButtonBorderBorderColorSx}
              >
                <RefreshOutlinedIcon fontSize="small" />
              </LibIuhIconButton>
            </LibIuhStack>
          }
        />
      </LibIuhBox>
<LibIuhPageBody>

      {/* 2. Thống kê 4 KPI cốt lõi */}
      <LibIuhBox
        sx={boxLayoutSx}
      >
        {/* KPI 1: Đã kích hoạt Face-ID */}
        <LibIuhPaper
          elevation={0}
          sx={{
            p: 2.5,
            borderRadius: 3.5,
            border: "1px solid",
            borderColor: alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.3),
            background: `linear-gradient(135deg, ${alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.05)} 0%, #FFFFFF 100%)`,
            boxShadow: "0 4px 18px rgba(16, 185, 129, 0.08)",
          }}
        >
          <LibIuhStack direction="row" sx={stackJustifyContentAlignItemsSx}>
            <LibIuhBox>
              <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx}>
                Đã có Face-ID (AI)
              </LibIuhTypography>
              <LibIuhTypography variant="h4" sx={typographyH4FontWeightColorSx}>
                {faceCount}
              </LibIuhTypography>
            </LibIuhBox>
            <LibIuhAvatar sx={{ bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.15), color: LIB_IUH_LEGACY_COLORS["#059669"], width: 44, height: 44 }}>
              <FaceRetouchingNaturalOutlinedIcon />
            </LibIuhAvatar>
          </LibIuhStack>
          <LibIuhBox sx={boxWidthMbSx}>
            <LibIuhLinearProgress
              variant="determinate"
              value={faceRate}
              sx={{
                height: 6,
                borderRadius: 1,
                bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.15),
                "& .MuiLinearProgress-bar": { bgcolor: LIB_IUH_LEGACY_COLORS["#10B981"] },
              }}
            />
          </LibIuhBox>
          <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx5}>
            ✓ Đạt {faceRate}% độ phủ sinh trắc học
          </LibIuhTypography>
        </LibIuhPaper>

        {/* KPI 2: Chưa có khuôn mặt */}
        <LibIuhPaper
          elevation={0}
          sx={{
            p: 2.5,
            borderRadius: 3.5,
            border: "1px solid",
            borderColor: noFaceCount > 0 ? alpha(LIB_IUH_LEGACY_COLORS["#D97706"], 0.3) : "divider",
            background: noFaceCount > 0 ? `linear-gradient(135deg, ${alpha(LIB_IUH_LEGACY_COLORS["#D97706"], 0.05)} 0%, #FFFFFF 100%)` : "background.paper",
            boxShadow: "0 4px 18px rgba(0,0,0,0.04)",
          }}
        >
          <LibIuhStack direction="row" sx={stackJustifyContentAlignItemsSx}>
            <LibIuhBox>
              <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx}>
                Chưa có khuôn mặt
              </LibIuhTypography>
              <LibIuhTypography variant="h4" sx={{ fontWeight: 900, color: noFaceCount > 0 ? LIB_IUH_LEGACY_COLORS["#B45309"] : LIB_IUH_LEGACY_COLORS["#64748B"], my: 0.5 }}>
                {noFaceCount}
              </LibIuhTypography>
            </LibIuhBox>
            <LibIuhAvatar sx={{ bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#D97706"], 0.15), color: LIB_IUH_LEGACY_COLORS["#D97706"], width: 44, height: 44 }}>
              <AccountBoxOutlinedIcon />
            </LibIuhAvatar>
          </LibIuhStack>
          <LibIuhTypography variant="caption" sx={{ fontWeight: 700, color: noFaceCount > 0 ? LIB_IUH_LEGACY_COLORS["#D97706"] : "text.secondary", display: "block", mt: 1 }}>
            {noFaceCount > 0 ? `⚠ Cần bổ sung mẫu ảnh cho ${noFaceCount} người` : "✓ 100% đã đăng ký khuôn mặt"}
          </LibIuhTypography>
        </LibIuhPaper>

        {/* KPI 3: Cán bộ & Nhân viên */}
        <LibIuhPaper
          elevation={0}
          sx={{
            p: 2.5,
            borderRadius: 3.5,
            border: "1px solid",
            borderColor: alpha(LIB_IUH_COLORS.text, 0.2),
            background: `linear-gradient(135deg, ${alpha(LIB_IUH_COLORS.text, 0.04)} 0%, #FFFFFF 100%)`,
            boxShadow: "0 4px 18px rgba(10, 37, 64, 0.06)",
          }}
        >
          <LibIuhStack direction="row" sx={stackJustifyContentAlignItemsSx}>
            <LibIuhBox>
              <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx}>
                Đội ngũ Quản trị & Trực ca
              </LibIuhTypography>
              <LibIuhTypography variant="h4" sx={typographyH4FontWeightColorSx2}>
                {adminCount + staffCount}
              </LibIuhTypography>
            </LibIuhBox>
            <LibIuhAvatar sx={{ bgcolor: alpha(LIB_IUH_COLORS.text, 0.12), color: LIB_IUH_COLORS.text, width: 44, height: 44 }}>
              <SupervisorAccountOutlinedIcon />
            </LibIuhAvatar>
          </LibIuhStack>
          <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx2}>
            {adminCount} Quản trị viên (Admin) · {staffCount} Nhân viên
          </LibIuhTypography>
        </LibIuhPaper>

        {/* KPI 4: Tổng số Độc giả */}
        <LibIuhPaper
          elevation={0}
          sx={{
            p: 2.5,
            borderRadius: 3.5,
            border: "1px solid",
            borderColor: alpha(LIB_IUH_COLORS.primary, 0.2),
            background: `linear-gradient(135deg, ${alpha(LIB_IUH_COLORS.primary, 0.04)} 0%, #FFFFFF 100%)`,
            boxShadow: "0 4px 18px rgba(48, 79, 254, 0.06)",
          }}
        >
          <LibIuhStack direction="row" sx={stackJustifyContentAlignItemsSx}>
            <LibIuhBox>
              <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx}>
                Tổng độc giả & bạn đọc
              </LibIuhTypography>
              <LibIuhTypography variant="h4" sx={typographyH4FontWeightColorSx3}>
                {patronCount}
              </LibIuhTypography>
            </LibIuhBox>
            <LibIuhAvatar sx={{ bgcolor: alpha(LIB_IUH_COLORS.primary, 0.12), color: LIB_IUH_COLORS.primary, width: 44, height: 44 }}>
              <SchoolOutlinedIcon />
            </LibIuhAvatar>
          </LibIuhStack>
          <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx2}>
            Sinh viên & Giảng viên toàn trường
          </LibIuhTypography>
        </LibIuhPaper>
      </LibIuhBox>

      {/* 3. Bảng dữ liệu người dùng & Bộ lọc Đa năng */}
      <LibIuhDashboardCard title="" noPadding>
        <LibIuhFilterTabs value={statusFilter} onChange={value => { setStatusFilter(value as typeof statusFilter); setPage(0); }} options={[
          { value: "all", label: "Tất cả", count: users.length },
          { value: "active", label: "Hoạt động", tone: "success", count: users.filter(u => u.status === "active").length },
          { value: "suspended", label: "Tạm khóa", tone: "error", count: users.filter(u => u.status === "suspended").length },
          { value: "deleted", label: "Đã xóa", tone: "error", count: users.filter(u => u.status === "deleted").length },
        ]} />
        <LibIuhStack spacing={2} sx={stackPBorderBottomSx}>
          {/* Hàng 1: Search + Role Tabs */}
          <LibIuhStack
            direction={{ xs: "column", md: "row" }}
            spacing={2}
            sx={stackAlignItemsJustifyContentSx}
          >
            <LibIuhSearchField
              value={search}
              onChange={setSearch}
              placeholder="Tìm theo họ tên, email, mã sinh viên/nhân viên..."
            />

            <LibIuhToggleButtonGroup
              value={roleFilter}
              exclusive
              onChange={(_, v) => v && setRoleFilter(v)}
              size="small"
              sx={{
                flexShrink: 0,
                bgcolor: alpha(theme.palette.background.default, 0.7),
                p: 0.5,
                borderRadius: 1,
                "& .MuiToggleButton-root": {
                  px: 2,
                  py: 0.6,
                  borderRadius: 1,
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: "0.82rem",
                  border: "none",
                  "&.Mui-selected": {
                    bgcolor: "background.paper",
                    color: "primary.main",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                  },
                },
              }}
            >
              <LibIuhToggleButton value="all">Tất cả ({total})</LibIuhToggleButton>
              <LibIuhToggleButton value="admin">Admin ({adminCount})</LibIuhToggleButton>
              <LibIuhToggleButton value="staff">Nhân viên ({staffCount})</LibIuhToggleButton>
              <LibIuhToggleButton value="patron">Độc giả ({patronCount})</LibIuhToggleButton>
            </LibIuhToggleButtonGroup>
          </LibIuhStack>

          {/* Hàng 2: Bộ lọc nhanh Face-ID & Trạng thái */}
          <LibIuhStack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            sx={stackAlignItemsJustifyContentSx2}
          >
            <LibIuhStack direction="row" spacing={1} sx={stackAlignItemsFlexWrapSx}>
              <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx3}>
                LỌC THEO:
              </LibIuhTypography>

              {/* Lọc Face-ID */}
              <LibIuhChip
                size="small"
                label="Đã có Face-ID"
                onClick={() => setFaceFilter((prev) => (prev === "has_face" ? "all" : "has_face"))}
                color={faceFilter === "has_face" ? "success" : "default"}
                variant={faceFilter === "has_face" ? "filled" : "outlined"}
                icon={<CheckCircleOutlinedIcon sx={arrowForwardIconFontSizeSx} />}
                sx={chipBorderRadiusFontWeightSx}
              />

              <LibIuhChip
                size="small"
                label="Chưa có Face-ID"
                onClick={() => setFaceFilter((prev) => (prev === "no_face" ? "all" : "no_face"))}
                color={faceFilter === "no_face" ? "warning" : "default"}
                variant={faceFilter === "no_face" ? "filled" : "outlined"}
                icon={<RadioButtonUncheckedIcon sx={arrowForwardIconFontSizeSx} />}
                sx={chipBorderRadiusFontWeightSx}
              />

              <LibIuhDivider orientation="vertical" flexItem sx={dividerHeightMySx} />

              {/* Lọc Trạng thái */}
              <LibIuhChip
                size="small"
                label="Đang hoạt động"
                onClick={() => setStatusFilter((prev) => (prev === "active" ? "all" : "active"))}
                color={statusFilter === "active" ? "primary" : "default"}
                variant={statusFilter === "active" ? "filled" : "outlined"}
                sx={chipBorderRadiusFontWeightSx}
              />

              <LibIuhChip
                size="small"
                label="Tạm khóa"
                onClick={() => setStatusFilter((prev) => (prev === "suspended" ? "all" : "suspended"))}
                color={statusFilter === "suspended" ? "error" : "default"}
                variant={statusFilter === "suspended" ? "filled" : "outlined"}
                sx={chipBorderRadiusFontWeightSx}
              />

              {hasActiveFilters && (
                <LibIuhButton
                  size="small"
                  variant="text"
                  color="inherit"
                  startIcon={<FilterAltOffOutlinedIcon />}
                  onClick={resetFilters}
                  sx={buttonTextBorderRadiusFontWeightSx}
                >
                  Đặt lại lọc
                </LibIuhButton>
              )}
            </LibIuhStack>

            <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx4}>
              Hiển thị <strong>{filtered.length}</strong> / <strong>{total}</strong> thành viên
            </LibIuhTypography>
          </LibIuhStack>
        </LibIuhStack>

        <LibIuhBox sx={boxPSx}>
          <LibIuhDataTable<UserPublic>
            columns={columns}
            rowActions={row => [
              { key: "view", label: "Xem chi tiết", onClick: () => router.push("/dashboard/admin/" + row.id) },
              { key: "edit", label: "Chỉnh sửa thông tin", onClick: () => router.push("/dashboard/admin/" + row.id + "?action=edit") },
              { key: "delete", label: "Xóa", danger: true, onClick: () => router.push("/dashboard/admin/" + row.id + "?action=delete") },
            ]}
            rows={filtered}
            loading={loading}
            getRowId={(row) => row.id}
            onRowClick={(row) => router.push(`/dashboard/admin/${row.id}`)}
            emptyTitle="Không tìm thấy thành viên nào"
            emptyDescription="Thử tìm kiếm với từ khóa khác hoặc điều chỉnh các bộ lọc vai trò, trạng thái."
            page={page}
            rowsPerPage={rowsPerPage}
            totalCount={filtered.length}
            onPageChange={setPage}
            onRowsPerPageChange={(ps) => {
              setRowsPerPage(ps);
              setPage(0);
            }}
          />
        </LibIuhBox>
      </LibIuhDashboardCard>

      {/* 4. Drawer Thêm Thành Viên Mới */}
      <LibIuhDrawer
        anchor="right"
        open={showCreate}
        onClose={() => setShowCreate(false)}
        sx={drawerAppearanceSx}
      >
        {/* Header Drawer */}
        <LibIuhBox
          sx={{
            background: `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_LEGACY_COLORS["#A00000"]} 100%)`,
            p: 3,
            color: "white",
          }}
        >
          <LibIuhSpacedStack direction="row">
            <LibIuhBox>
              <LibIuhTypography variant="h6" sx={typographyH6FontWeightSx}>
                Thêm thành viên mới
              </LibIuhTypography>
              <LibIuhTypography variant="caption" sx={typographyCaptionOpacityMtSx}>
                Cấp tài khoản nhân sự thư viện hoặc quản trị viên hệ thống
              </LibIuhTypography>
            </LibIuhBox>
            <LibIuhIconButton
              onClick={() => setShowCreate(false)}
              size="small"
              sx={iconButtonColorBgcolorSx}
            >
              <CloseIcon />
            </LibIuhIconButton>
          </LibIuhSpacedStack>
        </LibIuhBox>

        {/* Nội dung Form */}
        <LibIuhBox sx={boxPFlexSx}>
          <LibIuhStack spacing={3.5}>
            {createError && (
              <LibIuhAlert severity="error" sx={alertBorderRadiusSx}>
                {createError}
              </LibIuhAlert>
            )}

            {/* Mục 1: Thông tin cá nhân */}
            <LibIuhBox>
              <LibIuhTypography
                variant="caption"
                sx={typographyCaptionColorMbSx}
              >
                1. Thông tin cá nhân & Danh tính
              </LibIuhTypography>

              <LibIuhStack spacing={2}>
                <LibIuhTextField
                  label="Họ và tên đầy đủ"
                  placeholder="vd: Nguyễn Văn An"
                  value={createForm.full_name}
                  onChange={(e) => setCreateForm({ ...createForm, full_name: e.target.value })}
                  fullWidth
                  slotProps={{
                    input: {
                      startAdornment: (
                        <LibIuhInputAdornment position="start">
                          <PersonOutlineOutlinedIcon sx={personOutlineOutlinedIconColorSx} />
                        </LibIuhInputAdornment>
                      ),
                    },
                  }}
                  sx={textFieldAppearanceSx}
                />

                <LibIuhTextField
                  label="Số điện thoại liên hệ"
                  placeholder="vd: 0912345678"
                  value={createForm.phone}
                  onChange={(e) => setCreateForm({ ...createForm, phone: e.target.value })}
                  fullWidth
                  slotProps={{
                    input: {
                      startAdornment: (
                        <LibIuhInputAdornment position="start">
                          <PhoneOutlinedIcon sx={personOutlineOutlinedIconColorSx} />
                        </LibIuhInputAdornment>
                      ),
                    },
                  }}
                  sx={textFieldAppearanceSx}
                />
              </LibIuhStack>
            </LibIuhBox>

            <LibIuhDivider />

            {/* Mục 2: Thông tin đăng nhập */}
            <LibIuhBox>
              <LibIuhTypography
                variant="caption"
                sx={typographyCaptionColorMbSx}
              >
                2. Thông tin đăng nhập hệ thống
              </LibIuhTypography>

              <LibIuhStack spacing={2}>
                <LibIuhTextField
                  label="Địa chỉ Email cơ quan"
                  type="email"
                  placeholder="nhanvien@thuvien.iuh.edu.vn"
                  value={createForm.email}
                  onChange={(e) => setCreateForm({ ...createForm, email: e.target.value })}
                  fullWidth
                  required
                  slotProps={{
                    input: {
                      startAdornment: (
                        <LibIuhInputAdornment position="start">
                          <EmailOutlinedIcon sx={personOutlineOutlinedIconColorSx} />
                        </LibIuhInputAdornment>
                      ),
                    },
                  }}
                  sx={textFieldAppearanceSx}
                />

                <LibIuhTextField
                  label="Mật khẩu khởi tạo"
                  type={showPassword ? "text" : "password"}
                  value={createForm.password}
                  onChange={(e) => setCreateForm({ ...createForm, password: e.target.value })}
                  fullWidth
                  required
                  slotProps={{
                    input: {
                      startAdornment: (
                        <LibIuhInputAdornment position="start">
                          <LockOutlinedIcon sx={personOutlineOutlinedIconColorSx} />
                        </LibIuhInputAdornment>
                      ),
                      endAdornment: (
                        <LibIuhInputAdornment position="end">
                          <LibIuhIconButton size="small" onClick={() => setShowPassword((p) => !p)} edge="end">
                            {showPassword ? <VisibilityOffOutlinedIcon fontSize="small" /> : <VisibilityOutlinedIcon fontSize="small" />}
                          </LibIuhIconButton>
                        </LibIuhInputAdornment>
                      ),
                    },
                  }}
                  helperText="Tối thiểu 6 ký tự. Người dùng có thể đổi lại sau khi đăng nhập."
                  sx={textFieldAppearanceSx}
                />

                <LibIuhButton
                  size="small"
                  variant="outlined"
                  startIcon={<AutoAwesomeOutlinedIcon />}
                  onClick={generateRandomPassword}
                  sx={buttonOutlinedAlignSelfBorderRadiusSx}
                >
                  Tự tạo mật khẩu an toàn
                </LibIuhButton>
              </LibIuhStack>
            </LibIuhBox>

            <LibIuhDivider />

            {/* Mục 3: Vai trò & Phân quyền */}
            <LibIuhBox>
              <LibIuhTypography
                variant="caption"
                sx={typographyCaptionColorMbSx}
              >
                3. Vai trò & Phạm vi phân quyền
              </LibIuhTypography>

              <LibIuhStack spacing={2}>
                {[
                  {
                    role: "staff",
                    label: "Nhân viên thư viện (Staff)",
                    desc: "Xử lý thủ tục mượn/trả sách, thu phí phạt, cấp phát thẻ độc giả và điểm danh cổng kiểm soát.",
                    icon: <BadgeOutlinedIcon sx={badgeOutlinedIconFontSizeSx} />,
                    color: LIB_IUH_COLORS.text,
                  },
                  {
                    role: "admin",
                    label: "Quản trị viên hệ thống (Admin)",
                    desc: "Toàn quyền quản trị cơ sở dữ liệu, quản lý nhân sự, phân quyền vai trò và chỉnh sửa cấu hình hệ thống.",
                    icon: <SupervisorAccountOutlinedIcon sx={badgeOutlinedIconFontSizeSx} />,
                    color: LIB_IUH_COLORS.primary,
                  },
                  ...customRoleOptions.map((c) => ({
                    role: c.role,
                    label: c.label,
                    desc: c.desc,
                    icon: <ShieldOutlinedIcon sx={badgeOutlinedIconFontSizeSx} />,
                    color: LIB_IUH_COLORS.primary,
                  })),
                ].map((opt) => {
                  const selected = createForm.role === opt.role;

                  return (
                    <LibIuhCard
                      key={opt.role}
                      variant="outlined"
                      sx={{
                        borderRadius: 1,
                        borderColor: selected ? opt.color : "divider",
                        borderWidth: selected ? 2 : 1,
                        bgcolor: selected ? alpha(opt.color, 0.04) : "background.paper",
                        transition: "all 0.2s ease",
                      }}
                    >
                      <CardActionArea
                        onClick={() => setCreateForm({ ...createForm, role: opt.role })}
                        sx={cardActionAreaLayoutSx}
                      >
                        <LibIuhAvatar
                          sx={{
                            bgcolor: selected ? opt.color : "action.selected",
                            color: selected ? LIB_IUH_COLORS.white : "text.secondary",
                            width: 44,
                            height: 44,
                          }}
                        >
                          {opt.icon}
                        </LibIuhAvatar>
                        <LibIuhBox sx={boxFlexSx}>
                          <LibIuhTypography variant="subtitle2" sx={{ fontWeight: 700, color: selected ? opt.color : "text.primary" }}>
                            {opt.label}
                          </LibIuhTypography>
                          <LibIuhTypography variant="caption" sx={typographyCaptionColorMtSx}>
                            {opt.desc}
                          </LibIuhTypography>
                        </LibIuhBox>
                      </CardActionArea>
                    </LibIuhCard>
                  );
                })}
              </LibIuhStack>
            </LibIuhBox>
          </LibIuhStack>
        </LibIuhBox>

        {/* Footer Drawer */}
        <LibIuhBox sx={boxPBgcolorSx}>
          <LibIuhStack direction="row" spacing={2}>
            <LibIuhButton
              variant="outlined"
              color="inherit"
              onClick={() => setShowCreate(false)}
              fullWidth
              sx={buttonOutlinedBorderRadiusFontWeightSx3}
            >
              Hủy bỏ
            </LibIuhButton>
            <LibIuhCreateButton moduleName="người dùng"
              variant="contained"
              disabled={creating}
              onClick={handleCreate}
              startIcon={creating ? <LibIuhCircularProgress size={16} sx={circularProgressColorSx} /> : <AddOutlinedIcon />}
              fullWidth
              sx={{
                borderRadius: 1,
                fontWeight: 700,
              }}
            >{creating ? "Đang xử lý..." : "Thêm mới người dùng"}</LibIuhCreateButton>
          </LibIuhStack>
        </LibIuhBox>
      </LibIuhDrawer>
    </LibIuhPageBody>
</LibIuhStack>
  );
}
