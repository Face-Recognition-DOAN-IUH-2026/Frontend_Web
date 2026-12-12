"use client";
import type { RolePermissionsTabProps, SystemResource, CrudAction, RolePermissionConfig, RouteCategory } from "@/interface/Ipermission";
export type { RolePermissionsTabProps } from "@/interface/Ipermission";
import LibIuhCreateButton from "@/shared/LibIuhCreateButton";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhBox, LibIuhButton, LibIuhCheckbox, LibIuhChip, LibIuhIconButton, LibIuhInputAdornment, LibIuhMenuItem, LibIuhPaper, LibIuhSelect, LibIuhStack, LibIuhSwitch, LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableContainer, LibIuhTableHead, LibIuhTableRow, LibIuhTextField, LibIuhTooltip, LibIuhTypography, LibIuhCircularProgress, LibIuhCenteredStack, LibIuhBoldText } from "@/shared/primitives";
import React, { useMemo } from "react";
import { alpha, useTheme } from "@mui/material";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import AddCircleOutlineOutlinedIcon from "@mui/icons-material/AddCircleOutlineOutlined";
import SearchIcon from "@mui/icons-material/Search";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import LocalLibraryOutlinedIcon from "@mui/icons-material/LocalLibraryOutlined";
import AssignmentReturnOutlinedIcon from "@mui/icons-material/AssignmentReturnOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import FaceRetouchingNaturalOutlinedIcon from "@mui/icons-material/FaceRetouchingNaturalOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import UnfoldMoreIcon from "@mui/icons-material/UnfoldMore";
import UnfoldLessIcon from "@mui/icons-material/UnfoldLess";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

import { ALL_RESOURCES, RESOURCE_LABELS, CATEGORY_LABELS, isActionSupported, type ALL_ROUTES } from "@/interface";
import { styled } from "@mui/material/styles";

const autoAwesomeOutlinedIconColorFontSizeSx = { color: LIB_IUH_LEGACY_COLORS["#059669"], fontSize: 20 } as const;
const tableCellFontWeightWidthSx7 = { fontWeight: 700, width: "8.5%", py: 1.25, color: LIB_IUH_LEGACY_COLORS["#16A34A"] } as const;
const tableCellFontWeightWidthSx8 = { fontWeight: 700, width: "8.5%", py: 1.25, color: LIB_IUH_LEGACY_COLORS["#D97706"] } as const;
const tableCellFontWeightWidthSx9 = { fontWeight: 700, width: "10%", py: 1.25, color: LIB_IUH_LEGACY_COLORS["#7C3AED"] } as const;
const tableCellFontWeightWidthSx10 = { fontWeight: 700, width: "10%", py: 1.25, color: LIB_IUH_LEGACY_COLORS["#0284C7"] } as const;
const tableCellFontWeightWidthSx11 = { fontWeight: 700, width: "8.5%", py: 1.25, color: LIB_IUH_LEGACY_COLORS["#DC2626"] } as const;

