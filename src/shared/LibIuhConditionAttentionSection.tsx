"use client";
import type { ConditionAttentionItem, ConditionAttentionReport } from "@/interface/Iborrow";
import LibIuhMoreActions from "@/shared/LibIuhMoreActions";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhCheckbox, LibIuhChip, LibIuhLinearProgress, LibIuhPaper, LibIuhStack, LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableContainer, LibIuhTableHead, LibIuhTableRow, LibIuhTypography, LibIuhStartAlignedStack, LibIuhFlexibleBox, LibIuhSemiboldText, LibIuhMonospaceText, LibIuhBoldChip, LibIuhBlockText } from "@/shared/primitives";
import { useCallback, useEffect, useState } from "react";
import { Collapse } from "@mui/material";
import ArchiveOutlinedIcon from "@mui/icons-material/ArchiveOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import HandymanOutlinedIcon from "@mui/icons-material/HandymanOutlined";
import RefreshOutlinedIcon from "@mui/icons-material/RefreshOutlined";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import api, { getErrorMessage } from "@/lib/api-client";
import { CONDITION_LABELS, type CopyCondition } from "@/lib/constants/copy";
import { usePermission, getPermissionDeniedReason } from "@/lib/permission-context";
import LibIuhConfirmDialog from "@/shared/LibIuhConfirmDialog";
import { fadeInUp, slideInRight } from "@/lib/animations";
import { styled } from "@mui/material/styles";

const warningAmberOutlinedIconColorFontSizeSx = { color: LIB_IUH_COLORS.warning, fontSize: 26 } as const;
const typographyH6LayoutSx = { fontWeight: 700, color: LIB_IUH_COLORS.white, display: "flex", alignItems: "center" } as const;
const chipMlFontWeightSx = { ml: 1.5, fontWeight: 700, bgcolor: "rgba(212, 175, 55, 0.25)", color: LIB_IUH_LEGACY_COLORS["#FDE68A"] } as const;
const buttonOutlinedColorBorderColorSx2 = { color: LIB_IUH_COLORS.white, borderColor: "rgba(255,255,255,0.3)", borderRadius: 1.5, textTransform: "none", fontWeight: 600 } as const;

