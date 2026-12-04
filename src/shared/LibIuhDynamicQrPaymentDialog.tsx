"use client";



import { LIB_IUH_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhBox, LibIuhButton, LibIuhCircularProgress, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogTitle, LibIuhDivider, LibIuhIconButton, LibIuhPaper, LibIuhStack, LibIuhTooltip, LibIuhTypography, LibIuhCenteredStack, LibIuhSemiboldText, LibIuhSpacedStack, LibIuhBoldText, LibIuhBlockText } from "@/shared/primitives";
import React, { useEffect, useState, useRef, useCallback } from "react";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import QrCode2Icon from "@mui/icons-material/QrCode2";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import api from "@/lib/api-client";
import type { PaymentOrderResponse } from "@/lib/types/borrow";
import { QRCodeSVG } from "qrcode.react";
import { styled } from "@mui/material/styles";

const paperOutlinedLayoutSx = {
  p: 2,
  borderRadius: 1,
  bgcolor: LIB_IUH_COLORS.white,
  display: "inline-flex",
  flexDirection: "column",
  alignItems: "center",
  boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
} as const;
const LibIuhPaperOutlinedLayout = styled(LibIuhPaper)(({ theme }) => theme.unstable_sx(paperOutlinedLayoutSx)) as typeof LibIuhPaper;

const dialogTitleFontWeightTextAlignSx = { fontWeight: 700, textAlign: "center", pb: 1 } as const;
const stackAlignItemsJustifyContentSx = { alignItems: "center", justifyContent: "center" } as const;
const dialogContentTextAlignSx = { textAlign: "center" } as const;
const boxPySx = { py: 4 } as const;
const checkCircleIconFontSizeColorSx = { fontSize: 72, color: "success.main", mb: 2 } as const;
const typographyH6FontWeightColorSx = { fontWeight: 700, color: "success.main" } as const;
const typographyBody2MtSx = { mt: 1 } as const;
const boxPySx2 = { py: 3 } as const;
const alertMbBorderRadiusSx = { mb: 2, borderRadius: 2 } as const;
const boxWidthHeightSx = { width: 220, height: 220, objectFit: "contain", borderRadius: 1 } as const;
const typographyCaptionMtFontWeightSx = { mt: 1, fontWeight: 600 } as const;
const typographyH4FontWeightColorSx = { fontWeight: 900, color: "primary.main", my: 0.25 } as const;
const typographyCaptionFontWeightColorSx = { fontWeight: 700, color: "text.secondary", textTransform: "uppercase", letterSpacing: 0.5 } as const;
const dividerMySx = { my: 1 } as const;
const typographyBody2FontFamilyFontWeightSx = { fontFamily: "monospace", fontWeight: 700 } as const;
const typographyBody2FontFamilyFontWeightSx2 = { fontFamily: "monospace", fontWeight: 700, color: "primary.main" } as const;
const stackAlignItemsColorSx = { alignItems: "center", color: "text.secondary" } as const;
const typographyCaptionFontStyleSx = { fontStyle: "italic" } as const;
const dialogActionsJustifyContentPxSx = { justifyContent: "space-between", px: 3, pb: 2.5 } as const;
const buttonTextTextTransformFontSizeSx = { textTransform: "none", fontSize: "0.8rem", color: "text.secondary" } as const;
const buttonOutlinedMinWidthBorderRadiusSx = { minWidth: 100, borderRadius: 2 } as const;

export interface DynamicQrPaymentDialogProps {
  open: boolean;
  order: PaymentOrderResponse | null;
  patronName?: string;
  studentCode?: string;
  onClose: () => void;
  onSuccess: (orderCode: string) => void;
  onRegenerate?: () => void;
}