const localLibraryOutlinedIconFontSizeSx = { fontSize: 18 } as const;
const boxLayoutSx = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", lg: "280px 1fr" },
  gap: 2.5,
  alignItems: "start",
} as const;
const paperOutlinedBorderRadiusBorderColorSx = {
  borderRadius: 2,
  borderColor: "divider",
  bgcolor: "background.paper",
  overflow: "hidden",
  position: { xs: "static", lg: "sticky" },
  top: 84,
  zIndex: 2,
} as const;
const typographySubtitle2FontWeightFontSizeSx = { fontWeight: 700, fontSize: "0.85rem" } as const;
const stackPSx = { p: 1.5 } as const;
const stackAlignItemsMinWidthSx = { alignItems: "center", minWidth: 0 } as const;
const typographyCaptionFontSizeDisplaySx = {
  fontSize: "0.7rem",
  display: "block",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
} as const;
const boxPPtSx = { p: 1.5, pt: 0 } as const;
const createButtonOutlinedTextTransformFontWeightSx = {
  textTransform: "none",
  fontWeight: 600,
  fontSize: "0.8rem",
  borderRadius: 1.5,
  borderColor: "divider",
  color: "text.primary",
  "&:hover": { borderColor: "primary.main", bgcolor: "action.hover" },
} as const;
const paperOutlinedLayoutSx = {
  p: 2,
  borderRadius: 2,
  borderColor: "divider",
  bgcolor: "background.paper",
  display: "flex",
  flexDirection: { xs: "column", sm: "row" },
  justifyContent: "space-between",
  alignItems: { xs: "flex-start", sm: "center" },
  gap: 1.5,
} as const;
const typographySubtitle1FontWeightFontFamilySx = { fontWeight: 700, fontFamily: "Wix Madefor Display, sans-serif" } as const;
const chipHeightFontSizeSx = { height: 20, fontSize: "0.65rem", fontWeight: 700, borderRadius: 1 } as const;
const typographyBody2FontSizeMtSx = { fontSize: "0.82rem", mt: 0.25 } as const;
const chipOutlinedFontWeightHeightSx = { fontWeight: 700, height: 26 } as const;
const stackAlignItemsJustifyContentSx = { alignItems: { xs: "flex-start", md: "center" }, justifyContent: "space-between", mb: 1.5 } as const;
const boxLayoutSx2 = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
  gap: 1.5,
} as const;
const stackAlignItemsMbSx = { alignItems: "center", mb: 0.75 } as const;
const assignmentReturnOutlinedIconFontSizeSx = { fontSize: 16 } as const;
const typographySubtitle2FontWeightFontSizeSx2 = { fontWeight: 700, fontSize: "0.82rem" } as const;
const typographyCaptionColorFontSizeSx = { color: "text.secondary", fontSize: "0.74rem", display: "block", mb: 1.5 } as const;
const paperOutlinedBorderRadiusBorderColorSx2 = {
  borderRadius: 2,
  borderColor: "divider",
  bgcolor: "background.paper",
  overflow: "hidden",
} as const;
const LibIuhPaperOutlinedBorderRadiusBorderColor2 = styled(LibIuhPaper)(({ theme }) => theme.unstable_sx(paperOutlinedBorderRadiusBorderColorSx2)) as typeof LibIuhPaper;
const typographySubtitle2FontWeightFontSizeSx3 = { fontWeight: 700, fontSize: "0.88rem" } as const;
const tableCellFontWeightWidthSx = { fontWeight: 700, width: "30%", py: 1.25 } as const;
const tableCellFontWeightWidthSx2 = { fontWeight: 700, width: "8.5%", py: 1.25 } as const;
const tableCellFontWeightWidthSx3 = { fontWeight: 700, width: "16%", py: 1.25 } as const;
const tableRowAppearanceSx = {
  "&:last-child td, &:last-child th": { border: 0 },
} as const;
const tableCellPySx = { py: 1.25 } as const;
const typographyBody2FontWeightFontSizeSx = { fontWeight: 700, fontSize: "0.85rem", color: "text.primary" } as const;
const typographyCaptionColorFontSizeSx2 = { color: "text.secondary", fontSize: "0.72rem", display: "block" } as const;
const stackMtFlexWrapSx = { mt: 0.75, flexWrap: "wrap" } as const;
const tableCellPySx2 = { py: 1 } as const;
const chipHeightFontSizeSx2 = { height: 20, fontSize: "0.65rem", fontWeight: 700 } as const;
const stackJustifyContentSx = { justifyContent: "flex-end" } as const;
const chipOutlinedHeightFontSizeSx = {
  height: 22,
  fontSize: "0.72rem",
  fontWeight: 600,
  borderColor: "divider",
  color: "text.secondary",
  "&:hover": { bgcolor: "action.hover" },
} as const;
const stackWidthSx = { width: { xs: "100%", lg: "auto" }, flexWrap: "wrap", gap: 1, alignItems: "center" } as const;
const searchIconFontSizeColorSx = { fontSize: 16, color: "text.secondary" } as const;
const selectHeightFontSizeSx = {
  height: 32,
  fontSize: "0.78rem",
  bgcolor: "background.paper",
  borderRadius: 1.5,
} as const;
const buttonOutlinedFontSizeTextTransformSx = { fontSize: "0.72rem", textTransform: "none", borderRadius: 1.5, px: 1.25, height: 32, flexShrink: 0 } as const;
const LibIuhButtonOutlinedFontSizeTextTransform = styled(LibIuhButton)(({ theme }) => theme.unstable_sx(buttonOutlinedFontSizeTextTransformSx)) as typeof LibIuhButton;
const unfoldMoreIconFontSizeSx = { fontSize: 14 } as const;
const tableContainerMaxHeightSx = { maxHeight: 520 } as const;
const tableCellFontWeightWidthSx4 = { fontWeight: 700, width: "42%", py: 1.25 } as const;
const tableCellFontWeightWidthSx5 = { fontWeight: 700, width: "36%", py: 1.25 } as const;
const tableCellFontWeightWidthSx6 = { fontWeight: 700, width: "22%", py: 1.25 } as const;
const boxLayoutSx3 = { color: "text.secondary", display: "flex", alignItems: "center" } as const;
const boxLayoutSx4 = { color: "primary.main", display: "flex", alignItems: "center" } as const;
const typographyCaptionColorFontSizeSx3 = { color: "text.secondary", fontSize: "0.72rem", fontStyle: "italic", ml: 1 } as const;
const stackJustifyContentSx2 = { justifyContent: "center" } as const;
const buttonTextFontSizePySx = { fontSize: "0.68rem", py: 0.1, px: 0.75, minWidth: 0, textTransform: "none", fontWeight: 700 } as const;
const buttonTextFontSizePySx2 = { fontSize: "0.68rem", py: 0.1, px: 0.75, minWidth: 0, textTransform: "none", color: "text.secondary" } as const;
const tableCellPyPlSx = { py: 1.1, pl: 3.5 } as const;
const typographyBody2FontWeightFontSizeSx2 = { fontWeight: 600, fontSize: "0.84rem", color: "text.primary" } as const;
const typographyCaptionColorFontSizeSx4 = { color: "text.secondary", fontSize: "0.7rem" } as const;
const tableCellPySx3 = { py: 1.1 } as const;
const typographyCaptionColorFontSizeSx5 = { color: "text.secondary", fontSize: "0.78rem" } as const;
const stackAlignItemsJustifyContentSx2 = { alignItems: "center", justifyContent: "center" } as const;
const buttonContainedBorderRadiusTextTransformSx = {
  borderRadius: 1.5,
  textTransform: "none",
  fontWeight: 700,
  px: 3,
  whiteSpace: "nowrap",
  boxShadow: "0 2px 8px rgba(48, 79, 254,0.3)",
} as const;

const CATEGORY_ORDER: RouteCategory[] = [
  "library",
  "circulation",
  "personnel",
  "ai_vision",
  "admin",
];

const CATEGORY_ICONS: Record<RouteCategory, React.ReactNode> = {
  library: <LocalLibraryOutlinedIcon sx={localLibraryOutlinedIconFontSizeSx} />,
  circulation: <AssignmentReturnOutlinedIcon sx={localLibraryOutlinedIconFontSizeSx} />,
  personnel: <CalendarMonthOutlinedIcon sx={localLibraryOutlinedIconFontSizeSx} />,
  ai_vision: <FaceRetouchingNaturalOutlinedIcon sx={localLibraryOutlinedIconFontSizeSx} />,
  admin: <ShieldOutlinedIcon sx={localLibraryOutlinedIconFontSizeSx} />,
};

export const RESOURCE_RELATED_ROUTES: Record<SystemResource, { label: string; path: string }[]> = {
  borrows: [
    { label: "Quầy mượn", path: "/borrow" },
    { label: "Quầy trả", path: "/return" },
    { label: "Nhật ký vào ra", path: "/history" },
    { label: "Đang có mặt", path: "/active" },
  ],
  patrons: [
    { label: "Quản lý bạn đọc", path: "/patrons" },
    { label: "Cổng Kiosk", path: "/gate" },
  ],
  books: [
    { label: "Kho sách", path: "/books" },
    { label: "3D Tour", path: "/library/vr-tour" },
  ],
  schedules: [
    { label: "Lịch trực thủ thư", path: "/staff-schedules" },
    { label: "Hồ sơ cá nhân", path: "/profile" },
    { label: "Thông báo", path: "/notifications" },
  ],
  ai_tools: [
    { label: "Trợ lý AI", path: "/ai-assistant" },
    { label: "Kho tri thức RAG", path: "/knowledge-base" },
    { label: "Đăng ký mặt", path: "/enroll" },
    { label: "Xác thực 1:1", path: "/verify" },
  ],
  settings: [
    { label: "Quản trị người dùng", path: "/dashboard/admin" },
    { label: "Phân quyền động", path: "/dynamic-admin" },
    { label: "Cài đặt tham số", path: "/settings" },
  ],
  stats: [
    { label: "Tổng quan KPI", path: "/dashboard" },
    { label: "Báo cáo số liệu", path: "/stats" },
  ],
};

