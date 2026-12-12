"use client";


import type { PaymentChoice, ReturnConfirmDialogProps, FineConfigDto } from "@/interface/Ireturn";
import type { BorrowRecord, StaffPatronActiveBorrowsResponse } from "@/interface/Iborrow";
import { LibIuhAlert, LibIuhBox, LibIuhButton, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogContentText, LibIuhDialogTitle, LibIuhFormControl, LibIuhInputLabel, LibIuhMenuItem, LibIuhSelect, LibIuhTextField, LibIuhTooltip, LibIuhTypography, LibIuhBoldText, LibIuhInlineRow } from "@/shared/primitives";
import React from "react";

import { usePermission, getPermissionDeniedReason } from "@/lib/permission-context";
import { CONDITION_CODES, CONDITION_LABELS, CopyCondition } from "@/lib/constants/copy";
import { estimateOverdueFine, estimateDamageFee } from "@/lib/fee-estimate";

const dialogTitleFontWeightSx = { fontWeight: 700 } as const;
const dialogContentTextMbSx = { mb: 2 } as const;
const alertMbBorderRadiusSx = { mb: 2, borderRadius: 2 } as const;
const typographyBody2FontSizeMtSx = { fontSize: "0.82rem", mt: 0.5 } as const;
const boxDisplayFlexDirectionSx = { display: "flex", flexDirection: "column", gap: 2, mt: 1 } as const;