export default function LibIuhDynamicQrPaymentDialog({
  open,
  order,
  patronName,
  studentCode,
  onClose,
  onSuccess,
  onRegenerate,
}: DynamicQrPaymentDialogProps) {
  const [timeLeft, setTimeLeft] = useState<number>(15 * 60); // 15 mins in seconds
  const [status, setStatus] = useState<"pending" | "completed" | "expired">("pending");
  const [checking, setChecking] = useState(false);
  const [simulating, setSimulating] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const pollingRef = useRef<NodeJS.Timeout | null>(null);

  const onSuccessRef = useRef(onSuccess);
  onSuccessRef.current = onSuccess;

  const handleCopy = (text: string, field: string) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    }
  };

  // Calculate initial time left from order.expiresAt
  useEffect(() => {
    if (order?.expiresAt) {
      const expTime = new Date(order.expiresAt).getTime();
      const diff = Math.max(0, Math.floor((expTime - Date.now()) / 1000));
      setTimeLeft(diff);
      setStatus(diff > 0 ? "pending" : "expired");
    } else {
      setTimeLeft(15 * 60);
      setStatus("pending");
    }
  }, [order]);

  // Countdown timer
  useEffect(() => {
    if (!open || status !== "pending") return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setStatus("expired");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [open, status]);

  // Polling payment status every 2.5s
  const checkStatus = useCallback(async () => {
    if (!order?.orderCode || status !== "pending") return;
    try {
      setChecking(true);
      const res = await api.getPaymentOrderStatus(order.orderCode);
      if (res.status === "completed") {
        setStatus("completed");
        if (pollingRef.current) clearInterval(pollingRef.current);
        setTimeout(() => {
          onSuccessRef.current(order.orderCode);
        }, 1500);
      } else if (res.status === "expired") {
        setStatus("expired");
        if (pollingRef.current) clearInterval(pollingRef.current);
      }
    } catch {
      // Best-effort check
    } finally {
      setChecking(false);
    }
  }, [order?.orderCode, status]);

  useEffect(() => {
    if (!open || !order?.orderCode || status !== "pending") {
      if (pollingRef.current) clearInterval(pollingRef.current);
      return;
    }

    pollingRef.current = setInterval(() => {
      void checkStatus();
    }, 2500);

    return () => {
      if (pollingRef.current) clearInterval(pollingRef.current);
    };
  }, [open, order?.orderCode, status, checkStatus]);

  const handleSimulatePayment = async () => {
    if (!order?.orderCode || simulating) return;
    try {
      setSimulating(true);
      await api.simulatePaymentOrder(order.orderCode);
      setStatus("completed");
      if (pollingRef.current) clearInterval(pollingRef.current);
      setTimeout(() => {
        onSuccessRef.current(order.orderCode);
      }, 1500);
    } catch (err: any) {
      console.error("Simulation failed:", err);
    } finally {
      setSimulating(false);
    }
  };

  if (!open || !order) return null;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeFormatted = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  const bankAccount = order.accountNumber || "0395324779";
  const bankName = order.bankName || "MB Bank (Ngân hàng Quân đội)";
  const accountHolder = order.accountName || "THU VIEN DAI HOC CONG NGHIEP TPHCM";
  const transferMsg = order.transferContent || order.orderCode;

  return (
    <LibIuhDialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <LibIuhDialogTitle sx={dialogTitleFontWeightTextAlignSx}>
        <LibIuhStack direction="row" sx={stackAlignItemsJustifyContentSx} spacing={1}>
          <QrCode2Icon color="primary" />
          <span>Thanh toán Chuyển khoản (SePay / VietQR)</span>
        </LibIuhStack>
      </LibIuhDialogTitle>

      <LibIuhDialogContent sx={dialogContentTextAlignSx}>
        {status === "completed" ? (
          <LibIuhBox sx={boxPySx}>
            <CheckCircleIcon sx={checkCircleIconFontSizeColorSx} />
            <LibIuhTypography variant="h6" sx={typographyH6FontWeightColorSx}>
              Thanh toán thành công!
            </LibIuhTypography>
            <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2MtSx}>
              Hệ thống đã tự động gạch nợ và kích hoạt lại thẻ độc giả.
            </LibIuhTypography>
          </LibIuhBox>
        ) : status === "expired" ? (
          <LibIuhBox sx={boxPySx2}>
            <LibIuhAlert severity="warning" sx={alertMbBorderRadiusSx}>
              Đơn thanh toán đã hết hạn. Vui lòng đóng và tạo lại mã QR mới.
            </LibIuhAlert>
            {onRegenerate ? (
              <LibIuhButton onClick={onRegenerate} variant="contained">
                Tạo mã mới
              </LibIuhButton>
            ) : null}
          </LibIuhBox>
        ) : (
          <LibIuhCenteredStack spacing={2.5}>
            {/* QR Image Card */}
            <LibIuhPaperOutlinedLayout
              elevation={0}
              variant="outlined"
            >
              {order.qrUrl ? (
                <LibIuhBox
                  component="img"
                  src={order.qrUrl}
                  alt={`VietQR ${order.orderCode}`}
                  sx={boxWidthHeightSx}
                />
              ) : (
                <QRCodeSVG value={order.qrData || order.orderCode} size={200} />
              )}
              <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionMtFontWeightSx}>
                Chuẩn Napas 247 · SePay / VietQR
              </LibIuhTypography>
            </LibIuhPaperOutlinedLayout>

            {/* Amount and Patron info */}
            <LibIuhBox>
              <LibIuhBlockText variant="caption" color="text.secondary">
                Số tiền thanh toán
              </LibIuhBlockText>
              <LibIuhTypography variant="h4" sx={typographyH4FontWeightColorSx}>
                {Number(order.amount).toLocaleString("vi-VN")} đ
              </LibIuhTypography>
              {patronName ? (
                <LibIuhSemiboldText variant="body2">
                  {patronName} {studentCode ? `(${studentCode})` : ""}
                </LibIuhSemiboldText>
              ) : null}
            </LibIuhBox>

            {/* Bank details card with copy buttons */}
            <LibIuhPaper
              variant="outlined"
              sx={{
                width: "100%",
                maxWidth: 420,
                p: 2,
                borderRadius: 2,
                bgcolor: (t) => (t.palette.mode === "dark" ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)"),
                textAlign: "left",
              }}
            >
              <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx}>
                Thông tin chuyển khoản thủ công
              </LibIuhTypography>

              <LibIuhDivider sx={dividerMySx} />

              <LibIuhStack spacing={1}>
                <LibIuhSpacedStack direction="row">
                  <LibIuhTypography variant="caption" color="text.secondary">Ngân hàng:</LibIuhTypography>
                  <LibIuhBoldText variant="body2">{bankName}</LibIuhBoldText>
                </LibIuhSpacedStack>

                <LibIuhSpacedStack direction="row">
                  <LibIuhTypography variant="caption" color="text.secondary">Số tài khoản:</LibIuhTypography>
                  <LibIuhCenteredStack direction="row" spacing={0.5}>
                    <LibIuhTypography variant="body2" sx={typographyBody2FontFamilyFontWeightSx}>
                      {bankAccount}
                    </LibIuhTypography>
                    <LibIuhTooltip title={copiedField === "acc" ? "Đã chép!" : "Sao chép"}>
                      <LibIuhIconButton size="small" onClick={() => handleCopy(bankAccount, "acc")}>
                        {copiedField === "acc" ? <CheckIcon fontSize="inherit" color="success" /> : <ContentCopyIcon fontSize="inherit" />}
                      </LibIuhIconButton>
                    </LibIuhTooltip>
                  </LibIuhCenteredStack>
                </LibIuhSpacedStack>

                <LibIuhSpacedStack direction="row">
                  <LibIuhTypography variant="caption" color="text.secondary">Chủ tài khoản:</LibIuhTypography>
                  <LibIuhBoldText variant="body2">{accountHolder}</LibIuhBoldText>
                </LibIuhSpacedStack>

                <LibIuhSpacedStack direction="row">
                  <LibIuhTypography variant="caption" color="text.secondary">Nội dung CK:</LibIuhTypography>
                  <LibIuhCenteredStack direction="row" spacing={0.5}>
                    <LibIuhTypography variant="body2" sx={typographyBody2FontFamilyFontWeightSx2}>
                      {transferMsg}
                    </LibIuhTypography>
                    <LibIuhTooltip title={copiedField === "msg" ? "Đã chép!" : "Sao chép"}>
                      <LibIuhIconButton size="small" onClick={() => handleCopy(transferMsg, "msg")}>
                        {copiedField === "msg" ? <CheckIcon fontSize="inherit" color="success" /> : <ContentCopyIcon fontSize="inherit" />}
                      </LibIuhIconButton>
                    </LibIuhTooltip>
                  </LibIuhCenteredStack>
                </LibIuhSpacedStack>
              </LibIuhStack>
            </LibIuhPaper>

            {/* Countdown timer */}
            <LibIuhStack direction="row" spacing={1} sx={{ alignItems: "center", color: timeLeft < 120 ? "error.main" : "text.secondary" }}>
              <AccessTimeIcon fontSize="small" />
              <LibIuhBoldText variant="caption">
                Hết hạn sau: {timeFormatted}
              </LibIuhBoldText>
            </LibIuhStack>

            {/* Polling Indicator */}
            <LibIuhStack direction="row" spacing={1} sx={stackAlignItemsColorSx}>
              <LibIuhCircularProgress size={14} thickness={5} />
              <LibIuhTypography variant="caption" sx={typographyCaptionFontStyleSx}>
                {checking ? "Đang kiểm tra kết quả..." : "Đang chờ độc giả chuyển khoản..."}
              </LibIuhTypography>
            </LibIuhStack>
          </LibIuhCenteredStack>
        )}
      </LibIuhDialogContent>

      <LibIuhDialogActions sx={dialogActionsJustifyContentPxSx}>
        {status === "pending" ? (
          <LibIuhButton
            size="small"
            color="secondary"
            variant="text"
            startIcon={<PlayArrowIcon fontSize="small" />}
            onClick={handleSimulatePayment}
            disabled={simulating}
            sx={buttonTextTextTransformFontSizeSx}
          >
            {simulating ? "Đang giả lập..." : "Demo: Giả lập đã chuyển khoản"}
          </LibIuhButton>
        ) : <LibIuhBox />}

        <LibIuhButton onClick={onClose} variant="outlined" sx={buttonOutlinedMinWidthBorderRadiusSx}>
          {status === "completed" ? "Đóng" : "Hủy bỏ"}
        </LibIuhButton>
      </LibIuhDialogActions>
    </LibIuhDialog>
  );
}
