"use client";



import type { EffectiveInspectorTabProps, EffectivePermissions, RolePermissionConfig, RouteCategory } from "@/interface/Ipermission";
import type { ScheduleStaff } from "@/interface/Ischedule";
export type { EffectiveInspectorTabProps } from "@/interface/Ipermission";
import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhBox, LibIuhButton, LibIuhChip, LibIuhPaper, LibIuhStack, LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableContainer, LibIuhTableHead, LibIuhTableRow, LibIuhTooltip, LibIuhTypography, LibIuhCenteredStack, LibIuhBoldText } from "@/shared/primitives";
import React, { useState } from "react";
import { Collapse, alpha, useTheme } from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import Check from "@mui/icons-material/Check";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";

import { ALL_RESOURCES, ALL_ACTIONS, ALL_ROUTES, RESOURCE_LABELS, ACTION_LABELS, CATEGORY_LABELS, isActionSupported } from "@/interface";
import { roleLabel } from "@/lib/utils";
import { styled } from "@mui/material/styles";

const typographyH5FontWeightColorSx = { fontWeight: 700, color: LIB_IUH_LEGACY_COLORS["#059669"] } as const;
const typographyH5FontWeightColorSx2 = { fontWeight: 700, color: LIB_IUH_LEGACY_COLORS["#0284C7"] } as const;
const checkCircleOutlineOutlinedIconFontSizeColorSx = { fontSize: 18, color: LIB_IUH_LEGACY_COLORS["#059669"] } as const;
const typographyFontFamilyFontSizeSx = { fontFamily: "JetBrains Mono, monospace", fontSize: "0.8rem", fontWeight: 700, color: LIB_IUH_LEGACY_COLORS["#94A3B8"] } as const;
const boxPMSx = {
  p: 2,
  m: 0,
  maxHeight: 280,
  overflow: "auto",
  fontFamily: "JetBrains Mono, monospace",
  fontSize: "0.78rem",
  lineHeight: 1.6,
  color: LIB_IUH_LEGACY_COLORS["#38BDF8"],
} as const;

const paperOutlinedLayoutSx = {
  p: 2.5,
  borderRadius: 2,
  borderColor: "divider",
  bgcolor: "background.paper",
  display: "flex",
  flexDirection: { xs: "column", sm: "row" },
  justifyContent: "space-between",
  alignItems: { xs: "flex-start", sm: "center" },
  gap: 2,
} as const;
const verifiedUserOutlinedIconFontSizeSx = { fontSize: 24 } as const;
const typographyBody2FontSizeSx = { fontSize: "0.84rem" } as const;
const chipFontWeightBorderRadiusSx = { fontWeight: 700, borderRadius: 1, py: 0.5 } as const;
const boxLayoutSx = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
  gap: 2,
} as const;
const paperOutlinedPBorderRadiusSx = {
  p: 2,
  borderRadius: 2,
  borderColor: "divider",
  bgcolor: "background.paper",
} as const;
const LibIuhPaperOutlinedPBorderRadius = styled(LibIuhPaper)(({ theme }) => theme.unstable_sx(paperOutlinedPBorderRadiusSx)) as typeof LibIuhPaper;
const typographyCaptionFontWeightTextTransformSx = { fontWeight: 700, textTransform: "uppercase" } as const;
const stackAlignItemsMtSx = { alignItems: "baseline", mt: 0.5 } as const;
const stackAlignItemsMtSx2 = { alignItems: "center", mt: 1 } as const;
const chipFontWeightBorderRadiusSx2 = { fontWeight: 700, borderRadius: 1 } as const;
const boxLayoutSx2 = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", lg: "1fr 1.15fr" },
  gap: 2.5,
} as const;
const paperOutlinedPBorderRadiusSx2 = {
  p: 2.5,
  borderRadius: 2,
  borderColor: "divider",
  bgcolor: "background.paper",
  display: "flex",
  flexDirection: "column",
} as const;
const boxMbSx = { mb: 2 } as const;
const typographySubtitle2FontWeightFontSizeSx = { fontWeight: 700, fontSize: "0.92rem" } as const;
const stackMaxHeightOverflowYSx = { maxHeight: 420, overflowY: "auto", pr: 0.5 } as const;
const typographyCaptionFontWeightColorSx = { fontWeight: 700, color: "primary.main", textTransform: "uppercase", letterSpacing: 0.5, display: "block", mb: 0.75 } as const;
const boxDisplayFlexWrapSx = { display: "flex", flexWrap: "wrap", gap: 0.75 } as const;
const checkCircleOutlineOutlinedIconFontSizeSx = { fontSize: "14px !important" } as const;
const typographyBody2FontStylePySx = { fontStyle: "italic", py: 2, textAlign: "center" } as const;
const paperOutlinedBorderRadiusBorderColorSx = {
  borderRadius: 2,
  borderColor: "divider",
  bgcolor: "background.paper",
  overflow: "hidden",
} as const;
const tableContainerMaxHeightSx = { maxHeight: 420 } as const;
const tableCellFontWeightWidthSx = { fontWeight: 700, width: "25%" } as const;
const tableCellPySx = { py: 1.1 } as const;
const typographyBody2FontWeightFontSizeSx = { fontWeight: 700, fontSize: "0.82rem" } as const;
const tableCellPySx2 = { py: 1 } as const;
const boxPtSx = { pt: 1 } as const;
const buttonTextTextTransformColorSx = { textTransform: "none", color: "text.secondary", fontSize: "0.82rem", fontWeight: 600 } as const;
const boxLayoutSx3 = {
  p: 1.5,
  px: 2,
  borderBottom: "1px solid rgba(255,255,255,0.08)",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
} as const;
const codeOutlinedIconFontSizeColorSx = { fontSize: 18, color: "primary.light" } as const;
const checkFontSizeSx = { fontSize: 16 } as const;