const alertBorderRadiusSx = { borderRadius: 2 } as const;
const boxPositionTopSx = { position: "absolute", top: -40, right: -40, width: 180, height: 180, borderRadius: "50%", bgcolor: "rgba(212,175,55,0.06)", pointerEvents: "none" } as const;
const boxPositionBottomSx = { position: "absolute", bottom: -60, left: 200, width: 220, height: 220, borderRadius: "50%", bgcolor: "rgba(48, 79, 254,0.08)", pointerEvents: "none" } as const;
const stackZIndexAlignItemsSx = { zIndex: 1, alignItems: "center" } as const;
const avatarBgcolorWidthSx = { bgcolor: "rgba(212, 175, 55, 0.2)", width: 48, height: 48, border: "1px solid rgba(212, 175, 55, 0.4)" } as const;
const typographyBody2ColorMtSx = { color: "rgba(255,255,255,0.75)", mt: 0.3, fontSize: "0.82rem" } as const;
const buttonOutlinedColorBorderColorSx = { color: "rgba(255,255,255,0.9)", borderColor: "rgba(255,255,255,0.25)", borderRadius: 1.5, textTransform: "none" } as const;
const LibIuhButtonOutlinedColorBorderColor = styled(LibIuhButton)(({ theme }) => theme.unstable_sx(buttonOutlinedColorBorderColorSx)) as typeof LibIuhButton;
const stackPtSx = { pt: 1 } as const;
const boxLayoutSx = { display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(5, 1fr)" }, gap: 2 } as const;
const typographyCaptionFontWeightTextTransformSx = { fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 } as const;
const typographyH4FontWeightLineHeightSx = { fontWeight: 700, lineHeight: 1.2 } as const;
const paperOutlinedLayoutSx = { p: 1.5, borderRadius: 2, display: "flex", alignItems: "center", gap: 1.5, borderColor: "error.main" } as const;
const LibIuhPaperOutlinedLayout = styled(LibIuhPaper)(({ theme }) => theme.unstable_sx(paperOutlinedLayoutSx)) as typeof LibIuhPaper;
const typographyBody2FlexSx = { flex: 1 } as const;
const paperOutlinedBorderRadiusOverflowSx = { borderRadius: 1, overflow: "hidden" } as const;
const LibIuhPaperOutlinedBorderRadiusOverflow = styled(LibIuhPaper)(({ theme }) => theme.unstable_sx(paperOutlinedBorderRadiusOverflowSx)) as typeof LibIuhPaper;
const tableRowAppearanceSx = { "& .MuiTableCell-head": { fontWeight: 700, bgcolor: "action.hover", fontSize: "0.78rem", textTransform: "uppercase", letterSpacing: 0.5, color: "text.secondary" } } as const;
const chipOutlinedFontWeightFontSizeSx = { fontWeight: 600, fontSize: "0.72rem", borderRadius: 1.5 } as const;
const chipFontWeightFontSizeSx = { fontWeight: 700, fontSize: "0.75rem", borderRadius: 1.5, mb: 0.5 } as const;

const ACTION_COLOR: Record<string, "warning" | "error" | "info"> = {
  repair: "warning",
  review: "error",
  dispose: "info",
};

const STAT_DEFS = [
  {
    key: "minor_damage" as const,
    label: "Hư nhẹ",
    gradient: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#F59E0B"]} 0%, ${LIB_IUH_LEGACY_COLORS["#D97706"]} 100%)`,
    icon: <HandymanOutlinedIcon />,
  },
  {
    key: "major_damage" as const,
    label: "Hư nặng",
    gradient: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#EF4444"]} 0%, ${LIB_IUH_LEGACY_COLORS["#DC2626"]} 100%)`,
    icon: <WarningAmberOutlinedIcon />,
  },
  {
    key: "lost" as const,
    label: "Mất",
    gradient: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#8B5CF6"]} 0%, ${LIB_IUH_LEGACY_COLORS["#6D28D9"]} 100%)`,
    icon: <DeleteOutlineOutlinedIcon />,
  },
  {
    key: "maintenance" as const,
    label: "Bảo trì",
    gradient: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#06B6D4"]} 0%, ${LIB_IUH_LEGACY_COLORS["#0891B2"]} 100%)`,
    icon: <BuildOutlinedIcon />,
  },
  {
    key: "disposed" as const,
    label: "Đã thanh lý",
    gradient: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#6366F1"]} 0%, ${LIB_IUH_LEGACY_COLORS["#4338CA"]} 100%)`,
    icon: <ArchiveOutlinedIcon />,
  },
];

export default function LibIuhConditionAttentionSection() {
  const { can } = usePermission();
  const canDeleteBook = can("books", "delete");
  const [report, setReport] = useState<ConditionAttentionReport | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [pendingAction, setPendingAction] = useState<{
    kind: "dispose";
    item: ConditionAttentionItem;
  } | null>(null);
  const [acting, setActing] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [bulkConfirmOpen, setBulkConfirmOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const load = useCallback(async () => {
    setRefreshing(true);
    setError("");
    try {
      const data = await api.getConditionAttention();
      setReport(data);
      setSelectedIds((prev) => new Set([...prev].filter((id) => data.items.some((i) => i.copy_id === id))));
    } catch (err) {
      setError(getErrorMessage(err) || "Không tải được báo cáo sách cần xử lý");
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const handleConfirmAction = async () => {
    if (!pendingAction) return;
    setActing(true);
    try {
      await api.deleteBookCopy(pendingAction.item.copy_id);
      setNotice(`Đã xóa bản ${pendingAction.item.barcode} khỏi kho.`);
      setPendingAction(null);
      await load();
    } catch (err) {
      setError(getErrorMessage(err) || "Xử lý thất bại");
    } finally {
      setActing(false);
    }
  };

  const handleBulkDispose = async () => {
    const ids = [...selectedIds];
    if (ids.length === 0) return;
    setActing(true);
    try {
      const res = await api.bulkDisposeCopies(ids);
      const skippedMsg = res.skipped.length > 0
        ? ` Bỏ qua ${res.skipped.length} bản (${res.skipped.map((s) => s.reason).join("; ")}).`
        : "";
      setNotice(`Đã xóa ${res.deleted} bản khỏi kho.${skippedMsg}`);
      setSelectedIds(new Set());
      setBulkConfirmOpen(false);
      await load();
    } catch (err) {
      setError(getErrorMessage(err) || "Xóa hàng loạt thất bại");
    } finally {
      setActing(false);
    }
  };

  const toggleSelect = (copyId: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(copyId)) next.delete(copyId);
      else next.add(copyId);
      return next;
    });
  };

  const toggleSelectAll = () => {
    setSelectedIds((prev) => {
      if (!report) return prev;
      if (prev.size === report.items.length) return new Set();
      return new Set(report.items.map((i) => i.copy_id));
    });
  };

  if (error) {
    return <LibIuhAlert severity="error" sx={alertBorderRadiusSx}>{error}</LibIuhAlert>;
  }

  if (!report) return null;

  if (report.summary.total === 0) {
    return (
      <LibIuhAlert severity="success" sx={alertBorderRadiusSx}>
        Không có sách nào cần sửa chữa hay thanh lý. Kho sách đang trong tình trạng tốt.
      </LibIuhAlert>
    );
  }

  const total = Math.max(report.summary.total, 1);

  return (
    <LibIuhStack spacing={2}>
      {/* IUH brand styled header */}
      <LibIuhBox sx={{
        p: 2.5,
        borderRadius: 1,
        background: `linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_LEGACY_COLORS["#173859"]} 55%, ${LIB_IUH_COLORS.primary} 120%)`,
        border: "1px solid",
        borderColor: "rgba(212, 175, 55, 0.3)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 2,
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 4px 20px rgba(10, 37, 64, 0.15)",
      }}>
        <LibIuhBox sx={boxPositionTopSx} />
        <LibIuhBox sx={boxPositionBottomSx} />
        <LibIuhStack direction="row" spacing={2} sx={stackZIndexAlignItemsSx}>
          <LibIuhAvatar sx={avatarBgcolorWidthSx}>
            <WarningAmberOutlinedIcon sx={warningAmberOutlinedIconColorFontSizeSx} />
          </LibIuhAvatar>
          <LibIuhBox>
            <LibIuhTypography variant="h6" sx={typographyH6LayoutSx}>
              Sách cần xử lý
              <LibIuhChip label={`${report.summary.total} bản`} size="small" sx={chipMlFontWeightSx} />
            </LibIuhTypography>
            <LibIuhTypography variant="body2" sx={typographyBody2ColorMtSx}>
              Theo dõi bản hư hỏng / mất để sửa chữa, thanh lý kịp thời
            </LibIuhTypography>
          </LibIuhBox>
        </LibIuhStack>
        <LibIuhStack direction="row" spacing={1.25} sx={stackZIndexAlignItemsSx}>
          <LibIuhButton
            variant="outlined"
            size="small"
            startIcon={isCollapsed ? <ExpandMoreIcon /> : <ExpandLessIcon />}
            onClick={() => setIsCollapsed(!isCollapsed)}
            sx={buttonOutlinedColorBorderColorSx2}
          >
            {isCollapsed ? "Mở rộng chi tiết" : "Thu gọn"}
          </LibIuhButton>
          <LibIuhButtonOutlinedColorBorderColor
            component="a"
            href="/books"
            variant="outlined"
            size="small"
          >
            Kho sách
          </LibIuhButtonOutlinedColorBorderColor>
          <LibIuhButtonOutlinedColorBorderColor
            variant="outlined"
            size="small"
            startIcon={<RefreshOutlinedIcon />}
            onClick={() => void load()}
            disabled={refreshing}
          >
            Tải lại
          </LibIuhButtonOutlinedColorBorderColor>
        </LibIuhStack>
      </LibIuhBox>

      <Collapse in={!isCollapsed}>
        <LibIuhStack spacing={2} sx={stackPtSx}>

      {/* Stat cards */}
      <LibIuhBox sx={boxLayoutSx}>
        {STAT_DEFS.map((stat, idx) => (
          <LibIuhPaper
            key={stat.key}
            variant="outlined"
            sx={{
              p: 2.5,
              borderRadius: 1,
              position: "relative",
              overflow: "hidden",
              borderColor: "divider",
              transition: "transform 0.2s, box-shadow 0.2s",
              animation: `${fadeInUp} 0.4s ease-out`,
              animationDelay: `${idx * 0.07}s`,
              animationFillMode: "both",
              "&:hover": { transform: "translateY(-2px)", boxShadow: 4 },
            }}
          >
            <LibIuhBox sx={{
              position: "absolute", top: 0, right: 0,
              width: 80, height: 80,
              background: stat.gradient,
              opacity: 0.12,
              borderRadius: "0 12px 0 80px",
            }} />
            <LibIuhStartAlignedStack direction="row" spacing={1.5}>
              <LibIuhAvatar sx={{ background: stat.gradient, width: 44, height: 44, boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}>
                {stat.icon}
              </LibIuhAvatar>
              <LibIuhFlexibleBox>
                <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontWeightTextTransformSx}>
                  {stat.label}
                </LibIuhTypography>
                <LibIuhTypography variant="h4" sx={typographyH4FontWeightLineHeightSx}>
                  {report.summary[stat.key]}
                </LibIuhTypography>
              </LibIuhFlexibleBox>
            </LibIuhStartAlignedStack>
            <LibIuhLinearProgress variant="determinate" value={Math.min(100, (report.summary[stat.key] / total) * 100)} sx={{
              mt: 1.5, height: 3, borderRadius: 2,
              bgcolor: "action.hover",
              "& .MuiLinearProgress-bar": { background: stat.gradient, borderRadius: 2 },
            }} />
          </LibIuhPaper>
        ))}
      </LibIuhBox>

      {/* Notice after quick actions */}
      {notice ? (
        <LibIuhAlert severity="success" onClose={() => setNotice("")} sx={alertBorderRadiusSx}>
          {notice}
        </LibIuhAlert>
      ) : null}

      {/* Bulk dispose bar */}
      {selectedIds.size > 0 ? (
        <LibIuhPaperOutlinedLayout variant="outlined">
          <LibIuhBoldChip label={`${selectedIds.size} đã chọn`} size="small" color="warning" />
          <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2FlexSx}>
            Xóa vĩnh viễn các bản đã chọn khỏi kho (bản đang mượn sẽ được bỏ qua).
          </LibIuhTypography>
          <LibIuhButton size="small" variant="text" color="inherit" onClick={() => setSelectedIds(new Set())}>
            Bỏ chọn
          </LibIuhButton>
          <LibIuhButton
            size="small"
            variant="contained"
            color="error"
            disabled={!canDeleteBook || acting}
            onClick={() => setBulkConfirmOpen(true)}
          >
            Xóa đã chọn
          </LibIuhButton>
        </LibIuhPaperOutlinedLayout>
      ) : null}

      {/* Detail table */}
      <LibIuhPaperOutlinedBorderRadiusOverflow variant="outlined">
        <LibIuhTableContainer>
          <LibIuhTable size="small">
            <LibIuhTableHead>
              <LibIuhTableRow sx={tableRowAppearanceSx}>
                <LibIuhTableCell padding="checkbox">
                  <LibIuhCheckbox
                    checked={report.items.length > 0 && selectedIds.size === report.items.length}
                    indeterminate={selectedIds.size > 0 && selectedIds.size < report.items.length}
                    onChange={toggleSelectAll}
                    slotProps={{ input: { "aria-label": "Chọn tất cả"  } }}
                  />
                </LibIuhTableCell>
                <LibIuhTableCell>Sách & Mã vạch</LibIuhTableCell>
                <LibIuhTableCell>Tình trạng</LibIuhTableCell>
                <LibIuhTableCell>Đề xuất</LibIuhTableCell>
                <LibIuhTableCell align="center">Hành động</LibIuhTableCell>
              </LibIuhTableRow>
            </LibIuhTableHead>
            <LibIuhTableBody>
              {report.items.map((item, idx) => (
                <LibIuhTableRow
                  key={item.copy_id}
                  hover
                  selected={selectedIds.has(item.copy_id)}
                  sx={{
                    transition: "background 0.15s",
                    animation: `${slideInRight} 0.3s ease-out`,
                    animationDelay: `${idx * 0.03}s`,
                    animationFillMode: "both",
                    "&:last-child td": { border: 0 },
                  }}
                >
                  <LibIuhTableCell padding="checkbox">
                    <LibIuhCheckbox
                      checked={selectedIds.has(item.copy_id)}
                      onChange={() => toggleSelect(item.copy_id)}
                      slotProps={{ input: { "aria-label": `Chọn ${item.barcode}`  } }}
                    />
                  </LibIuhTableCell>
                  <LibIuhTableCell>
                    <LibIuhSemiboldText variant="body2">
                      {item.book?.title || "—"}
                    </LibIuhSemiboldText>
                    <LibIuhMonospaceText variant="caption" color="text.secondary">
                      {item.barcode}
                    </LibIuhMonospaceText>
                  </LibIuhTableCell>
                  <LibIuhTableCell>
                    <LibIuhChip
                      size="small"
                      variant="outlined"
                      label={CONDITION_LABELS[item.condition as CopyCondition] || item.condition}
                      sx={chipOutlinedFontWeightFontSizeSx}
                    />
                  </LibIuhTableCell>
                  <LibIuhTableCell>
                    <LibIuhChip
                      size="small"
                      color={ACTION_COLOR[item.recommendation.action] || "default"}
                      label={item.recommendation.label}
                      sx={chipFontWeightFontSizeSx}
                    />
                    <LibIuhBlockText variant="caption" color="text.secondary">
                      {item.recommendation.reason}
                    </LibIuhBlockText>
                  </LibIuhTableCell>
                  <LibIuhTableCell align="center">
                    <LibIuhMoreActions actions={[{ key: "dispose", label: "Thanh lý", disabled: !canDeleteBook || acting || item.recommendation.action === "repair", danger: true, onClick: () => setPendingAction({ kind: "dispose", item }) }]} />
                  </LibIuhTableCell>
                </LibIuhTableRow>
              ))}
            </LibIuhTableBody>
          </LibIuhTable>
        </LibIuhTableContainer>
      </LibIuhPaperOutlinedBorderRadiusOverflow>
      </LibIuhStack>
      </Collapse>

      <LibIuhConfirmDialog
        open={Boolean(pendingAction)}
        title="Xác nhận thanh lý bản sao"
        message={
          pendingAction
            ? `Xóa bản sao ${pendingAction.item.barcode} (${pendingAction.item.book?.title || ""}) khỏi kho? Thao tác này không thể hoàn tác.`
            : ""
        }
        confirmLabel="Xóa khỏi kho"
        onConfirm={() => void handleConfirmAction()}
        onCancel={() => setPendingAction(null)}
        loading={acting}
        severity="error"
      />

      <LibIuhConfirmDialog
        open={bulkConfirmOpen}
        title={`Xác nhận xóa ${selectedIds.size} bản sao`}
        message={`Xóa vĩnh viễn ${selectedIds.size} bản đã chọn khỏi kho? Lịch sử mượn được giữ lại. Bản đang được mượn sẽ tự động bỏ qua. Thao tác này không thể hoàn tác.`}
        confirmLabel="Xóa vĩnh viễn"
        onConfirm={() => void handleBulkDispose()}
        onCancel={() => setBulkConfirmOpen(false)}
        loading={acting}
        severity="error"
      />
    </LibIuhStack>
  );
}
