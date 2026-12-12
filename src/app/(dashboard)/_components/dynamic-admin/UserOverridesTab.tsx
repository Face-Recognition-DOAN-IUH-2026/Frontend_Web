"use client";



import type { UserOverridesTabProps, SystemResource, CrudAction, RouteCategory, SystemRoute, RolePermissionConfig, UserPermissionOverride } from "@/interface/Ipermission";
import type { ScheduleStaff } from "@/interface/Ischedule";
export type { UserOverridesTabProps } from "@/interface/Ipermission";
import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhChip, LibIuhCircularProgress, LibIuhFormControl, LibIuhIconButton, LibIuhInputLabel, LibIuhMenuItem, LibIuhPaper, LibIuhSelect, LibIuhStack, LibIuhSwitch, LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableContainer, LibIuhTableHead, LibIuhTableRow, LibIuhToggleButton, LibIuhToggleButtonGroup, LibIuhTooltip, LibIuhTypography, LibIuhCenteredStack, LibIuhBoldText, LibIuhWrappingStack, LibIuhSpacedStack, LibIuhStartAlignedStack } from "@/shared/primitives";
import React, { useMemo } from "react";
import { alpha, useTheme } from "@mui/material";
import RestartAltOutlinedIcon from "@mui/icons-material/RestartAltOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import BlockOutlinedIcon from "@mui/icons-material/BlockOutlined";
import RemoveOutlinedIcon from "@mui/icons-material/RemoveOutlined";
import CheckOutlinedIcon from "@mui/icons-material/CheckOutlined";
import TouchAppOutlinedIcon from "@mui/icons-material/TouchAppOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import UnfoldMoreIcon from "@mui/icons-material/UnfoldMore";
import UnfoldLessIcon from "@mui/icons-material/UnfoldLess";
import { RESOURCE_RELATED_ROUTES } from "./RolePermissionsTab";

import { ALL_RESOURCES, ALL_ACTIONS, ALL_ROUTES, RESOURCE_LABELS, ACTION_LABELS, CATEGORY_LABELS, RESOURCE_SUPPORTED_ACTIONS, isActionSupported } from "@/interface";
import { roleLabel } from "@/lib/utils";
import { styled } from "@mui/material/styles";

const boxWidthHeightSx = { width: 8, height: 8, borderRadius: "50%", bgcolor: LIB_IUH_LEGACY_COLORS["#059669"] } as const;
const typographyCaptionFontWeightColorSx2 = { fontWeight: 700, color: LIB_IUH_LEGACY_COLORS["#059669"], fontSize: "0.72rem" } as const;
const boxWidthHeightSx2 = { width: 8, height: 8, borderRadius: "50%", bgcolor: LIB_IUH_LEGACY_COLORS["#DC2626"] } as const;
const typographyCaptionFontWeightColorSx3 = { fontWeight: 700, color: LIB_IUH_LEGACY_COLORS["#DC2626"], fontSize: "0.72rem" } as const;

