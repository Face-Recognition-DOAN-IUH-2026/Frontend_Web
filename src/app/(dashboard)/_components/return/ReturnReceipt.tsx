"use client";


import type { ReturnReceiptProps } from "@/interface/Ireturn";
import type { BorrowRecord } from "@/interface/Iborrow";
export type { ReturnReceiptProps } from "@/interface/Ireturn";
import { LibIuhBox, LibIuhButton, LibIuhChip, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogTitle, LibIuhDivider, LibIuhStack, LibIuhTooltip, LibIuhTypography } from "@/shared/primitives";
import React from "react";
import { usePermission, getPermissionDeniedReason } from "@/lib/permission-context";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PrintIcon from "@mui/icons-material/Print";
import { QRCodeSVG } from "qrcode.react";

const dialogAppearanceSx = {
  "@media print": {
    "& .MuiBackdrop-root": { display: "none" },
    "& .MuiDialog-container": { height: "auto" },
    "& .MuiPaper-root": {
      boxShadow: "none",
      m: 0,
      p: 0,
      maxWidth: "100%",
      width: "100%",
    },
  },
} as const;
const dialogTitleTextAlignPbSx = { textAlign: "center", pb: 0 } as const;
const typographyCaptionTextTransformFontWeightSx = { textTransform: "uppercase", fontWeight: 700, color: "text.secondary" } as const;
const typographySubtitle1FontWeightColorSx = { fontWeight: 700, color: "primary.main", mt: 0.25 } as const;
const typographyBody2FontWeightMtSx = { fontWeight: 700, mt: 0.5, color: "text.primary" } as const;
const boxMtDisplaySx = { mt: 1, display: "flex", justifyContent: "center" } as const;
const chipFilledFontWeightFontSizeSx = { fontWeight: 700, fontSize: "0.75rem" } as const;
const dialogContentPtPbSx = { pt: 2, pb: 1 } as const;
const dividerMyBorderStyleSx = { my: 1.5, borderStyle: "dashed" } as const;
const stackJustifyContentAlignItemsSx = { justifyContent: "space-between", alignItems: "flex-start" } as const;
const typographyCaptionMinWidthSx = { minWidth: 110 } as const;
const stackAlignItemsMySx = { alignItems: "center", my: 1 } as const;
const typographyCaptionFontFamilyFontSizeSx = { fontFamily: "monospace", fontSize: "0.7rem" } as const;
const typographyBody2MySx = { my: 1 } as const;
const typographyCaptionDisplayFontStyleSx = { display: "block", fontStyle: "italic", mt: 1 } as const;
const dialogActionsJustifyContentPxSx = { justifyContent: "space-between", px: 3, pb: 2.5 } as const;