export function EffectiveInspectorTab({
  effectivePermissionsPreview,
  setToast,
  inspectorMode = "user",
  setInspectorMode,
  roles,
  selectedRole,
  setSelectedRole,
  staffList,
  selectedUserId,
  setSelectedUserId,
}: EffectiveInspectorTabProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [copied, setCopied] = useState(false);
  const [showJson, setShowJson] = useState(false);

  const jsonString = JSON.stringify(effectivePermissionsPreview, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setToast({
      open: true,
      message: "Đã sao chép cấu hình quyền vào bộ nhớ tạm!",
      severity: "success",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const getRouteLabel = (path: string) => {
    const found = ALL_ROUTES.find((r) => r.path === path);
    return found ? found.label : path;
  };

  // Group allowed routes by category
  const allowedRoutesByCategory = React.useMemo(() => {
    const map: Partial<Record<RouteCategory, string[]>> = {};
    const allowedSet = new Set(effectivePermissionsPreview.allowedPages);
    ALL_ROUTES.forEach((r) => {
      if (allowedSet.has(r.path)) {
        const cat = r.category || "library";
        if (!map[cat]) map[cat] = [];
        map[cat]!.push(r.path);
      }
    });
    return map;
  }, [effectivePermissionsPreview.allowedPages]);

  // Count granted CRUD operations (only across actually supported actions)
  const crudStats = React.useMemo(() => {
    let granted = 0;
    let total = 0;
    ALL_RESOURCES.forEach((res) => {
      const perms = effectivePermissionsPreview.crud?.[res];
      ALL_ACTIONS.forEach((act) => {
        if (!isActionSupported(res, act)) return;
        total++;
        if (perms?.[act]) granted++;
      });
    });
    return { granted, total };
  }, [effectivePermissionsPreview.crud]);

  return (
    <LibIuhStack spacing={2.5}>
      {/* ── TOP BANNER: Nhân viên đang kiểm tra & Trạng thái ─────────────────── */}
      <LibIuhPaper
        variant="outlined"
        sx={paperOutlinedLayoutSx}
      >
        <LibIuhCenteredStack direction="row" spacing={1.5}>
          <LibIuhBox
            sx={{
              width: 42,
              height: 42,
              borderRadius: 1.5,
              bgcolor: alpha(theme.palette.success.main, 0.1),
              color: theme.palette.success.main,
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
            }}
          >
            <VerifiedUserOutlinedIcon sx={verifiedUserOutlinedIconFontSizeSx} />
          </LibIuhBox>
          <LibIuhBox>
            <LibIuhBoldText variant="subtitle1">
              Bản Tóm Tắt Quyền Hạn Đang Áp Dụng
            </LibIuhBoldText>
            <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2FontSizeSx}>
              Tổng hợp quyền thực tế nhân viên có thể sử dụng khi đăng nhập vào hệ thống
            </LibIuhTypography>
          </LibIuhBox>
        </LibIuhCenteredStack>

        <LibIuhChip
          icon={effectivePermissionsPreview.isCustom ? <CheckCircleOutlineOutlinedIcon /> : undefined}
          label={
            effectivePermissionsPreview.isCustom
              ? "Đang dùng thiết lập đặc quyền riêng"
              : "Đang dùng bộ quyền chuẩn theo chức vụ"
          }
          color={effectivePermissionsPreview.isCustom ? "primary" : "default"}
          sx={chipFontWeightBorderRadiusSx}
        />
      </LibIuhPaper>

      {/* ── KPI METRICS SUMMARY CARDS ───────────────────────────────────────── */}
      <LibIuhBox
        sx={boxLayoutSx}
      >
        <LibIuhPaperOutlinedPBorderRadius
          variant="outlined"
        >
          <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontWeightTextTransformSx}>
            Màn hình được phép mở
          </LibIuhTypography>
          <LibIuhStack direction="row" spacing={1} sx={stackAlignItemsMtSx}>
            <LibIuhTypography variant="h5" sx={typographyH5FontWeightColorSx}>
              {effectivePermissionsPreview.allowedPages.length}
            </LibIuhTypography>
            <LibIuhTypography variant="body2" color="text.secondary">
              / {ALL_ROUTES.length} màn hình
            </LibIuhTypography>
          </LibIuhStack>
        </LibIuhPaperOutlinedPBorderRadius>

        <LibIuhPaperOutlinedPBorderRadius
          variant="outlined"
        >
          <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontWeightTextTransformSx}>
            Thao tác nghiệp vụ được cấp
          </LibIuhTypography>
          <LibIuhStack direction="row" spacing={1} sx={stackAlignItemsMtSx}>
            <LibIuhTypography variant="h5" sx={typographyH5FontWeightColorSx2}>
              {crudStats.granted}
            </LibIuhTypography>
            <LibIuhTypography variant="body2" color="text.secondary">
              / {crudStats.total} tác vụ thực tế
            </LibIuhTypography>
          </LibIuhStack>
        </LibIuhPaperOutlinedPBorderRadius>

        <LibIuhPaperOutlinedPBorderRadius
          variant="outlined"
        >
          <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontWeightTextTransformSx}>
            Phương thức cấp quyền
          </LibIuhTypography>
          <LibIuhStack direction="row" spacing={1} sx={stackAlignItemsMtSx2}>
            <LibIuhChip
              size="small"
              icon={effectivePermissionsPreview.isCustom ? <CheckCircleOutlineOutlinedIcon /> : undefined}
              label={
                effectivePermissionsPreview.isCustom
                  ? "Đặc quyền riêng (User Override)"
                  : "Bộ quyền chuẩn theo chức vụ"
              }
              color={effectivePermissionsPreview.isCustom ? "primary" : "default"}
              sx={chipFontWeightBorderRadiusSx2}
            />
          </LibIuhStack>
        </LibIuhPaperOutlinedPBorderRadius>
      </LibIuhBox>

      {/* ── 2 COLUMN SUMMARY: Quyền mở màn hình & Quyền thao tác dữ liệu ─────── */}
      <LibIuhBox
        sx={boxLayoutSx2}
      >
        {/* Left: Danh sách màn hình được phép mở */}
        <LibIuhPaper
          variant="outlined"
          sx={paperOutlinedPBorderRadiusSx2}
        >
          <LibIuhBox sx={boxMbSx}>
            <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightFontSizeSx}>
              Màn hình chức năng được phép mở ({effectivePermissionsPreview.allowedPages.length} mục)
            </LibIuhTypography>
            <LibIuhTypography variant="caption" color="text.secondary">
              Các tính năng xuất hiện trên thanh điều hướng menu của nhân viên
            </LibIuhTypography>
          </LibIuhBox>

          <LibIuhStack spacing={2} sx={stackMaxHeightOverflowYSx}>
            {(Object.keys(allowedRoutesByCategory) as RouteCategory[]).map((cat) => {
              const paths = allowedRoutesByCategory[cat] || [];
              if (paths.length === 0) return null;

              return (
                <LibIuhBox key={cat}>
                  <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx}>
                    {CATEGORY_LABELS[cat]} ({paths.length})
                  </LibIuhTypography>
                  <LibIuhBox sx={boxDisplayFlexWrapSx}>
                    {paths.map((path) => (
                      <LibIuhChip
                        key={path}
                        label={getRouteLabel(path)}
                        size="small"
                        icon={<CheckCircleOutlineOutlinedIcon sx={checkCircleOutlineOutlinedIconFontSizeSx} />}
                        sx={{
                          fontWeight: 600,
                          fontSize: "0.78rem",
                          borderRadius: 1,
                          bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#059669"], 0.08),
                          color: LIB_IUH_LEGACY_COLORS["#059669"],
                          border: "1px solid",
                          borderColor: alpha(LIB_IUH_LEGACY_COLORS["#059669"], 0.2),
                        }}
                      />
                    ))}
                  </LibIuhBox>
                </LibIuhBox>
              );
            })}

            {effectivePermissionsPreview.allowedPages.length === 0 && (
              <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2FontStylePySx}>
                Nhân viên hiện không được mở màn hình nào.
              </LibIuhTypography>
            )}
          </LibIuhStack>
        </LibIuhPaper>

        {/* Right: Bảng thao tác nghiệp vụ (6 Actions) */}
        <LibIuhPaper
          variant="outlined"
          sx={paperOutlinedBorderRadiusBorderColorSx}
        >
          <LibIuhBox
            sx={{
              px: 2.5,
              py: 1.75,
              borderBottom: 1,
              borderColor: "divider",
              bgcolor: isDark ? "background.default" : LIB_IUH_LEGACY_COLORS["#F8FAFC"],
            }}
          >
            <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightFontSizeSx}>
              Quyền thao tác nghiệp vụ thư viện (Chi tiết 6 hành động)
            </LibIuhTypography>
            <LibIuhTypography variant="caption" color="text.secondary">
              Chi tiết các tác vụ được phép thực hiện trên từng phân hệ sách & bạn đọc
            </LibIuhTypography>
          </LibIuhBox>

          <LibIuhTableContainer sx={tableContainerMaxHeightSx}>
            <LibIuhTable size="small" stickyHeader>
              <LibIuhTableHead>
                <LibIuhTableRow sx={{ bgcolor: isDark ? alpha(LIB_IUH_COLORS.white, 0.02) : LIB_IUH_LEGACY_COLORS["#F1F5F9"] }}>
                  <LibIuhTableCell sx={tableCellFontWeightWidthSx}>Phân hệ</LibIuhTableCell>
                  {ALL_ACTIONS.map((act) => (
                    <LibIuhTableCell
                      key={act}
                      align="center"
                      sx={{
                        fontWeight: 700,
                        width: "12.5%",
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
                  const perms = effectivePermissionsPreview.crud?.[res] || {
                    read: false,
                    create: false,
                    update: false,
                    delete: false,
                    approve: false,
                    print: false,
                  };

                  return (
                    <LibIuhTableRow key={res} hover>
                      <LibIuhTableCell sx={tableCellPySx}>
                        <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFontSizeSx}>
                          {RESOURCE_LABELS[res] || res}
                        </LibIuhTypography>
                      </LibIuhTableCell>
                      {ALL_ACTIONS.map((act) => {
                        if (!isActionSupported(res, act)) {
                          return (
                            <LibIuhTableCell key={act} align="center" sx={tableCellPySx2}>
                              <LibIuhTypography variant="caption" color="text.disabled" sx={{ userSelect: "none" }}>
                                —
                              </LibIuhTypography>
                            </LibIuhTableCell>
                          );
                        }
                        const isGranted = Boolean(perms[act]);
                        return (
                          <LibIuhTableCell key={act} align="center" sx={tableCellPySx2}>
                            {isGranted ? (
                              <CheckCircleOutlineOutlinedIcon sx={checkCircleOutlineOutlinedIconFontSizeColorSx} />
                            ) : (
                              <CancelOutlinedIcon sx={{ fontSize: 18, color: isDark ? LIB_IUH_LEGACY_COLORS["#475569"] : LIB_IUH_LEGACY_COLORS["#CBD5E1"] }} />
                            )}
                          </LibIuhTableCell>
                        );
                      })}
                    </LibIuhTableRow>
                  );
                })}
              </LibIuhTableBody>
            </LibIuhTable>
          </LibIuhTableContainer>
        </LibIuhPaper>
      </LibIuhBox>

      {/* ── BOTTOM: Tùy chọn xem dữ liệu kỹ thuật (Ẩn mặc định cho thủ thư) ──── */}
      <LibIuhBox sx={boxPtSx}>
        <LibIuhButton
          size="small"
          variant="text"
          startIcon={showJson ? <ExpandLessIcon /> : <ExpandMoreIcon />}
          onClick={() => setShowJson(!showJson)}
          sx={buttonTextTextTransformColorSx}
        >
          {showJson ? "Ẩn cấu hình kỹ thuật (JSON)" : "Xem chi tiết cấu hình kỹ thuật (Dành cho Quản trị viên IT)"}
        </LibIuhButton>

        <Collapse in={showJson}>
          <LibIuhPaper
            variant="outlined"
            sx={{
              mt: 1.5,
              borderRadius: 2,
              borderColor: "divider",
              bgcolor: isDark ? LIB_IUH_LEGACY_COLORS["#0A0D14"] : LIB_IUH_LEGACY_COLORS["#1E293B"],
              color: LIB_IUH_LEGACY_COLORS["#E2E8F0"],
              overflow: "hidden",
            }}
          >
            <LibIuhBox
              sx={boxLayoutSx3}
            >
              <LibIuhCenteredStack direction="row" spacing={1}>
                <CodeOutlinedIcon sx={codeOutlinedIconFontSizeColorSx} />
                <LibIuhTypography sx={typographyFontFamilyFontSizeSx}>
                  runtime_payload.json
                </LibIuhTypography>
              </LibIuhCenteredStack>
              <LibIuhButton
                size="small"
                startIcon={copied ? <Check sx={checkFontSizeSx} /> : <ContentCopyIcon sx={checkFontSizeSx} />}
                onClick={handleCopy}
                sx={{
                  color: copied ? LIB_IUH_LEGACY_COLORS["#10B981"] : LIB_IUH_LEGACY_COLORS["#E2E8F0"],
                  textTransform: "none",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  bgcolor: "rgba(255,255,255,0.08)",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.15)" },
                }}
              >
                {copied ? "Đã chép" : "Sao chép cấu hình"}
              </LibIuhButton>
            </LibIuhBox>

            <LibIuhBox
              component="pre"
              sx={boxPMSx}
            >
              {jsonString}
            </LibIuhBox>
          </LibIuhPaper>
        </Collapse>
      </LibIuhBox>
    </LibIuhStack>
  );
}
export default EffectiveInspectorTab;