const paperOutlinedLayoutSx = {
  p: 2.5,
  borderRadius: 2,
  borderColor: "divider",
  bgcolor: "background.paper",
  display: "flex",
  flexDirection: { xs: "column", md: "row" },
  justifyContent: "space-between",
  alignItems: { xs: "flex-start", md: "center" },
  gap: 2,
} as const;
const stackAlignItemsFlexSx = { alignItems: "center", flex: 1, minWidth: 0 } as const;
const personOutlineOutlinedIconFontSizeSx = { fontSize: 24 } as const;
const boxFlexMaxWidthSx = { flex: 1, maxWidth: 360 } as const;
const selectBorderRadiusSx = { borderRadius: 1.5 } as const;
const chipFontWeightBorderRadiusSx = {
  fontWeight: 700,
  borderRadius: 1,
  bgcolor: "action.hover",
} as const;
const boxTextAlignSx = { textAlign: "right" } as const;
const typographyBody2FontWeightFontSizeSx = { fontWeight: 700, fontSize: "0.85rem" } as const;
const buttonOutlinedTextTransformFontWeightSx = { textTransform: "none", fontWeight: 600, borderRadius: 1.5 } as const;
const paperOutlinedPBorderRadiusSx = {
  p: 4,
  borderRadius: 2,
  textAlign: "center",
  borderColor: "divider",
  bgcolor: "background.paper",
} as const;
const typographyBody1FontWeightMbSx = { fontWeight: 700, mb: 0.5 } as const;
const typographyBody2MaxWidthMxSx = { maxWidth: 600, mx: "auto", mb: 2 } as const;
const buttonContainedTextTransformFontWeightSx = { textTransform: "none", fontWeight: 700, borderRadius: 1.5 } as const;
const paperOutlinedBorderRadiusBorderColorSx = {
  borderRadius: 2,
  borderColor: "divider",
  bgcolor: "background.paper",
  overflow: "hidden",
} as const;
const LibIuhPaperOutlinedBorderRadiusBorderColor = styled(LibIuhPaper)(({ theme }) => theme.unstable_sx(paperOutlinedBorderRadiusBorderColorSx)) as typeof LibIuhPaper;
const stackJustifyContentAlignItemsSx = { justifyContent: "space-between", alignItems: { xs: "flex-start", md: "center" }, gap: 1.5 } as const;
const typographyCaptionFontSizeSx = { fontSize: "0.72rem" } as const;
const chipOutlinedHeightFontSizeSx = { height: 22, fontSize: "0.68rem", fontWeight: 600 } as const;
const touchAppOutlinedIconFontSizeSx = { fontSize: 13 } as const;
const tableCellFontWeightWidthSx = { fontWeight: 700, width: "26%" } as const;
const tableCellPySx = { py: 1.25 } as const;
const stackMtFlexWrapSx = { mt: 0.5, flexWrap: "wrap" } as const;
const stackMtSx = { mt: 0.75 } as const;
const checkCircleOutlineIconFontSizeSx = { fontSize: "14px !important" } as const;
const checkOutlinedIconFontSizeSx = { fontSize: "13px !important" } as const;
const tableCellPySx2 = { py: 1 } as const;
const buttonOutlinedFontSizeTextTransformSx = { fontSize: "0.72rem", textTransform: "none", borderRadius: 1.5, px: 1.25, height: 32, flexShrink: 0 } as const;
const unfoldMoreIconFontSizeSx = { fontSize: 14 } as const;
const tableContainerMaxHeightSx = { maxHeight: 520 } as const;
const tableCellFontWeightWidthSx2 = { fontWeight: 700, width: "42%" } as const;
const tableCellFontWeightWidthSx3 = { fontWeight: 700, width: "32%" } as const;
const boxLayoutSx = { color: "text.secondary", display: "flex", alignItems: "center" } as const;
const keyboardArrowDownIconFontSizeSx = { fontSize: 18 } as const;
const typographyCaptionFontWeightColorSx = { fontWeight: 700, color: "primary.main", textTransform: "uppercase", letterSpacing: 0.6 } as const;
const chipHeightFontSizeSx = { height: 20, fontSize: "0.68rem", fontWeight: 700 } as const;
const typographyCaptionColorFontSizeSx = { color: "text.secondary", fontSize: "0.72rem", fontStyle: "italic", ml: 1 } as const;
const buttonOutlinedFontSizePySx = { fontSize: "0.68rem", py: 0.25, px: 0.75, minWidth: 0, textTransform: "none", borderRadius: 1 } as const;
const LibIuhButtonOutlinedFontSizePy = styled(LibIuhButton)(({ theme }) => theme.unstable_sx(buttonOutlinedFontSizePySx)) as typeof LibIuhButton;
const tableCellPyPlSx = { py: 1.1, pl: 3.5 } as const;
const typographyBody2FontWeightFontSizeSx2 = { fontWeight: 600, fontSize: "0.85rem", color: "text.primary" } as const;
const typographyCaptionColorFontFamilySx = { color: "text.secondary", fontFamily: "monospace", fontSize: "0.72rem" } as const;
const tableCellPySx3 = { py: 1.1 } as const;
const toggleButtonGroupHeightSx = {
  height: 26,
  "& .MuiToggleButton-root": {
    px: 1.25,
    py: 0,
    fontSize: "0.72rem",
    fontWeight: 700,
    textTransform: "none",
  },
} as const;
const infoOutlinedIconColorMtSx = { color: "primary.main", mt: 0.2 } as const;
const typographyBody2FontWeightColorSx = { fontWeight: 700, color: "text.primary" } as const;
const typographyCaptionColorDisplaySx = { color: "text.secondary", display: "block", mt: 0.5, lineHeight: 1.6 } as const;
const buttonContainedTextTransformFontWeightSx2 = {
  textTransform: "none",
  fontWeight: 700,
  borderRadius: 1.5,
  px: 3,
  flexShrink: 0,
  boxShadow: "0 2px 8px rgba(48, 79, 254,0.3)",
  whiteSpace: "nowrap",
} as const;

