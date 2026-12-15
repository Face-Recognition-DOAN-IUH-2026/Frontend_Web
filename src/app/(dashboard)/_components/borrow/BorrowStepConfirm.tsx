"use client";


import type { BorrowStepConfirmProps, BorrowCartItem } from "@/interface/Iborrow";
import type { FineBracket } from "@/interface/Ireturn";
export type { BorrowStepConfirmProps } from "@/interface/Iborrow";
import { LibIuhAlert, LibIuhBox, LibIuhButton, LibIuhCheckbox, LibIuhCircularProgress, LibIuhFormControlLabel, LibIuhGrid, LibIuhPaper, LibIuhStack, LibIuhTooltip, LibIuhTypography, LibIuhBoldText, LibIuhFlexibleBox, LibIuhCenteredStack, LibIuhSemiboldChip } from "@/shared/primitives";
import React from "react";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CheckCircleIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import LocalLibraryIcon from "@mui/icons-material/LocalLibraryOutlined";

import { usePermission, getPermissionDeniedReason } from "@/lib/permission-context";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import { CONDITION_LABELS, getConditionColor, type CopyCondition } from "@/lib/constants/copy";

const gridFlexMinHeightSx = { flex: 1, minHeight: 0 } as const;
const gridDisplayFlexDirectionSx = { display: "flex", flexDirection: "column", gap: 2 } as const;
const typographyBody2FontWeightFontFamilySx = { fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" } as const;
const typographyBody2FontWeightColorSx = { fontWeight: 700, color: "primary.main" } as const;
const typographyBody2FontWeightColorSx2 = { fontWeight: 700, color: "error.main" } as const;
const stackMaxHeightOverflowYSx = { maxHeight: 260, overflowY: "auto" } as const;
const boxLayoutSx = {
  p: 1.2,
  borderRadius: "4px",
  border: "1px solid",
  borderColor: "divider",
  display: "flex",
  alignItems: "center",
  gap: 1.5,
} as const;
const typographyBody2FontWeightColorSx3 = { fontWeight: 700, color: "text.secondary", width: 24 } as const;
const alertBorderRadiusSx = { borderRadius: "4px" } as const;
const typographyCaptionDisplayMtSx = { display: "block", mt: 0.5 } as const;
const spanDisplayPaddingLeftStyle = { display: "block", paddingLeft: 8 } as const;
const spanWidthStyle = { width: "100%" } as const;
const buttonContainedPyBorderRadiusSx = {
  py: 1.6,
  borderRadius: "4px",
  fontWeight: 700,
  fontSize: "1.05rem",
  textTransform: "none",
} as const;
const buttonOutlinedTextTransformFontWeightSx = { textTransform: "none", fontWeight: 700, borderRadius: "4px" } as const;

export function BorrowStepConfirm({
  patronName,
  patronCode,
  borrowDateStr,
  dueDateStr,
  cartItems,
  creatingSlip,
  handleConfirmBorrowSlip,
  setCurrentStep,
  finePerDay,
  fineBrackets,
  maxBorrowDays,
  trustAssessment,
  extraConfirmed = false,
  setExtraConfirmed,
}: BorrowStepConfirmProps) {
  const { can } = usePermission();
  const canCreateBorrow = can("borrows", "create") || can("borrows", "approve");
  const standardBorrowDays = maxBorrowDays ?? 14;
  const finePerDayStr = Number(finePerDay ?? 5000).toLocaleString("vi-VN");

  const formatBracketRange = (from: number, to: number | null) =>
    to === null || to === undefined ? `${from}+ ngày` : `${from}–${to} ngày`;

  return (
    <LibIuhGrid container spacing={2} sx={gridFlexMinHeightSx}>
      {/* Left Column: Summary of Patron & Books */}
      <LibIuhGrid size={{ xs: 12, md: 7 }} sx={gridDisplayFlexDirectionSx}>
        <LibIuhDashboardCard title="Chi tiết phiếu mượn sách" actions={<LocalLibraryIcon color="primary" />}>
          <LibIuhStack spacing={2}>
            <LibIuhPaper
              variant="outlined"
              sx={{
                p: 2,
                borderRadius: "4px",
                bgcolor: (t) => (t.palette.mode === "dark" ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.01)"),
              }}
            >
              <LibIuhGrid container spacing={2}>
                <LibIuhGrid size={{ xs: 6 }}>
                  <LibIuhTypography variant="caption" color="text.secondary">Họ tên độc giả:</LibIuhTypography>
                  <LibIuhBoldText variant="body2">{patronName}</LibIuhBoldText>
                </LibIuhGrid>
                <LibIuhGrid size={{ xs: 6 }}>
                  <LibIuhTypography variant="caption" color="text.secondary">Mã số sinh viên (MSSV):</LibIuhTypography>
                  <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFontFamilySx}>
                    {patronCode}
                  </LibIuhTypography>
                </LibIuhGrid>
                <LibIuhGrid size={{ xs: 6 }}>
                  <LibIuhTypography variant="caption" color="text.secondary">Ngày mượn sách:</LibIuhTypography>
                  <LibIuhTypography variant="body2" sx={typographyBody2FontWeightColorSx}>
                    {borrowDateStr}
                  </LibIuhTypography>
                </LibIuhGrid>
                <LibIuhGrid size={{ xs: 6 }}>
                  <LibIuhTypography variant="caption" color="text.secondary">Hạn trả quy định (+{standardBorrowDays} ngày):</LibIuhTypography>
                  <LibIuhTypography variant="body2" sx={typographyBody2FontWeightColorSx2}>
                    {dueDateStr}
                  </LibIuhTypography>
                </LibIuhGrid>
              </LibIuhGrid>
            </LibIuhPaper>

            <LibIuhBoldText variant="subtitle2">
              Danh sách {cartItems.length} cuốn sách sẽ mượn:
            </LibIuhBoldText>

            <LibIuhStack spacing={1} sx={stackMaxHeightOverflowYSx}>
              {cartItems.map((item, idx) => (
                <LibIuhBox
                  key={item.barcode || idx}
                  sx={boxLayoutSx}
                >
                  <LibIuhTypography variant="body2" sx={typographyBody2FontWeightColorSx3}>
                    #{idx + 1}
                  </LibIuhTypography>
                  <LibIuhFlexibleBox>
                    <LibIuhBoldText variant="body2" noWrap>
                      {item.book?.title || item.isbn}
                    </LibIuhBoldText>
                    <LibIuhTypography variant="caption" color="text.secondary">
                      Mã bản sao: {item.copy_barcode || item.barcode} • Kệ: {item.shelf_location || "Chung"}
                    </LibIuhTypography>
                  </LibIuhFlexibleBox>
                  <LibIuhCenteredStack direction="row" spacing={0.5}>
                    {item.condition ? (
                      <LibIuhSemiboldChip
                        size="small"
                        label={CONDITION_LABELS[item.condition as CopyCondition] || item.condition}
                        color={getConditionColor(item.condition)}
                        variant="outlined"
                      />
                    ) : null}
                    <LibIuhSemiboldChip size="small" color="success" variant="outlined" label="Hợp lệ" />
                  </LibIuhCenteredStack>
                </LibIuhBox>
              ))}
            </LibIuhStack>
          </LibIuhStack>
        </LibIuhDashboardCard>
      </LibIuhGrid>

      {/* Right Column: Regulations & Confirm Action */}
      <LibIuhGrid size={{ xs: 12, md: 5 }} sx={gridDisplayFlexDirectionSx}>
        <LibIuhDashboardCard title="Quy định & Hoàn tất" actions={<CheckCircleIcon color="success" />}>
          <LibIuhStack spacing={2.5}>
            <LibIuhAlert severity="info" sx={alertBorderRadiusSx}>
              <LibIuhBoldText variant="subtitle2">Lưu ý mượn trả:</LibIuhBoldText>
              <LibIuhTypography variant="caption" sx={typographyCaptionDisplayMtSx}>
                • Thời hạn mượn sách tiêu chuẩn: <strong>{standardBorrowDays} ngày</strong>.<br />
                {fineBrackets && fineBrackets.length > 0 ? (
                  <>
                    • Phí phạt quá hạn theo bậc:<br />
                    {fineBrackets.map((b) => (
                      <span key={`${b.from}-${b.to ?? "max"}`} style={spanDisplayPaddingLeftStyle}>
                        {formatBracketRange(Number(b.from), b.to)}: <strong>{Number(b.amount).toLocaleString("vi-VN")}đ</strong>
                      </span>
                    ))}
                  </>
                ) : (
                  <>
                    • Phí phạt quá hạn: <strong>{finePerDayStr} đ/ngày/cuốn</strong>.<br />
                  </>
                )}
                • Độc giả có trách nhiệm bảo quản sách nguyên vẹn khi hoàn trả.
              </LibIuhTypography>
            </LibIuhAlert>

            {trustAssessment?.requires_extra_confirmation && (
              <LibIuhAlert severity="error" sx={alertBorderRadiusSx}>
                <LibIuhBoldText variant="subtitle2">
                  Cảnh báo Điểm Uy Tín thấp ({trustAssessment.trust_score}/100)
                </LibIuhBoldText>
                <LibIuhTypography variant="caption" sx={{ display: "block", mt: 0.5, mb: 1 }}>
                  Độc giả nằm trong nhóm Cảnh báo cao. Hạn mức mượn tối đa: {trustAssessment.recommended_max_books} cuốn.
                </LibIuhTypography>
                {setExtraConfirmed && (
                  <LibIuhFormControlLabel
                    control={
                      <LibIuhCheckbox
                        size="small"
                        checked={extraConfirmed}
                        onChange={(e) => setExtraConfirmed(e.target.checked)}
                      />
                    }
                    label="Xác nhận đã nhắc nhở độc giả trả sách đúng hạn"
                  />
                )}
              </LibIuhAlert>
            )}

            <LibIuhTooltip title={!canCreateBorrow ? getPermissionDeniedReason("borrows", "create") : ""}>
              <span style={spanWidthStyle}>
                <LibIuhButton
                  variant="contained"
                  size="large"
                  fullWidth
                  disabled={
                    creatingSlip ||
                    cartItems.length === 0 ||
                    !canCreateBorrow ||
                    (!!trustAssessment?.requires_extra_confirmation && !!setExtraConfirmed && !extraConfirmed)
                  }
                  onClick={() => {
                    if (!canCreateBorrow) return;
                    handleConfirmBorrowSlip();
                  }}
                  sx={buttonContainedPyBorderRadiusSx}
                >
                  {creatingSlip ? (
                    <LibIuhCenteredStack direction="row" spacing={1}>
                      <LibIuhCircularProgress size={22} color="inherit" />
                      <span>Đang tạo phiếu mượn...</span>
                    </LibIuhCenteredStack>
                  ) : (
                    `Xác nhận tạo phiếu (${cartItems.length} cuốn)`
                  )}
                </LibIuhButton>
              </span>
            </LibIuhTooltip>

            <LibIuhButton
              variant="outlined"
              fullWidth
              startIcon={<ArrowBackIcon />}
              onClick={() => setCurrentStep(1)}
              disabled={creatingSlip}
              sx={buttonOutlinedTextTransformFontWeightSx}
            >
              Quay lại chọn thêm sách
            </LibIuhButton>
          </LibIuhStack>
        </LibIuhDashboardCard>
      </LibIuhGrid>
    </LibIuhGrid>
  );
}