export default function ReturnReceipt({ record, patron, onClose }: ReturnReceiptProps) {
  const { can } = usePermission();
  const canPrintBorrow = can("borrows", "print");
  if (!record) return null;

  const totalDue = Number(
    record.total_due ??
    ((Number(record.fine_amount) || 0) + (Number(record.damage_fee) || 0))
  );

  const isPaid = Boolean(record.fine_paid || record.payment_ref || totalDue === 0);
  const paymentMethodLabel =
    record.payment_method === "qr_code" || record.payment_method === "vietqr" || record.payment_method === "sepay"
      ? "Chuyển khoản Ngân hàng (SePay)"
      : record.payment_method === "cash"
      ? "Tiền mặt"
      : totalDue > 0
      ? "Ghi nhận nợ (Chưa thu)"
      : "Miễn phí";

  const returnConditionLabel =
    record.return_condition === "new"
      ? "Mới"
      : record.return_condition === "good"
      ? "Tốt / Bình thường"
      : record.return_condition === "minor_damage"
      ? "Hư hỏng nhẹ"
      : record.return_condition === "major_damage" || record.return_condition === "damaged"
      ? "Hư hỏng nặng / Rách"
      : record.return_condition === "lost"
      ? "Mất sách"
      : record.return_condition || "Bình thường";

  const transactionDate = record.paid_at
    ? new Date(record.paid_at).toLocaleString("vi-VN")
    : record.return_at
    ? new Date(record.return_at).toLocaleString("vi-VN")
    : new Date().toLocaleString("vi-VN");

  const patronDisplayName = patron?.full_name
    ? `${patron.full_name} (${patron.student_code || ""})`
    : patron?.student_code ?? "—";

  const refCode = record.payment_ref || `RET-${record.id.slice(0, 8).toUpperCase()}`;
  const hasRealRef = Boolean(record.payment_ref);

  const rows: Array<{ label: string; value: string; strong?: boolean; color?: string }> = [
    { label: "Mã giao dịch", value: refCode },
    { label: "Thời gian", value: transactionDate },
    { label: "Độc giả", value: patronDisplayName },
    { label: "Nhan đề sách", value: record.book?.title ?? record.book_id },
    { label: "Tình trạng sách", value: returnConditionLabel },
    {
      label: "Phạt trễ hạn",
      value: `${Number(record.fine_amount ?? 0).toLocaleString("vi-VN")} đ`,
    },
    {
      label: "Phí bồi hoàn / Hư hỏng",
      value: `${Number(record.damage_fee ?? 0).toLocaleString("vi-VN")} đ`,
    },
    {
      label: "Tổng tiền",
      value: `${totalDue.toLocaleString("vi-VN")} đ`,
      strong: true,
      color: "primary.main",
    },
    { label: "Phương thức", value: paymentMethodLabel },
  ];

  return (
    <LibIuhDialog
      open={!!record}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      sx={dialogAppearanceSx}
    >
      <LibIuhDialogTitle component="div" sx={dialogTitleTextAlignPbSx}>
        <LibIuhTypography component="div" variant="caption" sx={typographyCaptionTextTransformFontWeightSx}>
          Trường Đại học Công nghiệp TP.HCM
        </LibIuhTypography>
        <LibIuhTypography component="div" variant="subtitle1" sx={typographySubtitle1FontWeightColorSx}>
          THƯ VIỆN THÔNG MINH IUH
        </LibIuhTypography>
        <LibIuhTypography component="div" variant="body2" sx={typographyBody2FontWeightMtSx}>
          BIÊN LAI TRẢ SÁCH & THU PHÍ
        </LibIuhTypography>
        <LibIuhBox sx={boxMtDisplaySx}>
          <LibIuhChip
            size="small"
            icon={<CheckCircleIcon />}
            label={isPaid ? "ĐÃ THANH TOÁN" : "CHƯA THANH TOÁN (SỔ NỢ)"}
            color={isPaid ? "success" : "warning"}
            variant="filled"
            sx={chipFilledFontWeightFontSizeSx}
          />
        </LibIuhBox>
      </LibIuhDialogTitle>

      <LibIuhDialogContent sx={dialogContentPtPbSx}>
        <LibIuhDivider sx={dividerMyBorderStyleSx} />
        <LibIuhStack spacing={1.25}>
          {rows.map((r) => (
            <LibIuhStack key={r.label} direction="row" sx={stackJustifyContentAlignItemsSx}>
              <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionMinWidthSx}>
                {r.label}:
              </LibIuhTypography>
              <LibIuhTypography
                variant="body2"
                align="right"
                sx={{
                  fontWeight: r.strong ? 800 : 500,
                  color: r.color ?? "text.primary",
                  fontSize: r.strong ? "1rem" : "0.85rem",
                  wordBreak: "break-word",
                  maxWidth: "65%",
                }}
              >
                {r.value}
              </LibIuhTypography>
            </LibIuhStack>
          ))}
        </LibIuhStack>

        <LibIuhDivider sx={dividerMyBorderStyleSx} />

        {hasRealRef ? (
        <LibIuhStack sx={stackAlignItemsMySx} spacing={0.5}>
          <QRCodeSVG value={refCode} size={96} />
          <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontFamilyFontSizeSx}>
            {refCode}
          </LibIuhTypography>
        </LibIuhStack>
        ) : totalDue > 0 && !isPaid ? (
        <LibIuhTypography variant="body2" color="text.secondary" align="center" sx={typographyBody2MySx}>
          Chưa thanh toán — vui lòng thanh toán sau tại quầy hoặc qua SePay ở sổ nợ.
        </LibIuhTypography>
        ) : null}

        <LibIuhTypography variant="caption" color="text.secondary" align="center" sx={typographyCaptionDisplayFontStyleSx}>
          Cảm ơn bạn đã sử dụng dịch vụ Thư viện IUH!
        </LibIuhTypography>
      </LibIuhDialogContent>

      <LibIuhDialogActions className="no-print" sx={dialogActionsJustifyContentPxSx}>
        <LibIuhButton onClick={onClose} variant="outlined">
          Đóng
        </LibIuhButton>
        <LibIuhTooltip title={!canPrintBorrow ? getPermissionDeniedReason("borrows", "print") : ""}>
          <span>
            <LibIuhButton
              onClick={() => {
                if (!canPrintBorrow) return;
                window.print();
              }}
              variant="contained"
              startIcon={<PrintIcon />}
              disabled={!canPrintBorrow}
            >
              In biên lai
            </LibIuhButton>
          </span>
        </LibIuhTooltip>
      </LibIuhDialogActions>
    </LibIuhDialog>
  );
}