export default function ReturnConfirmDialog({
  record,
  detail,
  condition,
  note = "",
  fineConfig,
  onConditionChange,
  onNoteChange,
  onClose,
  onConfirm,
  loading,
}: ReturnConfirmDialogProps) {
  const { can } = usePermission();
  const canUpdateBorrow = can("borrows", "update");
  const patronName = detail?.patron.full_name || detail?.patron.student_code || "độc giả";
  const isPatronOutside = detail?.inside === false;
  const [isPaidImmediately, setIsPaidImmediately] = React.useState(true);
  const [paymentMethod, setPaymentMethod] = React.useState<"cash" | "qr_code">("cash");
  const [isProxyReturn, setIsProxyReturn] = React.useState(false);
  const [proxyReturnerInfo, setProxyReturnerInfo] = React.useState("");

  React.useEffect(() => {
    if (!record) {
      setIsProxyReturn(false);
      setProxyReturnerInfo("");
    }
  }, [record]);

  const selectedCondition = condition || record?.copy?.condition || "good";

  const overdueDays = record && record.due_at && new Date(record.due_at).getTime() < Date.now()
    ? Math.max(1, Math.ceil((Date.now() - new Date(record.due_at).getTime()) / (1000 * 60 * 60 * 24)))
    : 0;
  const overdueFine = overdueDays > 0 ? estimateOverdueFine(overdueDays, fineConfig) : 0;
  const damageFee = estimateDamageFee(selectedCondition, (record as any)?.book?.price ?? null, fineConfig);
  const isNormalCondition = selectedCondition === "good" || selectedCondition === "new";
  const estimatedTotal = overdueFine + damageFee;
  const hasFee = estimatedTotal > 0;

  return (
    <LibIuhDialog open={!!record} onClose={loading ? undefined : onClose} maxWidth="sm" fullWidth>
      <LibIuhDialogTitle sx={dialogTitleFontWeightSx}>Xác nhận trả sách</LibIuhDialogTitle>
      <LibIuhDialogContent>
        <LibIuhDialogContentText sx={dialogContentTextMbSx}>
          Xác nhận nhận lại sách &quot;<strong>{record?.book?.title || record?.book_id}</strong>&quot; từ độc giả {patronName}?
        </LibIuhDialogContentText>

        {isPatronOutside ? (
          <LibIuhAlert severity="warning" sx={alertMbBorderRadiusSx}>
            <LibIuhBoldText variant="subtitle2">
              Độc giả chưa quét cổng vào thư viện
            </LibIuhBoldText>
            <LibIuhTypography variant="body2" sx={typographyBody2FontSizeMtSx}>
              Bạn vẫn có thể xác nhận trả sách (trường hợp trả hộ hoặc độc giả quên quét cổng). Hệ thống sẽ gửi thông báo tương ứng cho độc giả.
            </LibIuhTypography>
          </LibIuhAlert>
        ) : null}

        {record && overdueDays > 0 ? (
          <LibIuhAlert severity="warning" sx={alertMbBorderRadiusSx}>
            <LibIuhBoldText variant="subtitle2">
              Sách đã quá hạn {overdueDays} ngày
            </LibIuhBoldText>
            <LibIuhTypography variant="body2" sx={typographyBody2FontSizeMtSx}>
              Tiền phạt trễ hạn ước tính: <strong>{overdueFine.toLocaleString("vi-VN")} đ</strong>
              {damageFee > 0 ? <> · Phí hư hỏng ước tính: <strong>{damageFee.toLocaleString("vi-VN")} đ</strong></> : null}.
              Thủ thư vui lòng kiểm tra và thu phí (nếu có) trước khi hoàn tất.
            </LibIuhTypography>
          </LibIuhAlert>
        ) : null}

        {damageFee > 0 ? (
          <LibIuhAlert severity="info" sx={alertMbBorderRadiusSx}>
            Phí hư hỏng ước tính: <strong>{damageFee.toLocaleString("vi-VN")} đ</strong> (theo tình trạng sách đã chọn). Thủ thư vui lòng kiểm tra trước khi hoàn tất.
          </LibIuhAlert>
        ) : null}

        <LibIuhBox sx={boxDisplayFlexDirectionSx}>
          <LibIuhFormControl fullWidth size="small">
            <LibIuhInputLabel id="return-condition-label">Tình trạng sách khi trả</LibIuhInputLabel>
            <LibIuhSelect
              labelId="return-condition-label"
              id="return-condition-select"
              label="Tình trạng sách khi trả"
              value={selectedCondition}
              onChange={(e) => onConditionChange(e.target.value)}
            >
              {CONDITION_CODES.map((code: CopyCondition) => (
                <LibIuhMenuItem key={code} value={code}>
                  {CONDITION_LABELS[code]}
                </LibIuhMenuItem>
              ))}
            </LibIuhSelect>
          </LibIuhFormControl>

          {hasFee ? (
          <LibIuhInlineRow>
            <input
              type="checkbox"
              id="pay-immediately"
              checked={isPaidImmediately}
              onChange={(e) => setIsPaidImmediately(e.target.checked)}
            />
            <LibIuhTypography component="label" htmlFor="pay-immediately" variant="body2">
              Đã thu phí ngay
            </LibIuhTypography>
          </LibIuhInlineRow>
          ) : (
          <LibIuhTypography variant="body2" color="text.secondary">
            Không phát sinh phí — chỉ cần xác nhận trả sách.
          </LibIuhTypography>
          )}

          {isPaidImmediately && hasFee && (
            <LibIuhFormControl fullWidth size="small">
              <LibIuhInputLabel id="payment-method-label">Phương thức thanh toán</LibIuhInputLabel>
              <LibIuhSelect
                labelId="payment-method-label"
                id="payment-method-select"
                label="Phương thức thanh toán"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as "cash" | "qr_code")}
              >
                <LibIuhMenuItem value="cash">Tiền mặt</LibIuhMenuItem>
                <LibIuhMenuItem value="qr_code">Quét mã QR</LibIuhMenuItem>
              </LibIuhSelect>
            </LibIuhFormControl>
          )}

          {isPatronOutside ? (
            <LibIuhBox sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              <LibIuhInlineRow>
                <input
                  type="checkbox"
                  id="proxy-return"
                  checked={isProxyReturn}
                  onChange={(e) => setIsProxyReturn(e.target.checked)}
                />
                <LibIuhTypography component="label" htmlFor="proxy-return" variant="body2">
                  Trả hộ (người khác mang trả thay)
                </LibIuhTypography>
              </LibIuhInlineRow>
              {isProxyReturn ? (
                <LibIuhTextField
                  label="Tên / MSSV người trả hộ (tuỳ chọn)"
                  value={proxyReturnerInfo}
                  onChange={(e) => setProxyReturnerInfo(e.target.value)}
                  fullWidth
                  size="small"
                  placeholder="Ví dụ: Nguyễn Văn A - 22680012"
                />
              ) : null}
            </LibIuhBox>
          ) : null}

          {hasFee || isPatronOutside || isProxyReturn ? (
          <LibIuhTextField
            label="Ghi chú thêm (tuỳ chọn)"
            value={note}
            onChange={(e) => onNoteChange?.(e.target.value)}
            fullWidth
            size="small"
            multiline
            rows={2}
            placeholder={isProxyReturn ? "Ghi chú thêm về người trả hộ..." : isPatronOutside ? "Ví dụ: Độc giả quên quét cổng..." : "Ghi chú thêm nếu sách có hư hỏng..."}
          />
          ) : null}
        </LibIuhBox>
      </LibIuhDialogContent>
      <LibIuhDialogActions>
        <LibIuhButton onClick={onClose} disabled={loading}>Hủy</LibIuhButton>
        <LibIuhTooltip title={!canUpdateBorrow ? getPermissionDeniedReason("borrows", "update") : ""}>
          <span>
            <LibIuhButton
              variant="contained"
              color="success"
              onClick={() => {
                if (!canUpdateBorrow) return;
                onConfirm(
                  isPatronOutside
                    ? {
                        isPaidImmediately,
                        paymentMethod,
                        isProxyReturn,
                        proxyReturnerInfo: isProxyReturn ? proxyReturnerInfo.trim() : undefined,
                        patronOutside: true,
                      }
                    : { isPaidImmediately, paymentMethod }
                );
              }}
              disabled={loading || !canUpdateBorrow}
            >
              {loading ? "Đang trả..." : hasFee ? "Xác nhận trả" : "Hoàn tất"}
            </LibIuhButton>
          </span>
        </LibIuhTooltip>
      </LibIuhDialogActions>
    </LibIuhDialog>
  );
}