export function RolePermissionsTab({
  roles,
  selectedRole,
  setSelectedRole,
  activeRoleConfig,
  filteredRoutes,
  routeSearch,
  setRouteSearch,
  routeFilter,
  setRouteFilter,
  handleToggleRouteForRole,
  handleToggleAllRoutesForRole,
  handleToggleCategoryRoutesForRole,
  handleToggleCrudForRole,
  handleSetResourcePresetForRole,
  handleSaveRoleConfig,
  handleApplyRoleTemplate,
  handleDeleteCustomRole,
  saving,
  setOpenNewRoleModal,
}: RolePermissionsTabProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const primaryColor = theme.palette.primary.main;
  const isAdmin = selectedRole === "admin";
  const isSystemRole = selectedRole === "admin" || selectedRole === "staff" || selectedRole === "patron";
  const [confirmDeleteRole, setConfirmDeleteRole] = React.useState<string | null>(null);

  const roleKeys = useMemo(() => Object.keys(roles), [roles]);

  // State to expand/collapse categories in Section 2 (Default: all expanded)
  const [collapsedCategories, setCollapsedCategories] = React.useState<Record<string, boolean>>({});

  const toggleCategoryCollapse = (cat: string) => {
    setCollapsedCategories((prev) => ({
      ...prev,
      [cat]: !prev[cat],
    }));
  };

  const areAllCollapsed = useMemo(() => {
    return CATEGORY_ORDER.every((c) => Boolean(collapsedCategories[c]));
  }, [collapsedCategories]);

  const handleToggleAllCollapse = () => {
    const nextVal = !areAllCollapsed;
    const next: Record<string, boolean> = {};
    CATEGORY_ORDER.forEach((c) => {
      next[c] = nextVal;
    });
    setCollapsedCategories(next);
  };

  return (
    <LibIuhBox
      sx={boxLayoutSx}
    >
      {/* ── LEFT PANEL: Role Master Selector (Sticky on desktop) ────────────── */}
      <LibIuhPaper
        variant="outlined"
        sx={paperOutlinedBorderRadiusBorderColorSx}
      >
        <LibIuhBox
          sx={{
            p: 2,
            borderBottom: 1,
            borderColor: "divider",
            bgcolor: isDark ? "background.default" : LIB_IUH_LEGACY_COLORS["#F8FAFC"],
          }}
        >
          <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightFontSizeSx}>
            Danh sách chức vụ ({roleKeys.length})
          </LibIuhTypography>
          <LibIuhTypography variant="caption" color="text.secondary">
            Chọn chức vụ để thiết lập cấu hình quyền mẫu
          </LibIuhTypography>
        </LibIuhBox>

        <LibIuhStack spacing={0.5} sx={stackPSx}>
          {roleKeys.map((rKey) => {
            const rConfig = roles[rKey];
            const isSelected = selectedRole === rKey;
            const isSystemRole = rKey === "admin" || rKey === "staff" || rKey === "patron";

            return (
              <LibIuhBox
                key={rKey}
                onClick={() => setSelectedRole(rKey)}
                sx={{
                  p: 1.5,
                  borderRadius: 1.5,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  bgcolor: isSelected
                    ? alpha(primaryColor, isDark ? 0.15 : 0.08)
                    : "transparent",
                  border: "1px solid",
                  borderColor: isSelected
                    ? primaryColor
                    : "transparent",
                  borderLeft: isSelected
                    ? `4px solid ${primaryColor}`
                    : "4px solid transparent",
                  transition: "all 0.15s ease",
                  "&:hover": {
                    bgcolor: isSelected
                      ? alpha(primaryColor, isDark ? 0.2 : 0.12)
                      : "action.hover",
                  },
                }}
              >
                <LibIuhStack direction="row" spacing={1.5} sx={stackAlignItemsMinWidthSx}>
                  <LibIuhBox
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: 1,
                      bgcolor: isSelected
                        ? primaryColor
                        : alpha(theme.palette.text.secondary, 0.1),
                      color: isSelected ? LIB_IUH_COLORS.white : "text.secondary",
                      display: "grid",
                      placeItems: "center",
                      flexShrink: 0,
                    }}
                  >
                    {rKey === "admin" ? (
                      <AdminPanelSettingsOutlinedIcon sx={localLibraryOutlinedIconFontSizeSx} />
                    ) : (
                      <PersonOutlineOutlinedIcon sx={localLibraryOutlinedIconFontSizeSx} />
                    )}
                  </LibIuhBox>
                  <LibIuhBox>
                    <LibIuhTypography
                      variant="body2"
                      sx={{
                        fontWeight: isSelected ? 800 : 600,
                        fontSize: "0.84rem",
                        color: isSelected ? "primary.main" : "text.primary",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {rConfig?.label || rKey}
                    </LibIuhTypography>
                    <LibIuhTypography
                      variant="caption"
                      color="text.secondary"
                      sx={typographyCaptionFontSizeDisplaySx}
                    >
                      Mã hệ thống: {rKey}
                    </LibIuhTypography>
                  </LibIuhBox>
                </LibIuhStack>

                <LibIuhChip
                  size="small"
                  label={isSystemRole ? "Hệ thống" : "Tùy biến"}
                  variant={isSystemRole ? "filled" : "outlined"}
                  sx={{
                    height: 18,
                    fontSize: "0.62rem",
                    fontWeight: 700,
                    borderRadius: 1,
                    bgcolor: isSystemRole
                      ? alpha(primaryColor, 0.1)
                      : "transparent",
                    color: isSystemRole ? "primary.main" : "text.secondary",
                    borderColor: "divider",
                  }}
                />
              </LibIuhBox>
            );
          })}
        </LibIuhStack>

        <LibIuhBox sx={boxPPtSx}>
          <LibIuhCreateButton moduleName="chức vụ"
            fullWidth
            size="small"
            variant="outlined"
            startIcon={<AddCircleOutlineOutlinedIcon />}
            onClick={() => setOpenNewRoleModal(true)}
            sx={createButtonOutlinedTextTransformFontWeightSx}
          ></LibIuhCreateButton>
        </LibIuhBox>
      </LibIuhPaper>

      {/* ── RIGHT PANEL: Permissions Matrix Detail ────────────────────────── */}
      <LibIuhStack spacing={2.5}>
        {/* Active Role Notice / Description */}
        <LibIuhPaper
          variant="outlined"
          sx={paperOutlinedLayoutSx}
        >
          <LibIuhBox>
            <LibIuhCenteredStack direction="row" spacing={1}>
              <LibIuhTypography variant="subtitle1" sx={typographySubtitle1FontWeightFontFamilySx}>
                {activeRoleConfig.label}
              </LibIuhTypography>
              <LibIuhChip
                size="small"
                label={isAdmin ? "CHỨC VỤ HỆ THỐNG" : "NHÓM THỦ THƯ"}
                color={isAdmin ? "primary" : "default"}
                sx={chipHeightFontSizeSx}
              />
            </LibIuhCenteredStack>
            <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2FontSizeMtSx}>
              {activeRoleConfig.description || "Quyền hạn chuẩn áp dụng cho nhóm nhân sự này khi làm việc tại thư viện."}
            </LibIuhTypography>
          </LibIuhBox>

          {isAdmin ? (
            <LibIuhChip
              icon={<CheckCircleOutlineOutlinedIcon />}
              label="Toàn quyền quản trị viên"
              color="success"
              variant="outlined"
              size="small"
              sx={chipOutlinedFontWeightHeightSx}
            />
          ) : (
            <LibIuhTypography variant="caption" color="text.secondary">
              {(activeRoleConfig.allowedPages || []).length} màn hình thao tác • 7 phân hệ dữ liệu
            </LibIuhTypography>
          )}
        </LibIuhPaper>

        {/* ── 1-CLICK ROLE PRESETS FOR IUH LIBRARY STAFF ──────────────────── */}
        {!isAdmin && handleApplyRoleTemplate && (
          <LibIuhPaper
            variant="outlined"
            sx={{
              p: 2,
              borderRadius: 2,
              borderColor: alpha(primaryColor, 0.3),
              bgcolor: isDark ? alpha(primaryColor, 0.05) : LIB_IUH_LEGACY_COLORS["#F0FDF4"],
              borderWidth: "1.5px",
            }}
          >
            <LibIuhStack direction={{ xs: "column", md: "row" }} spacing={1} sx={stackAlignItemsJustifyContentSx}>
              <LibIuhBox>
                <LibIuhCenteredStack direction="row" spacing={1}>
                  <AutoAwesomeOutlinedIcon sx={autoAwesomeOutlinedIconColorFontSizeSx} />
                  <LibIuhTypography variant="subtitle2" sx={{ fontWeight: 700, color: isDark ? "text.primary" : LIB_IUH_LEGACY_COLORS["#065F46"], fontSize: "0.9rem" }}>
                    Thiết lập nhanh theo vị trí thực tế (1-Click Presets)
                  </LibIuhTypography>
                  <LibIuhChip label="Khuyên dùng cho Thư viện IUH" size="small" sx={{ height: 20, fontSize: "0.65rem", fontWeight: 700, bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#059669"], 0.15), color: LIB_IUH_LEGACY_COLORS["#059669"] }} />
                </LibIuhCenteredStack>
                <LibIuhTypography variant="caption" sx={{ color: isDark ? "text.secondary" : LIB_IUH_LEGACY_COLORS["#047857"], fontSize: "0.78rem" }}>
                  Tự động thiết lập màn hình và 6 hành động nghiệp vụ theo quy chuẩn thực tế, không cần bấm từng ô thủ công.
                </LibIuhTypography>
              </LibIuhBox>
            </LibIuhStack>

            <LibIuhBox
              sx={boxLayoutSx2}
            >
              {/* Preset 1: Quầy lưu hành */}
              <LibIuhPaper
                elevation={0}
                sx={{
                  p: 1.5,
                  borderRadius: 1.5,
                  border: "1px solid",
                  borderColor: isDark ? "divider" : alpha(LIB_IUH_LEGACY_COLORS["#059669"], 0.25),
                  bgcolor: isDark ? "background.paper" : LIB_IUH_COLORS.white,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "all 0.2s ease",
                  "&:hover": { borderColor: LIB_IUH_LEGACY_COLORS["#059669"], boxShadow: 1 },
                }}
              >
                <LibIuhBox>
                  <LibIuhStack direction="row" spacing={1} sx={stackAlignItemsMbSx}>
                    <LibIuhBox sx={{ width: 28, height: 28, borderRadius: 1, bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#059669"], 0.12), color: LIB_IUH_LEGACY_COLORS["#059669"], display: "grid", placeItems: "center" }}>
                      <AssignmentReturnOutlinedIcon sx={assignmentReturnOutlinedIconFontSizeSx} />
                    </LibIuhBox>
                    <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightFontSizeSx2}>
                      Quầy Lưu hành
                    </LibIuhTypography>
                  </LibIuhStack>
                  <LibIuhTypography variant="caption" sx={typographyCaptionColorFontSizeSx}>
                    Mượn/trả sách, quản lý độc giả, lập & in biên nhận mượn sách. Khóa quản trị & xóa sách.
                  </LibIuhTypography>
                </LibIuhBox>
                <LibIuhButton
                  size="small"
                  variant="outlined"
                  onClick={() => handleApplyRoleTemplate("circulation")}
                  sx={{
                    borderRadius: 1,
                    textTransform: "none",
                    fontWeight: 700,
                    fontSize: "0.75rem",
                    borderColor: LIB_IUH_LEGACY_COLORS["#059669"],
                    color: LIB_IUH_LEGACY_COLORS["#059669"],
                    "&:hover": { bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#059669"], 0.08), borderColor: LIB_IUH_LEGACY_COLORS["#047857"] },
                  }}
                >
                  Áp dụng mẫu này
                </LibIuhButton>
              </LibIuhPaper>

              {/* Preset 2: Kho & Biên mục */}
              <LibIuhPaper
                elevation={0}
                sx={{
                  p: 1.5,
                  borderRadius: 1.5,
                  border: "1px solid",
                  borderColor: isDark ? "divider" : alpha(LIB_IUH_LEGACY_COLORS["#0284C7"], 0.25),
                  bgcolor: isDark ? "background.paper" : LIB_IUH_COLORS.white,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "all 0.2s ease",
                  "&:hover": { borderColor: LIB_IUH_LEGACY_COLORS["#0284C7"], boxShadow: 1 },
                }}
              >
                <LibIuhBox>
                  <LibIuhStack direction="row" spacing={1} sx={stackAlignItemsMbSx}>
                    <LibIuhBox sx={{ width: 28, height: 28, borderRadius: 1, bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#0284C7"], 0.12), color: LIB_IUH_LEGACY_COLORS["#0284C7"], display: "grid", placeItems: "center" }}>
                      <MenuBookOutlinedIcon sx={assignmentReturnOutlinedIconFontSizeSx} />
                    </LibIuhBox>
                    <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightFontSizeSx2}>
                      Kho & Biên mục
                    </LibIuhTypography>
                  </LibIuhStack>
                  <LibIuhTypography variant="caption" sx={typographyCaptionColorFontSizeSx}>
                    Biên mục sách mới, in nhãn gáy barcode, kiểm kê kho & thống kê. Khóa phê duyệt mượn trả.
                  </LibIuhTypography>
                </LibIuhBox>
                <LibIuhButton
                  size="small"
                  variant="outlined"
                  onClick={() => handleApplyRoleTemplate("cataloging")}
                  sx={{
                    borderRadius: 1,
                    textTransform: "none",
                    fontWeight: 700,
                    fontSize: "0.75rem",
                    borderColor: LIB_IUH_LEGACY_COLORS["#0284C7"],
                    color: LIB_IUH_LEGACY_COLORS["#0284C7"],
                    "&:hover": { bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#0284C7"], 0.08), borderColor: LIB_IUH_LEGACY_COLORS["#0369A1"] },
                  }}
                >
                  Áp dụng mẫu này
                </LibIuhButton>
              </LibIuhPaper>

              {/* Preset 3: CTV Sinh viên */}
              <LibIuhPaper
                elevation={0}
                sx={{
                  p: 1.5,
                  borderRadius: 1.5,
                  border: "1px solid",
                  borderColor: isDark ? "divider" : alpha(LIB_IUH_LEGACY_COLORS["#D97706"], 0.25),
                  bgcolor: isDark ? "background.paper" : LIB_IUH_COLORS.white,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "all 0.2s ease",
                  "&:hover": { borderColor: LIB_IUH_LEGACY_COLORS["#D97706"], boxShadow: 1 },
                }}
              >
                <LibIuhBox>
                  <LibIuhStack direction="row" spacing={1} sx={stackAlignItemsMbSx}>
                    <LibIuhBox sx={{ width: 28, height: 28, borderRadius: 1, bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#D97706"], 0.12), color: LIB_IUH_LEGACY_COLORS["#D97706"], display: "grid", placeItems: "center" }}>
                      <SchoolOutlinedIcon sx={assignmentReturnOutlinedIconFontSizeSx} />
                    </LibIuhBox>
                    <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightFontSizeSx2}>
                      CTV Sinh viên
                    </LibIuhTypography>
                  </LibIuhStack>
                  <LibIuhTypography variant="caption" sx={typographyCaptionColorFontSizeSx}>
                    Hỗ trợ kiểm đếm kho, chỉ xem và tra cứu dữ liệu sách. Không sửa xóa dữ liệu thư viện.
                  </LibIuhTypography>
                </LibIuhBox>
                <LibIuhButton
                  size="small"
                  variant="outlined"
                  onClick={() => handleApplyRoleTemplate("assistant")}
                  sx={{
                    borderRadius: 1,
                    textTransform: "none",
                    fontWeight: 700,
                    fontSize: "0.75rem",
                    borderColor: LIB_IUH_LEGACY_COLORS["#D97706"],
                    color: LIB_IUH_LEGACY_COLORS["#D97706"],
                    "&:hover": { bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#D97706"], 0.08), borderColor: LIB_IUH_LEGACY_COLORS["#B45309"] },
                  }}
                >
                  Áp dụng mẫu này
                </LibIuhButton>
              </LibIuhPaper>
            </LibIuhBox>
          </LibIuhPaper>
        )}

        {/* 1. Quyền thao tác nghiệp vụ thư viện (Extended 6 actions) */}
        <LibIuhPaperOutlinedBorderRadiusBorderColor2
          variant="outlined"
        >
          <LibIuhBox
            sx={{
              px: 2.5,
              py: 1.75,
              borderBottom: 1,
              borderColor: "divider",
              bgcolor: isDark ? "background.default" : LIB_IUH_LEGACY_COLORS["#F8FAFC"],
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <LibIuhBox>
              <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightFontSizeSx3}>
                1. Quyền thao tác nghiệp vụ theo 7 Phân hệ Dữ liệu (Chi tiết 6 hành động)
              </LibIuhTypography>
              <LibIuhTypography variant="caption" color="text.secondary">
                Điều khiển 6 hành động (Xem, Thêm, Sửa, Duyệt, In, Xóa) cho 7 phân hệ dữ liệu lõi — chi phối toàn bộ 21 màn hình của thư viện.
              </LibIuhTypography>
            </LibIuhBox>
          </LibIuhBox>

          <LibIuhTableContainer>
            <LibIuhTable size="small">
              <LibIuhTableHead>
                <LibIuhTableRow sx={{ bgcolor: isDark ? alpha(LIB_IUH_COLORS.white, 0.02) : LIB_IUH_LEGACY_COLORS["#F1F5F9"] }}>
                  <LibIuhTableCell sx={tableCellFontWeightWidthSx}>Phân hệ nghiệp vụ & Các màn hình liên quan</LibIuhTableCell>
                  <LibIuhTableCell align="center" sx={tableCellFontWeightWidthSx2}>Xem</LibIuhTableCell>
                  <LibIuhTableCell align="center" sx={tableCellFontWeightWidthSx7}>
                    Thêm +
                  </LibIuhTableCell>
                  <LibIuhTableCell align="center" sx={tableCellFontWeightWidthSx8}>
                    Sửa ✎
                  </LibIuhTableCell>
                  <LibIuhTableCell align="center" sx={tableCellFontWeightWidthSx9}>
                    Duyệt ✦
                  </LibIuhTableCell>
                  <LibIuhTableCell align="center" sx={tableCellFontWeightWidthSx10}>
                    In ấn 🖨️
                  </LibIuhTableCell>
                  <LibIuhTableCell align="center" sx={tableCellFontWeightWidthSx11}>
                    Xóa ✕
                  </LibIuhTableCell>
                  <LibIuhTableCell align="right" sx={tableCellFontWeightWidthSx3}>Cài đặt nhanh</LibIuhTableCell>
                </LibIuhTableRow>
              </LibIuhTableHead>
              <LibIuhTableBody>
                {ALL_RESOURCES.map((res) => {
                  const crudPerms = activeRoleConfig.crud?.[res] || {
                    create: false,
                    read: false,
                    update: false,
                    delete: false,
                    approve: false,
                    print: false,
                  };

                  const relatedRoutes = RESOURCE_RELATED_ROUTES[res] || [];

                  return (
                    <LibIuhTableRow
                      key={res}
                      hover
                      sx={tableRowAppearanceSx}
                    >
                      <LibIuhTableCell sx={tableCellPySx}>
                        <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFontSizeSx}>
                          {RESOURCE_LABELS[res] || res}
                        </LibIuhTypography>
                        <LibIuhTypography
                          variant="caption"
                          sx={typographyCaptionColorFontSizeSx2}
                        >
                          {res === "books" && "Kho sách, tài liệu, in tem nhãn gáy & mã vạch barcode"}
                          {res === "patrons" && "Hồ sơ độc giả sinh viên, in thẻ thư viện & xét duyệt"}
                          {res === "borrows" && "Mượn/trả tài liệu, duyệt đơn online, in phiếu mượn trả"}
                          {res === "schedules" && "Bảng phân ca, lịch trực & công tác thủ thư"}
                          {res === "ai_tools" && "Trợ lý AI, đăng ký khuôn mặt, nhận diện 1:1 và 1:N"}
                          {res === "settings" && "Cấu hình số ngày mượn, hạn ngạch, phân quyền"}
                          {res === "stats" && "Báo cáo thống kê số liệu, in ấn lưu lượng & ấn phẩm"}
                        </LibIuhTypography>

                        {/* Badges showing which screens are covered by this data resource */}
                        <LibIuhStack direction="row" spacing={0.5} useFlexGap sx={stackMtFlexWrapSx}>
                          {relatedRoutes.map((r) => (
                            <LibIuhChip
                              key={r.path}
                              label={r.label}
                              size="small"
                              variant="outlined"
                              sx={{
                                height: 18,
                                fontSize: "0.62rem",
                                fontWeight: 600,
                                borderRadius: 0.75,
                                bgcolor: isDark ? alpha(LIB_IUH_COLORS.white, 0.04) : LIB_IUH_LEGACY_COLORS["#F1F5F9"],
                                borderColor: "divider",
                                color: "text.secondary",
                              }}
                            />
                          ))}
                        </LibIuhStack>
                      </LibIuhTableCell>

                      {/* Read */}
                      <LibIuhTableCell align="center" sx={tableCellPySx2}>
                        {isActionSupported(res, "read") ? (
                          <LibIuhCheckbox
                            size="small"
                            checked={isAdmin ? true : Boolean(crudPerms.read)}
                            disabled={isAdmin}
                            onChange={() => handleToggleCrudForRole(res, "read")}
                            color="primary"
                          />
                        ) : (
                          <LibIuhTooltip title="Phân hệ này không hỗ trợ thao tác này" arrow placement="top">
                            <LibIuhTypography variant="caption" color="text.disabled" sx={{ userSelect: "none" }}>—</LibIuhTypography>
                          </LibIuhTooltip>
                        )}
                      </LibIuhTableCell>

                      {/* Create */}
                      <LibIuhTableCell align="center" sx={tableCellPySx2}>
                        {isActionSupported(res, "create") ? (
                          <LibIuhCheckbox
                            size="small"
                            checked={isAdmin ? true : Boolean(crudPerms.create)}
                            disabled={isAdmin}
                            onChange={() => handleToggleCrudForRole(res, "create")}
                            color="success"
                          />
                        ) : (
                          <LibIuhTooltip title="Phân hệ này không hỗ trợ thao tác này" arrow placement="top">
                            <LibIuhTypography variant="caption" color="text.disabled" sx={{ userSelect: "none" }}>—</LibIuhTypography>
                          </LibIuhTooltip>
                        )}
                      </LibIuhTableCell>

                      {/* Update */}
                      <LibIuhTableCell align="center" sx={tableCellPySx2}>
                        {isActionSupported(res, "update") ? (
                          <LibIuhCheckbox
                            size="small"
                            checked={isAdmin ? true : Boolean(crudPerms.update)}
                            disabled={isAdmin}
                            onChange={() => handleToggleCrudForRole(res, "update")}
                            color="warning"
                          />
                        ) : (
                          <LibIuhTooltip title="Phân hệ này không hỗ trợ thao tác này" arrow placement="top">
                            <LibIuhTypography variant="caption" color="text.disabled" sx={{ userSelect: "none" }}>—</LibIuhTypography>
                          </LibIuhTooltip>
                        )}
                      </LibIuhTableCell>

                      {/* Approve (Duyệt) */}
                      <LibIuhTableCell align="center" sx={tableCellPySx2}>
                        {isActionSupported(res, "approve") ? (
                          <LibIuhCheckbox
                            size="small"
                            checked={isAdmin ? true : Boolean(crudPerms.approve)}
                            disabled={isAdmin}
                            onChange={() => handleToggleCrudForRole(res, "approve")}
                            sx={{
                              color: alpha(LIB_IUH_LEGACY_COLORS["#7C3AED"], 0.4),
                              "&.Mui-checked": { color: LIB_IUH_LEGACY_COLORS["#7C3AED"] },
                            }}
                          />
                        ) : (
                          <LibIuhTooltip title="Phân hệ này không hỗ trợ thao tác này" arrow placement="top">
                            <LibIuhTypography variant="caption" color="text.disabled" sx={{ userSelect: "none" }}>—</LibIuhTypography>
                          </LibIuhTooltip>
                        )}
                      </LibIuhTableCell>

                      {/* Print (In ấn) */}
                      <LibIuhTableCell align="center" sx={tableCellPySx2}>
                        {isActionSupported(res, "print") ? (
                          <LibIuhCheckbox
                            size="small"
                            checked={isAdmin ? true : Boolean(crudPerms.print)}
                            disabled={isAdmin}
                            onChange={() => handleToggleCrudForRole(res, "print")}
                            sx={{
                              color: alpha(LIB_IUH_LEGACY_COLORS["#0284C7"], 0.4),
                              "&.Mui-checked": { color: LIB_IUH_LEGACY_COLORS["#0284C7"] },
                            }}
                          />
                        ) : (
                          <LibIuhTooltip title="Phân hệ này không hỗ trợ thao tác này" arrow placement="top">
                            <LibIuhTypography variant="caption" color="text.disabled" sx={{ userSelect: "none" }}>—</LibIuhTypography>
                          </LibIuhTooltip>
                        )}
                      </LibIuhTableCell>

                      {/* Delete */}
                      <LibIuhTableCell align="center" sx={tableCellPySx2}>
                        {isActionSupported(res, "delete") ? (
                          <LibIuhCheckbox
                            size="small"
                            checked={isAdmin ? true : Boolean(crudPerms.delete)}
                            disabled={isAdmin}
                            onChange={() => handleToggleCrudForRole(res, "delete")}
                            color="error"
                          />
                        ) : (
                          <LibIuhTooltip title="Phân hệ này không hỗ trợ thao tác này" arrow placement="top">
                            <LibIuhTypography variant="caption" color="text.disabled" sx={{ userSelect: "none" }}>—</LibIuhTypography>
                          </LibIuhTooltip>
                        )}
                      </LibIuhTableCell>

                      {/* Quick Presets */}
                      <LibIuhTableCell align="right" sx={tableCellPySx2}>
                        {isAdmin ? (
                          <LibIuhChip size="small" label="Toàn quyền" color="primary" sx={chipHeightFontSizeSx2} />
                        ) : (
                          <LibIuhStack direction="row" spacing={0.5} sx={stackJustifyContentSx}>
                            <LibIuhChip
                              label="Đầy đủ"
                              size="small"
                              clickable
                              onClick={() => handleSetResourcePresetForRole(res, "full")}
                              sx={{
                                height: 22,
                                fontSize: "0.72rem",
                                fontWeight: 700,
                                bgcolor: alpha(primaryColor, 0.08),
                                color: "primary.main",
                                "&:hover": { bgcolor: alpha(primaryColor, 0.16) },
                              }}
                            />
                            <LibIuhChip
                              label="Chỉ xem"
                              size="small"
                              variant="outlined"
                              clickable
                              onClick={() => handleSetResourcePresetForRole(res, "readonly")}
                              sx={chipOutlinedHeightFontSizeSx}
                            />
                          </LibIuhStack>
                        )}
                      </LibIuhTableCell>
                    </LibIuhTableRow>
                  );
                })}
              </LibIuhTableBody>
            </LibIuhTable>
          </LibIuhTableContainer>
        </LibIuhPaperOutlinedBorderRadiusBorderColor2>

        {/* 2. Page Access Table: Hierarchical Category Grouping & Bulk Actions */}
        <LibIuhPaperOutlinedBorderRadiusBorderColor2
          variant="outlined"
        >
          <LibIuhBox
            sx={{
              p: 2,
              borderBottom: 1,
              borderColor: "divider",
              bgcolor: isDark ? "background.default" : LIB_IUH_LEGACY_COLORS["#F8FAFC"],
              display: "flex",
              flexDirection: { xs: "column", lg: "row" },
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", lg: "center" },
              gap: 1.5,
            }}
          >
            <LibIuhBox>
              <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightFontSizeSx3}>
                2. Quyền mở màn hình chức năng (Phân nhóm theo 5 Phân hệ)
              </LibIuhTypography>
              <LibIuhTypography variant="caption" color="text.secondary">
                Gom nhóm theo menu hệ thống • Hỗ trợ mở/khóa nhanh theo cả nhóm chức năng
              </LibIuhTypography>
            </LibIuhBox>

            {/* Filters & Actions */}
            <LibIuhStack direction="row" sx={stackWidthSx}>
              <LibIuhTextField
                size="small"
                placeholder="Tìm màn hình..."
                value={routeSearch}
                onChange={(e) => setRouteSearch(e.target.value)}
                sx={{ minWidth: { xs: "100%", sm: 170 } }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <LibIuhInputAdornment position="start">
                        <SearchIcon sx={searchIconFontSizeColorSx} />
                      </LibIuhInputAdornment>
                    ),
                    sx: {
                      height: 32,
                      fontSize: "0.8rem",
                      bgcolor: "background.paper",
                      borderRadius: 1.5,
                    },
                  },
                }}
              />

              <LibIuhSelect
                size="small"
                value={routeFilter}
                onChange={(e: any) => setRouteFilter(e.target.value)}
                sx={selectHeightFontSizeSx}
              >
                <LibIuhMenuItem value="all">Tất cả màn hình</LibIuhMenuItem>
                <LibIuhMenuItem value="allowed">Được phép mở</LibIuhMenuItem>
                <LibIuhMenuItem value="blocked">Đang khóa</LibIuhMenuItem>
              </LibIuhSelect>

              {!isAdmin && (
                <>
                  <LibIuhButtonOutlinedFontSizeTextTransform
                    size="small"
                    variant="outlined"
                    onClick={() => handleToggleAllRoutesForRole(true)}
                  >
                    Mở tất cả
                  </LibIuhButtonOutlinedFontSizeTextTransform>
                  <LibIuhButtonOutlinedFontSizeTextTransform
                    size="small"
                    variant="outlined"
                    color="inherit"
                    onClick={() => handleToggleAllRoutesForRole(false)}
                  >
                    Chỉ Tổng quan
                  </LibIuhButtonOutlinedFontSizeTextTransform>
                </>
              )}

              <LibIuhButtonOutlinedFontSizeTextTransform
                size="small"
                variant="outlined"
                color="inherit"
                startIcon={areAllCollapsed ? <UnfoldMoreIcon sx={unfoldMoreIconFontSizeSx} /> : <UnfoldLessIcon sx={unfoldMoreIconFontSizeSx} />}
                onClick={handleToggleAllCollapse}
              >
                {areAllCollapsed ? "Mở rộng tất cả" : "Thu gọn tất cả"}
              </LibIuhButtonOutlinedFontSizeTextTransform>
            </LibIuhStack>
          </LibIuhBox>

          <LibIuhTableContainer sx={tableContainerMaxHeightSx}>
            <LibIuhTable size="small" stickyHeader>
              <LibIuhTableHead>
                <LibIuhTableRow sx={{ bgcolor: isDark ? alpha(LIB_IUH_COLORS.white, 0.02) : LIB_IUH_LEGACY_COLORS["#F1F5F9"] }}>
                  <LibIuhTableCell sx={tableCellFontWeightWidthSx4}>Màn hình chức năng</LibIuhTableCell>
                  <LibIuhTableCell sx={tableCellFontWeightWidthSx5}>Khu vực & Nhiệm vụ nghiệp vụ</LibIuhTableCell>
                  <LibIuhTableCell align="center" sx={tableCellFontWeightWidthSx6}>Trạng thái mở</LibIuhTableCell>
                </LibIuhTableRow>
              </LibIuhTableHead>
              <LibIuhTableBody>
                {CATEGORY_ORDER.map((category) => {
                  const routesInCat = filteredRoutes.filter((r) => r.category === category);
                  if (routesInCat.length === 0) return null;

                  const allowedInCat = routesInCat.filter(
                    (r) => isAdmin || (activeRoleConfig.allowedPages || []).includes(r.path)
                  ).length;
                  const isCollapsed = Boolean(collapsedCategories[category]);

                  return (
                    <React.Fragment key={category}>
                      {/* Category Header Row (Bulk Toggle Support & Accordion Collapse) */}
                      <LibIuhTableRow
                        sx={{
                          bgcolor: isDark ? alpha(LIB_IUH_COLORS.white, 0.04) : LIB_IUH_LEGACY_COLORS["#F1F5F9"],
                          borderTop: 2,
                          borderColor: "divider",
                          userSelect: "none",
                        }}
                      >
                        <LibIuhTableCell
                          colSpan={2}
                          sx={{
                            py: 1,
                            cursor: "pointer",
                            "&:hover": {
                              bgcolor: isDark ? alpha(LIB_IUH_COLORS.white, 0.07) : LIB_IUH_LEGACY_COLORS["#E2E8F0"],
                            },
                          }}
                          onClick={() => toggleCategoryCollapse(category)}
                        >
                          <LibIuhCenteredStack direction="row" spacing={1}>
                            <LibIuhBox sx={boxLayoutSx3}>
                              {isCollapsed ? (
                                <KeyboardArrowDownIcon sx={localLibraryOutlinedIconFontSizeSx} />
                              ) : (
                                <KeyboardArrowUpIcon sx={localLibraryOutlinedIconFontSizeSx} />
                              )}
                            </LibIuhBox>
                            <LibIuhBox sx={boxLayoutSx4}>
                              {CATEGORY_ICONS[category]}
                            </LibIuhBox>
                            <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightFontSizeSx2}>
                              {CATEGORY_LABELS[category]}
                            </LibIuhTypography>
                            <LibIuhChip
                              size="small"
                              label={`${allowedInCat}/${routesInCat.length} màn hình`}
                              sx={{
                                height: 18,
                                fontSize: "0.65rem",
                                fontWeight: 700,
                                bgcolor: allowedInCat > 0 ? alpha(LIB_IUH_LEGACY_COLORS["#059669"], 0.12) : alpha(LIB_IUH_LEGACY_COLORS["#64748B"], 0.12),
                                color: allowedInCat > 0 ? LIB_IUH_LEGACY_COLORS["#059669"] : "text.secondary",
                              }}
                            />
                            {isCollapsed && (
                              <LibIuhTypography variant="caption" sx={typographyCaptionColorFontSizeSx3}>
                                (Đang thu gọn • Bấm để xem chi tiết)
                              </LibIuhTypography>
                            )}
                          </LibIuhCenteredStack>
                        </LibIuhTableCell>
                        <LibIuhTableCell align="center" sx={tableCellPySx2}>
                          {!isAdmin && handleToggleCategoryRoutesForRole && (
                            <LibIuhStack direction="row" spacing={0.5} sx={stackJustifyContentSx2}>
                              <LibIuhButton
                                size="small"
                                variant="text"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleToggleCategoryRoutesForRole(category, true);
                                }}
                                sx={buttonTextFontSizePySx}
                              >
                                Mở cả nhóm
                              </LibIuhButton>
                              <LibIuhButton
                                size="small"
                                variant="text"
                                color="inherit"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleToggleCategoryRoutesForRole(category, false);
                                }}
                                sx={buttonTextFontSizePySx2}
                              >
                                Khóa nhóm
                              </LibIuhButton>
                            </LibIuhStack>
                          )}
                        </LibIuhTableCell>
                      </LibIuhTableRow>

                      {/* Routes inside Category (shown if not collapsed) */}
                      {!isCollapsed && routesInCat.map((route) => {
                        const isAllowed =
                          isAdmin || (activeRoleConfig.allowedPages || []).includes(route.path);
                        const isDashboard = route.path === "/dashboard";

                        return (
                          <LibIuhTableRow
                            key={route.path}
                            hover
                            sx={tableRowAppearanceSx}
                          >
                            <LibIuhTableCell sx={tableCellPyPlSx}>
                              <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFontSizeSx2}>
                                {route.label}
                              </LibIuhTypography>
                              <LibIuhTypography variant="caption" sx={typographyCaptionColorFontSizeSx4}>
                                {route.path}
                              </LibIuhTypography>
                            </LibIuhTableCell>
                            <LibIuhTableCell sx={tableCellPySx3}>
                              <LibIuhTypography variant="caption" sx={typographyCaptionColorFontSizeSx5}>
                                {route.area}
                              </LibIuhTypography>
                            </LibIuhTableCell>
                            <LibIuhTableCell align="center" sx={tableCellPySx3}>
                              <LibIuhStack direction="row" spacing={1} sx={stackAlignItemsJustifyContentSx2}>
                                <LibIuhChip
                                  size="small"
                                  label={isAllowed ? "Đang mở" : "Đã khóa"}
                                  sx={{
                                    height: 20,
                                    fontSize: "0.68rem",
                                    fontWeight: 700,
                                    borderRadius: 1,
                                    bgcolor: isAllowed ? alpha(LIB_IUH_LEGACY_COLORS["#059669"], 0.12) : alpha(LIB_IUH_LEGACY_COLORS["#64748B"], 0.1),
                                    color: isAllowed ? LIB_IUH_LEGACY_COLORS["#059669"] : LIB_IUH_LEGACY_COLORS["#64748B"],
                                  }}
                                />
                                <LibIuhSwitch
                                  size="small"
                                  checked={isAllowed}
                                  disabled={isAdmin || isDashboard}
                                  onChange={() => handleToggleRouteForRole(route.path)}
                                  color="primary"
                                />
                              </LibIuhStack>
                            </LibIuhTableCell>
                          </LibIuhTableRow>
                        );
                      })}
                    </React.Fragment>
                  );
                })}
              </LibIuhTableBody>
            </LibIuhTable>
          </LibIuhTableContainer>
        </LibIuhPaperOutlinedBorderRadiusBorderColor2>

        {/* ── STICKY FLOATING SAVE BAR FOR ROLE CONFIG ────────────────────────────── */}
        {!isAdmin && handleSaveRoleConfig && (
          <LibIuhPaper
            elevation={4}
            sx={{
              p: 2,
              borderRadius: 1,
              border: "1px solid",
              borderColor: alpha(primaryColor, 0.25),
              bgcolor: isDark ? alpha(LIB_IUH_LEGACY_COLORS["#1E293B"], 0.95) : alpha(LIB_IUH_COLORS.white, 0.95),
              backdropFilter: "blur(12px)",
              position: "sticky",
              bottom: 16,
              zIndex: 10,
              boxShadow: isDark
                ? "0 8px 32px rgba(0,0,0,0.6)"
                : "0 8px 30px rgba(48, 79, 254,0.12)",
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
              gap: 2,
            }}
          >
            <LibIuhBox>
              <LibIuhBoldText variant="subtitle2">
                Lưu cấu hình phân quyền cho chức vụ [{activeRoleConfig.label}]
              </LibIuhBoldText>
              <LibIuhTypography variant="caption" color="text.secondary">
                Lưu ý: Quyền hạn được lưu ở đây sẽ áp dụng cho TẤT CẢ nhân viên mang chức vụ &quot;{activeRoleConfig.label}&quot; (trừ những cá nhân được cấp quyền riêng ở Tab 2).
              </LibIuhTypography>
            </LibIuhBox>
            <LibIuhButton
              variant="contained"
              color="primary"
              size="medium"
              startIcon={saving ? <LibIuhCircularProgress size={16} color="inherit" /> : <SaveOutlinedIcon />}
              onClick={handleSaveRoleConfig}
              disabled={saving}
              sx={buttonContainedBorderRadiusTextTransformSx}
            >
              {saving ? "Đang lưu..." : `Lưu quyền [${activeRoleConfig.label}]`}
            </LibIuhButton>
          </LibIuhPaper>
        )}
      </LibIuhStack>
    </LibIuhBox>
  );
}

export default RolePermissionsTab;