export function UserOverridesTab({
  staffList,
  selectedUserId,
  setSelectedUserId,
  selectedStaffMember,
  userOverride,
  roles,
  handleToggleUserOverrideEnabled,
  handleSetUserRouteState,
  handleSetUserCrudState,
  handleSaveUserOverride,
  handleResetUserOverride,
  saving,
}: UserOverridesTabProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const primaryColor = theme.palette.primary.main;

  const baseRole = selectedStaffMember?.role || "staff";
  const baseConfig = roles[baseRole] || roles["staff"];

  // Group routes by category
  const routesByCategory = useMemo(() => {
    const map: Record<RouteCategory, SystemRoute[]> = {
      library: [],
      circulation: [],
      personnel: [],
      ai_vision: [],
      admin: [],
    };
    ALL_ROUTES.forEach((r) => {
      const cat = r.category || "library";
      if (!map[cat]) map[cat] = [];
      map[cat].push(r);
    });
    return map;
  }, []);

  const handleSetCategoryRouteState = (cat: RouteCategory, state: "inherit" | "grant" | "revoke") => {
    const catRoutes = routesByCategory[cat] || [];
    catRoutes.forEach((r) => handleSetUserRouteState(r.path, state));
  };

  const [collapsedCategories, setCollapsedCategories] = React.useState<Record<string, boolean>>({});

  const toggleCategoryCollapse = (cat: string) => {
    setCollapsedCategories((prev) => ({
      ...prev,
      [cat]: !prev[cat],
    }));
  };

  const areAllCollapsed = useMemo(() => {
    return (Object.keys(routesByCategory) as RouteCategory[]).every((c) => Boolean(collapsedCategories[c]));
  }, [collapsedCategories, routesByCategory]);

  const handleToggleAllCollapse = () => {
    const nextVal = !areAllCollapsed;
    const next: Record<string, boolean> = {};
    (Object.keys(routesByCategory) as RouteCategory[]).forEach((c) => {
      next[c] = nextVal;
    });
    setCollapsedCategories(next);
  };

  return (
    <LibIuhStack spacing={2.5}>
      {/* ── TOP USER SELECTION & MASTER OVERRIDE TOGGLE ────────────────────── */}
      <LibIuhPaper
        variant="outlined"
        sx={paperOutlinedLayoutSx}
      >
        <LibIuhStack direction="row" spacing={2} sx={stackAlignItemsFlexSx}>
          <LibIuhBox
            sx={{
              width: 42,
              height: 42,
              borderRadius: 1.5,
              bgcolor: alpha(primaryColor, 0.1),
              color: primaryColor,
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
            }}
          >
            <PersonOutlineOutlinedIcon sx={personOutlineOutlinedIconFontSizeSx} />
          </LibIuhBox>
          <LibIuhBox sx={boxFlexMaxWidthSx}>
            <LibIuhFormControl fullWidth size="small">
              <LibIuhInputLabel id="staff-select-label">Chọn nhân viên thư viện</LibIuhInputLabel>
              <LibIuhSelect
                labelId="staff-select-label"
                value={selectedUserId}
                label="Chọn nhân viên thư viện"
                onChange={(e) => setSelectedUserId(e.target.value)}
                sx={selectBorderRadiusSx}
              >
                {staffList.map((st) => (
                  <LibIuhMenuItem key={st.id} value={st.id}>
                    {st.fullName || st.email} ({st.role === "admin" ? "Quản trị viên" : "Thủ thư"})
                  </LibIuhMenuItem>
                ))}
              </LibIuhSelect>
            </LibIuhFormControl>
          </LibIuhBox>

          {selectedStaffMember && (
            <LibIuhChip
              size="small"
              label={`Chức vụ: ${roles[selectedStaffMember.role]?.label || roleLabel(selectedStaffMember.role)}`}
              sx={chipFontWeightBorderRadiusSx}
            />
          )}
        </LibIuhStack>

        {/* Master Override Toggle */}
        <LibIuhCenteredStack direction="row" spacing={2}>
          <LibIuhBox sx={boxTextAlignSx}>
            <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFontSizeSx}>
              Cấp quyền riêng cho nhân viên này
            </LibIuhTypography>
            <LibIuhTypography variant="caption" color="text.secondary">
              {userOverride.enabled ? "Đang áp dụng đặc quyền riêng" : "Đang áp dụng theo chức vụ"}
            </LibIuhTypography>
          </LibIuhBox>
          <LibIuhSwitch
            checked={Boolean(userOverride.enabled)}
            onChange={(e) => handleToggleUserOverrideEnabled(e.target.checked)}
            color="primary"
          />
          {userOverride.enabled && (
            <LibIuhButton
              size="small"
              variant="outlined"
              color="error"
              startIcon={<RestartAltOutlinedIcon />}
              onClick={handleResetUserOverride}
              disabled={saving}
              sx={buttonOutlinedTextTransformFontWeightSx}
            >
              Khôi phục quyền mặc định
            </LibIuhButton>
          )}
        </LibIuhCenteredStack>
      </LibIuhPaper>

      {!userOverride.enabled ? (
        <LibIuhPaper
          variant="outlined"
          sx={paperOutlinedPBorderRadiusSx}
        >
          <LibIuhTypography variant="body1" sx={typographyBody1FontWeightMbSx}>
            Nhân viên này đang dùng bộ quyền chuẩn của nhóm [{baseConfig?.label || baseRole}]
          </LibIuhTypography>
          <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2MaxWidthMxSx}>
            Nếu bạn muốn cấp thêm quyền đặc biệt (ví dụ: giao thêm việc kiểm kê, sửa sách, duyệt phiếu, in thẻ) hoặc tạm khóa một số tính năng riêng cho nhân viên này, hãy nhấn nút bên dưới.
          </LibIuhTypography>
          <LibIuhButton
            variant="contained"
            size="small"
            onClick={() => handleToggleUserOverrideEnabled(true)}
            sx={buttonContainedTextTransformFontWeightSx}
          >
            Bật thiết lập quyền riêng cho nhân viên
          </LibIuhButton>
        </LibIuhPaper>
      ) : (
        <LibIuhStack spacing={2.5}>
          {/* CRUD Overrides Table (6 Actions) */}
          <LibIuhPaperOutlinedBorderRadiusBorderColor
            variant="outlined"
          >
            <LibIuhBox
              sx={{
                px: 2.5,
                py: 2,
                borderBottom: 1,
                borderColor: "divider",
                bgcolor: isDark ? "background.default" : LIB_IUH_LEGACY_COLORS["#F8FAFC"],
              }}
            >
              <LibIuhStack direction={{ xs: "column", md: "row" }} sx={stackJustifyContentAlignItemsSx}>
                <LibIuhBox>
                  <LibIuhBoldText variant="subtitle2">
                    1. Tùy chỉnh thao tác dữ liệu riêng biệt theo 7 Phân hệ (6 Hành động CRUD)
                  </LibIuhBoldText>
                  <LibIuhTypography variant="caption" color="text.secondary">
                    Nhân viên mặc định dùng quyền theo vai trò. Nhấp chuột vào bất kỳ ô nào để cấp thêm (+) hoặc thu hồi (-) quyền riêng.
                  </LibIuhTypography>
                </LibIuhBox>
                {/* Visual Legend / Guide */}
                <LibIuhWrappingStack direction="row" spacing={1.5} useFlexGap>
                  <LibIuhCenteredStack direction="row" spacing={0.6}>
                    <LibIuhBox sx={boxWidthHeightSx} />
                    <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx2}>
                      + Cấp riêng
                    </LibIuhTypography>
                  </LibIuhCenteredStack>
                  <LibIuhCenteredStack direction="row" spacing={0.6}>
                    <LibIuhBox sx={boxWidthHeightSx2} />
                    <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx3}>
                      - Thu hồi
                    </LibIuhTypography>
                  </LibIuhCenteredStack>
                  <LibIuhCenteredStack direction="row" spacing={0.6}>
                    <LibIuhBox sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: isDark ? LIB_IUH_LEGACY_COLORS["#64748B"] : LIB_IUH_LEGACY_COLORS["#94A3B8"] }} />
                    <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontSizeSx}>
                      Theo vai trò
                    </LibIuhTypography>
                  </LibIuhCenteredStack>
                  <LibIuhChip
                    size="small"
                    icon={<TouchAppOutlinedIcon sx={touchAppOutlinedIconFontSizeSx} />}
                    label="Bấm 1 chạm để đổi trạng thái"
                    variant="outlined"
                    sx={chipOutlinedHeightFontSizeSx}
                  />
                </LibIuhWrappingStack>
              </LibIuhStack>
            </LibIuhBox>

            <LibIuhTableContainer>
              <LibIuhTable size="small">
                <LibIuhTableHead>
                  <LibIuhTableRow sx={{ bgcolor: isDark ? alpha(LIB_IUH_COLORS.white, 0.02) : LIB_IUH_LEGACY_COLORS["#F1F5F9"] }}>
                    <LibIuhTableCell sx={tableCellFontWeightWidthSx}>Phân hệ nghiệp vụ & Các màn hình</LibIuhTableCell>
                    {ALL_ACTIONS.map((act) => (
                      <LibIuhTableCell
                        key={act}
                        align="center"
                        sx={{
                          fontWeight: 700,
                          width: "12.3%",
                          color:
                            act === "approve"
                              ? LIB_IUH_LEGACY_COLORS["#7C3AED"]
                              : act === "print"
                              ? LIB_IUH_LEGACY_COLORS["#0284C7"]
                              : act === "create"
                              ? LIB_IUH_LEGACY_COLORS["#16A34A"]
                              : act === "update"
                              ? LIB_IUH_LEGACY_COLORS["#D97706"]
                              : act === "delete"
                              ? LIB_IUH_LEGACY_COLORS["#DC2626"]
                              : "text.primary",
                        }}
                      >
                        {ACTION_LABELS[act] || act}
                        {act === "approve" && " ✦"}
                        {act === "print" && " 🖨️"}
                      </LibIuhTableCell>
                    ))}
                  </LibIuhTableRow>
                </LibIuhTableHead>
                <LibIuhTableBody>
                  {ALL_RESOURCES.map((res) => {
                    const relatedRoutes = RESOURCE_RELATED_ROUTES[res] || [];

                    return (
                      <LibIuhTableRow key={res} hover>
                        <LibIuhTableCell sx={tableCellPySx}>
                          <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFontSizeSx}>
                            {RESOURCE_LABELS[res] || res}
                          </LibIuhTypography>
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
                          {/* Quick row actions */}
                          <LibIuhStack direction="row" spacing={0.5} sx={stackMtSx}>
                            <LibIuhButton
                              size="small"
                              variant="text"
                              onClick={() => {
                                (RESOURCE_SUPPORTED_ACTIONS[res] || []).forEach((a) => handleSetUserCrudState(res, a, "grant"));
                              }}
                              sx={{
                                fontSize: "0.65rem",
                                py: 0.1,
                                px: 0.5,
                                minWidth: 0,
                                textTransform: "none",
                                color: LIB_IUH_LEGACY_COLORS["#059669"],
                                fontWeight: 700,
                                bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#059669"], 0.08),
                                borderRadius: 1,
                                "&:hover": { bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#059669"], 0.16) },
                              }}
                            >
                              + Cấp đủ ({(RESOURCE_SUPPORTED_ACTIONS[res] || []).length} quyền)
                            </LibIuhButton>
                            <LibIuhButton
                              size="small"
                              variant="text"
                              onClick={() => {
                                ALL_ACTIONS.forEach((a) => handleSetUserCrudState(res, a, "inherit"));
                              }}
                              sx={{
                                fontSize: "0.65rem",
                                py: 0.1,
                                px: 0.5,
                                minWidth: 0,
                                textTransform: "none",
                                color: "text.secondary",
                                bgcolor: isDark ? alpha(LIB_IUH_COLORS.white, 0.05) : LIB_IUH_LEGACY_COLORS["#F1F5F9"],
                                borderRadius: 1,
                                "&:hover": { bgcolor: "action.hover" },
                              }}
                            >
                              Về mặc định
                            </LibIuhButton>
                          </LibIuhStack>
                        </LibIuhTableCell>
                      {ALL_ACTIONS.map((act) => {
                        if (!isActionSupported(res, act)) {
                          return (
                            <LibIuhTableCell key={act} align="center" sx={tableCellPySx2}>
                              <LibIuhTooltip title="Phân hệ này không hỗ trợ thao tác này" arrow placement="top">
                                <LibIuhTypography variant="caption" color="text.disabled" sx={{ userSelect: "none" }}>
                                  —
                                </LibIuhTypography>
                              </LibIuhTooltip>
                            </LibIuhTableCell>
                          );
                        }
                        const isGranted = userOverride.grantedCrud?.[res]?.[act] === true;
                        const isRevoked = userOverride.revokedCrud?.[res]?.[act] === true;
                        const currentVal: "inherit" | "grant" | "revoke" = isGranted
                          ? "grant"
                          : isRevoked
                          ? "revoke"
                          : "inherit";

                        const baseVal = Boolean(baseConfig?.crud?.[res]?.[act]);

                        const handleCycle = () => {
                          const nextState =
                            currentVal === "inherit"
                              ? "grant"
                              : currentVal === "grant"
                              ? "revoke"
                              : "inherit";
                          handleSetUserCrudState(res, act, nextState);
                        };

                        let chipLabel = "";
                        let chipIcon = null;
                        let tooltipText = "";
                        let chipSx = {};

                        if (currentVal === "grant") {
                          chipLabel = "+ Cấp quyền";
                          chipIcon = <CheckCircleOutlineIcon sx={checkCircleOutlineIconFontSizeSx} />;
                          tooltipText = `[Đặc quyền riêng]: Đã cấp thêm quyền "${ACTION_LABELS[act]}" cho phân hệ này. Bấm để chuyển sang Thu hồi (-)`;
                          chipSx = {
                            bgcolor: isDark ? alpha(LIB_IUH_LEGACY_COLORS["#059669"], 0.3) : alpha(LIB_IUH_LEGACY_COLORS["#059669"], 0.16),
                            border: `1.5px solid #059669`,
                            color: isDark ? LIB_IUH_LEGACY_COLORS["#6EE7B7"] : LIB_IUH_LEGACY_COLORS["#047857"],
                            fontWeight: 700,
                            boxShadow: `0 1px 3px ${alpha(LIB_IUH_LEGACY_COLORS["#059669"], 0.25)}`,
                            "&:hover": {
                              bgcolor: isDark ? alpha(LIB_IUH_LEGACY_COLORS["#059669"], 0.45) : alpha(LIB_IUH_LEGACY_COLORS["#059669"], 0.26),
                              transform: "translateY(-1px)",
                            },
                          };
                        } else if (currentVal === "revoke") {
                          chipLabel = "- Thu hồi";
                          chipIcon = <BlockOutlinedIcon sx={checkCircleOutlineIconFontSizeSx} />;
                          tooltipText = `[Chặn quyền]: Đã thu hồi quyền "${ACTION_LABELS[act]}" của nhân viên này. Bấm để trở về Mặc định`;
                          chipSx = {
                            bgcolor: isDark ? alpha(LIB_IUH_LEGACY_COLORS["#DC2626"], 0.3) : alpha(LIB_IUH_LEGACY_COLORS["#DC2626"], 0.16),
                            border: `1.5px solid #DC2626`,
                            color: isDark ? LIB_IUH_LEGACY_COLORS["#FCA5A5"] : LIB_IUH_LEGACY_COLORS["#B91C1C"],
                            fontWeight: 700,
                            boxShadow: `0 1px 3px ${alpha(LIB_IUH_LEGACY_COLORS["#DC2626"], 0.25)}`,
                            "&:hover": {
                              bgcolor: isDark ? alpha(LIB_IUH_LEGACY_COLORS["#DC2626"], 0.45) : alpha(LIB_IUH_LEGACY_COLORS["#DC2626"], 0.26),
                              transform: "translateY(-1px)",
                            },
                          };
                        } else {
                          // Inherit from role baseline
                          if (baseVal) {
                            chipLabel = "Mặc định (Có)";
                            chipIcon = <CheckOutlinedIcon sx={checkOutlinedIconFontSizeSx} />;
                            tooltipText = `Mặc định theo chức vụ [${baseConfig?.label || baseRole}]: ĐƯỢC PHÉP. Bấm để Cấp riêng (+)`;
                            chipSx = {
                              bgcolor: isDark ? alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.08) : alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.06),
                              border: `1px solid ${isDark ? alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.25) : alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.35)}`,
                              color: isDark ? LIB_IUH_LEGACY_COLORS["#34D399"] : LIB_IUH_LEGACY_COLORS["#059669"],
                              fontWeight: 600,
                              opacity: 0.85,
                              "&:hover": {
                                opacity: 1,
                                bgcolor: isDark ? alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.16) : alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.12),
                                transform: "translateY(-1px)",
                              },
                            };
                          } else {
                            chipLabel = "Mặc định (—)";
                            chipIcon = <RemoveOutlinedIcon sx={checkOutlinedIconFontSizeSx} />;
                            tooltipText = `Mặc định theo chức vụ [${baseConfig?.label || baseRole}]: CHƯA CÓ. Bấm để Cấp riêng (+)`;
                            chipSx = {
                              bgcolor: isDark ? alpha(LIB_IUH_LEGACY_COLORS["#64748B"], 0.08) : alpha(LIB_IUH_LEGACY_COLORS["#64748B"], 0.06),
                              border: `1px solid ${isDark ? alpha(LIB_IUH_LEGACY_COLORS["#64748B"], 0.2) : alpha(LIB_IUH_LEGACY_COLORS["#64748B"], 0.25)}`,
                              color: "text.secondary",
                              fontWeight: 500,
                              opacity: 0.75,
                              "&:hover": {
                                opacity: 1,
                                bgcolor: isDark ? alpha(LIB_IUH_LEGACY_COLORS["#64748B"], 0.16) : alpha(LIB_IUH_LEGACY_COLORS["#64748B"], 0.12),
                                transform: "translateY(-1px)",
                              },
                            };
                          }
                        }

                        return (
                          <LibIuhTableCell key={act} align="center" sx={tableCellPySx2}>
                            <LibIuhTooltip title={tooltipText} arrow placement="top">
                              <LibIuhChip
                                icon={chipIcon}
                                label={chipLabel}
                                size="small"
                                onClick={handleCycle}
                                sx={{
                                  cursor: "pointer",
                                  height: 28,
                                  px: 0.75,
                                  fontSize: "0.72rem",
                                  borderRadius: 1.5,
                                  transition: "all 0.15s ease-in-out",
                                  userSelect: "none",
                                  ...chipSx,
                                }}
                              />
                            </LibIuhTooltip>
                          </LibIuhTableCell>
                        );
                      })}
                    </LibIuhTableRow>
                  );
                })}
              </LibIuhTableBody>
              </LibIuhTable>
            </LibIuhTableContainer>
          </LibIuhPaperOutlinedBorderRadiusBorderColor>

          {/* Route Overrides Table (Categorized with Batch Actions) */}
          <LibIuhPaperOutlinedBorderRadiusBorderColor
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
                flexDirection: { xs: "column", sm: "row" },
                justifyContent: "space-between",
                alignItems: { xs: "flex-start", sm: "center" },
                gap: 1.5,
              }}
            >
              <LibIuhBox>
                <LibIuhBoldText variant="subtitle2">
                  2. Tùy chỉnh quyền mở màn hình chức năng (Theo 5 nhóm hệ thống)
                </LibIuhBoldText>
                <LibIuhTypography variant="caption" color="text.secondary">
                  Mở thêm hoặc tạm ẩn các mục trên menu làm việc riêng của nhân viên này
                </LibIuhTypography>
              </LibIuhBox>

              <LibIuhButton
                size="small"
                variant="outlined"
                color="inherit"
                startIcon={areAllCollapsed ? <UnfoldMoreIcon sx={unfoldMoreIconFontSizeSx} /> : <UnfoldLessIcon sx={unfoldMoreIconFontSizeSx} />}
                onClick={handleToggleAllCollapse}
                sx={buttonOutlinedFontSizeTextTransformSx}
              >
                {areAllCollapsed ? "Mở rộng tất cả" : "Thu gọn tất cả"}
              </LibIuhButton>
            </LibIuhBox>

            <LibIuhTableContainer sx={tableContainerMaxHeightSx}>
              <LibIuhTable size="small" stickyHeader>
                <LibIuhTableHead>
                  <LibIuhTableRow sx={{ bgcolor: isDark ? alpha(LIB_IUH_COLORS.white, 0.02) : LIB_IUH_LEGACY_COLORS["#F1F5F9"] }}>
                    <LibIuhTableCell sx={tableCellFontWeightWidthSx2}>Màn hình chức năng</LibIuhTableCell>
                    <LibIuhTableCell sx={tableCellFontWeightWidthSx}>Mặc định theo chức vụ</LibIuhTableCell>
                    <LibIuhTableCell align="center" sx={tableCellFontWeightWidthSx3}>Thiết lập riêng cho nhân viên</LibIuhTableCell>
                  </LibIuhTableRow>
                </LibIuhTableHead>
                <LibIuhTableBody>
                  {(Object.keys(routesByCategory) as RouteCategory[]).map((categoryKey) => {
                    const categoryRoutes = routesByCategory[categoryKey] || [];
                    if (categoryRoutes.length === 0) return null;
                    const isCollapsed = Boolean(collapsedCategories[categoryKey]);

                    return (
                      <React.Fragment key={categoryKey}>
                        {/* Category Group Header */}
                        <LibIuhTableRow
                          sx={{
                            bgcolor: isDark ? alpha(LIB_IUH_LEGACY_COLORS["#38BDF8"], 0.08) : alpha(LIB_IUH_LEGACY_COLORS["#0284C7"], 0.05),
                            userSelect: "none",
                          }}
                        >
                          <LibIuhTableCell
                            colSpan={3}
                            sx={{
                              py: 1,
                              px: 2.5,
                              cursor: "pointer",
                              "&:hover": {
                                bgcolor: isDark ? alpha(LIB_IUH_LEGACY_COLORS["#38BDF8"], 0.12) : alpha(LIB_IUH_LEGACY_COLORS["#0284C7"], 0.09),
                              },
                            }}
                            onClick={() => toggleCategoryCollapse(categoryKey)}
                          >
                            <LibIuhSpacedStack direction="row">
                              <LibIuhCenteredStack direction="row" spacing={1}>
                                <LibIuhBox sx={boxLayoutSx}>
                                  {isCollapsed ? (
                                    <KeyboardArrowDownIcon sx={keyboardArrowDownIconFontSizeSx} />
                                  ) : (
                                    <KeyboardArrowUpIcon sx={keyboardArrowDownIconFontSizeSx} />
                                  )}
                                </LibIuhBox>
                                <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx}>
                                  {CATEGORY_LABELS[categoryKey]}
                                </LibIuhTypography>
                                <LibIuhChip
                                  size="small"
                                  label={`${categoryRoutes.length} màn hình`}
                                  sx={chipHeightFontSizeSx}
                                />
                                {isCollapsed && (
                                  <LibIuhTypography variant="caption" sx={typographyCaptionColorFontSizeSx}>
                                    (Bấm để xem chi tiết)
                                  </LibIuhTypography>
                                )}
                              </LibIuhCenteredStack>

                              {/* Batch Actions for Category */}
                              <LibIuhStack
                                direction="row"
                                spacing={0.75}
                                onClick={(e) => e.stopPropagation()}
                              >
                                <LibIuhButtonOutlinedFontSizePy
                                  size="small"
                                  variant="outlined"
                                  onClick={() => handleSetCategoryRouteState(categoryKey, "inherit")}
                                >
                                  Theo vai trò cả nhóm
                                </LibIuhButtonOutlinedFontSizePy>
                                <LibIuhButtonOutlinedFontSizePy
                                  size="small"
                                  variant="outlined"
                                  color="success"
                                  onClick={() => handleSetCategoryRouteState(categoryKey, "grant")}
                                >
                                  Cấp quyền cả nhóm (+)
                                </LibIuhButtonOutlinedFontSizePy>
                                <LibIuhButtonOutlinedFontSizePy
                                  size="small"
                                  variant="outlined"
                                  color="error"
                                  onClick={() => handleSetCategoryRouteState(categoryKey, "revoke")}
                                >
                                  Thu hồi cả nhóm (-)
                                </LibIuhButtonOutlinedFontSizePy>
                              </LibIuhStack>
                            </LibIuhSpacedStack>
                          </LibIuhTableCell>
                        </LibIuhTableRow>

                        {/* Individual Route Rows */}
                        {!isCollapsed &&
                          categoryRoutes.map((route) => {
                          const isGranted = (userOverride.grantedPages || []).includes(route.path);
                          const isRevoked = (userOverride.revokedPages || []).includes(route.path);
                          const currentVal: "inherit" | "grant" | "revoke" = isGranted
                            ? "grant"
                            : isRevoked
                            ? "revoke"
                            : "inherit";

                          const isBaseAllowed = (baseConfig?.allowedPages || []).includes(route.path);

                          return (
                            <LibIuhTableRow key={route.path} hover>
                              <LibIuhTableCell sx={tableCellPyPlSx}>
                                <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFontSizeSx2}>
                                  {route.label}
                                </LibIuhTypography>
                                <LibIuhTypography variant="caption" sx={typographyCaptionColorFontFamilySx}>
                                  {route.path}
                                </LibIuhTypography>
                              </LibIuhTableCell>
                              <LibIuhTableCell sx={tableCellPySx3}>
                                <LibIuhChip
                                  size="small"
                                  label={isBaseAllowed ? "Được mở" : "Không được mở"}
                                  sx={{
                                    height: 20,
                                    fontSize: "0.68rem",
                                    fontWeight: 700,
                                    borderRadius: 1,
                                    bgcolor: isBaseAllowed ? alpha(LIB_IUH_LEGACY_COLORS["#059669"], 0.1) : alpha(LIB_IUH_LEGACY_COLORS["#64748B"], 0.1),
                                    color: isBaseAllowed ? LIB_IUH_LEGACY_COLORS["#059669"] : LIB_IUH_LEGACY_COLORS["#64748B"],
                                  }}
                                />
                              </LibIuhTableCell>
                              <LibIuhTableCell align="center" sx={tableCellPySx3}>
                                <LibIuhToggleButtonGroup
                                  size="small"
                                  exclusive
                                  value={currentVal}
                                  onChange={(_, val) => val && handleSetUserRouteState(route.path, val)}
                                  sx={toggleButtonGroupHeightSx}
                                >
                                  <LibIuhToggleButton value="inherit">
                                    Theo chức vụ
                                  </LibIuhToggleButton>
                                  <LibIuhToggleButton
                                    value="grant"
                                    sx={{
                                      "&.Mui-selected": {
                                        bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#059669"], 0.15),
                                        color: LIB_IUH_LEGACY_COLORS["#059669"],
                                      },
                                    }}
                                  >
                                    Cho phép (+)
                                  </LibIuhToggleButton>
                                  <LibIuhToggleButton
                                    value="revoke"
                                    sx={{
                                      "&.Mui-selected": {
                                        bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#DC2626"], 0.15),
                                        color: LIB_IUH_LEGACY_COLORS["#DC2626"],
                                      },
                                    }}
                                  >
                                    Tạm khóa (-)
                                  </LibIuhToggleButton>
                                </LibIuhToggleButtonGroup>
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
          </LibIuhPaperOutlinedBorderRadiusBorderColor>

          {/* Guide & Sticky Floating Save Bar */}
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
            <LibIuhStartAlignedStack direction="row" spacing={1.5}>
              <InfoOutlinedIcon sx={infoOutlinedIconColorMtSx} />
              <LibIuhBox>
                <LibIuhTypography variant="body2" sx={typographyBody2FontWeightColorSx}>
                  Phân biệt Quyền Chức vụ (Tab 1) và Quyền Riêng Nhân viên (Tab 2):
                </LibIuhTypography>
                <LibIuhTypography variant="caption" sx={typographyCaptionColorDisplaySx}>
                  • <strong>Tab 1 (Chức vụ):</strong> Thay đổi ở Tab 1 sẽ áp dụng cho <strong>tất cả nhân viên</strong> thuộc chức vụ đó (cả Staff A, Staff B,...).<br />
                  • <strong>Tab 2 (Nhân viên):</strong> Chỉ áp dụng đặc quyền riêng cho <strong>{selectedStaffMember?.fullName || "nhân viên này"}</strong>. Các nhân viên khác vẫn áp dụng theo chức vụ gốc.
                </LibIuhTypography>
              </LibIuhBox>
            </LibIuhStartAlignedStack>

            <LibIuhButton
              size="medium"
              variant="contained"
              color="primary"
              startIcon={saving ? <LibIuhCircularProgress size={16} color="inherit" /> : <SaveOutlinedIcon />}
              onClick={handleSaveUserOverride}
              disabled={saving}
              sx={buttonContainedTextTransformFontWeightSx2}
            >
              {saving ? "Đang lưu..." : `Lưu quyền riêng [${selectedStaffMember?.fullName || "nhân viên"}]`}
            </LibIuhButton>
          </LibIuhPaper>
        </LibIuhStack>
      )}
    </LibIuhStack>
  );
}

export default UserOverridesTab;
