"use client";
import LibIuhMoreActions from "@/shared/LibIuhMoreActions";


import { LibIuhAlert, LibIuhBox, LibIuhButton, LibIuhCircularProgress, LibIuhIconButton, LibIuhPaper, LibIuhStack, LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableContainer, LibIuhTableHead, LibIuhTableRow, LibIuhTooltip, LibIuhTypography, LibIuhCenteredStack, LibIuhSemiboldText, LibIuhMonospaceText, LibIuhBoldChip, LibIuhBoldTableCell } from "@/shared/primitives";
import React, { useCallback, useEffect, useRef, useState } from "react";

import ReceiptLongIcon from "@mui/icons-material/ReceiptLongOutlined";
import RefreshIcon from "@mui/icons-material/RefreshOutlined";
import QrCode2Icon from "@mui/icons-material/QrCode2";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningAmberIcon from "@mui/icons-material/WarningAmberOutlined";
import api, { getErrorMessage } from "@/lib/api-client";
import type { PatronFineItem, PaymentOrderResponse } from "@/lib/types";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhDynamicQrPaymentDialog from "@/shared/LibIuhDynamicQrPaymentDialog";

const stackAlignItemsPySx = { alignItems: "center", py: 4 } as const;
const checkCircleIconFontSizeColorSx = { fontSize: 44, color: "success.main", mb: 1 } as const;
const typographySubtitle1FontWeightColorSx = { fontWeight: 700, color: "success.main" } as const;
const typographyBody2MtSx = { mt: 0.5 } as const;
const alertBorderRadiusSx = { borderRadius: 2 } as const;
const boxColorFontWeightSx = { color: "error.main", fontWeight: 700 } as const;
const tableHeadBgcolorSx = { bgcolor: "action.hover" } as const;
const typographyBody2FontWeightColorSx = { fontWeight: 700, color: "primary.main" } as const;
const stackJustifyContentAlignItemsSx = { justifyContent: "space-between", alignItems: "center", pt: 1 } as const;
const buttonContainedBorderRadiusFontWeightSx = { borderRadius: 2, fontWeight: 700, textTransform: "none", px: 3 } as const;

export interface PatronDebtSectionProps {
  patronName?: string;
  studentCode?: string;
  onNotice?: (type: "success" | "warning" | "error" | "info", msg: string) => void;
}

export default function PatronDebtSection({
  patronName,
  studentCode,
  onNotice,
}: PatronDebtSectionProps) {
  const [fines, setFines] = useState<PatronFineItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [qrOrder, setQrOrder] = useState<PaymentOrderResponse | null>(null);

  // Ref giữ onNotice mới nhất → loadFines ổn định identity, effect tải phí nợ
  // không chạy lại mỗi lần parent render với arrow inline.
  const onNoticeRef = useRef(onNotice);
  onNoticeRef.current = onNotice;

  const loadFines = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.getMyUnpaidFines();
      setFines(data);
    } catch (err: any) {
      // Best-effort load
      onNoticeRef.current?.("error", getErrorMessage(err) || "Không thể tải danh sách phí nợ");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadFines();
  }, [loadFines]);

  const totalDebt = fines.reduce((sum, item) => sum + (Number(item.total) || 0), 0);

  const handlePay = async (recordIds: string[]) => {
    if (recordIds.length === 0) return;
    setPaying(true);
    try {
      const order = await api.createPaymentOrder({
        record_ids: recordIds,
        payment_method: "sepay",
      });
      setQrOrder(order);
    } catch (err: any) {
      onNoticeRef.current?.("error", getErrorMessage(err) || "Không thể tạo mã SePay thanh toán");
    } finally {
      setPaying(false);
    }
  };

  const handlePaymentSuccess = async (orderCode: string) => {
    setQrOrder(null);
    onNoticeRef.current?.("success", `Thanh toán SePay thành công! (Mã GD: ${orderCode}). Thẻ thư viện đã được mở khóa.`);
    await loadFines();
  };

  return (
    <LibIuhDashboardCard
      title="Khoản Phí Phạt & Nợ Thư Viện"
      actions={
        <LibIuhCenteredStack direction="row" spacing={1}>
          <LibIuhBoldChip
            size="small"
            label={fines.length > 0 ? `Đang nợ: ${totalDebt.toLocaleString("vi-VN")} đ` : "Không có nợ"}
            color={fines.length > 0 ? "error" : "success"}
            variant="filled"
          />
          <LibIuhTooltip title="Làm mới">
            <span>
              <LibIuhIconButton size="small" onClick={loadFines} disabled={loading}>
                <RefreshIcon fontSize="small" />
              </LibIuhIconButton>
            </span>
          </LibIuhTooltip>
        </LibIuhCenteredStack>
      }
    >
      {loading ? (
        <LibIuhStack sx={stackAlignItemsPySx} spacing={1.5}>
          <LibIuhCircularProgress size={32} />
          <LibIuhTypography variant="body2" color="text.secondary">
            Đang kiểm tra dữ liệu công nợ thư viện...
          </LibIuhTypography>
        </LibIuhStack>
      ) : fines.length === 0 ? (
        <LibIuhPaper
          elevation={0}
          variant="outlined"
          sx={{
            p: 3,
            textAlign: "center",
            borderRadius: 1,
            bgcolor: (t) => (t.palette.mode === "dark" ? "rgba(46, 125, 50, 0.08)" : "rgba(46, 125, 50, 0.04)"),
            borderColor: "success.light",
          }}
        >
          <CheckCircleIcon sx={checkCircleIconFontSizeColorSx} />
          <LibIuhTypography variant="subtitle1" sx={typographySubtitle1FontWeightColorSx}>
            Tài khoản của bạn không có khoản nợ nào!
          </LibIuhTypography>
          <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2MtSx}>
            Bạn không có khoản phạt trễ hạn hay phí bồi hoàn nào chưa thanh toán. Thẻ thư viện đang ở trạng thái tốt.
          </LibIuhTypography>
        </LibIuhPaper>
      ) : (
        <LibIuhStack spacing={2}>
          <LibIuhAlert severity="warning" icon={<WarningAmberIcon />} sx={alertBorderRadiusSx}>
            <LibIuhSemiboldText variant="body2">
              Bạn đang có {fines.length} khoản phí chưa thanh toán với tổng số tiền{" "}
              <LibIuhBox component="span" sx={boxColorFontWeightSx}>
                {totalDebt.toLocaleString("vi-VN")} đ
              </LibIuhBox>
              . Vui lòng thanh toán trực tuyến qua SePay để thẻ thư viện không bị gián đoạn.
            </LibIuhSemiboldText>
          </LibIuhAlert>

          <LibIuhTableContainer component={LibIuhPaper} variant="outlined" sx={alertBorderRadiusSx}>
            <LibIuhTable size="small">
              <LibIuhTableHead sx={tableHeadBgcolorSx}>
                <LibIuhTableRow>
                  <LibIuhBoldTableCell>Tài liệu / Sách</LibIuhBoldTableCell>
                  <LibIuhBoldTableCell>Ngày trả</LibIuhBoldTableCell>
                  <LibIuhBoldTableCell align="right">Phạt trễ hạn</LibIuhBoldTableCell>
                  <LibIuhBoldTableCell align="right">Phí bồi hoàn</LibIuhBoldTableCell>
                  <LibIuhBoldTableCell align="right">Tổng tiền</LibIuhBoldTableCell>
                  <LibIuhBoldTableCell align="center">Thao tác</LibIuhBoldTableCell>
                </LibIuhTableRow>
              </LibIuhTableHead>
              <LibIuhTableBody>
                {fines.map((item) => (
                  <LibIuhTableRow key={item.record_id} hover>
                    <LibIuhTableCell>
                      <LibIuhSemiboldText variant="body2">
                        {item.book?.title || "Sách thư viện"}
                      </LibIuhSemiboldText>
                      {item.barcode ? (
                        <LibIuhMonospaceText variant="caption" color="text.secondary">
                          Mã vạch: {item.barcode}
                        </LibIuhMonospaceText>
                      ) : null}
                    </LibIuhTableCell>
                    <LibIuhTableCell>
                      <LibIuhTypography variant="caption">
                        {item.return_at ? new Date(item.return_at).toLocaleDateString("vi-VN") : "—"}
                      </LibIuhTypography>
                    </LibIuhTableCell>
                    <LibIuhTableCell align="right">
                      <LibIuhTypography variant="body2" color={item.overdue_fine > 0 ? "error.main" : "text.secondary"}>
                        {Number(item.overdue_fine || 0).toLocaleString("vi-VN")} đ
                      </LibIuhTypography>
                    </LibIuhTableCell>
                    <LibIuhTableCell align="right">
                      <LibIuhTypography variant="body2" color={item.damage_fee > 0 ? "warning.main" : "text.secondary"}>
                        {Number(item.damage_fee || 0).toLocaleString("vi-VN")} đ
                      </LibIuhTypography>
                    </LibIuhTableCell>
                    <LibIuhTableCell align="right">
                      <LibIuhTypography variant="body2" sx={typographyBody2FontWeightColorSx}>
                        {Number(item.total || 0).toLocaleString("vi-VN")} đ
                      </LibIuhTypography>
                    </LibIuhTableCell>
                    <LibIuhTableCell align="center">
                      <LibIuhMoreActions actions={[{ key: "pay", label: "Thanh toán qua SePay", icon: <QrCode2Icon />, disabled: paying, onClick: () => handlePay([item.record_id]) }]} />
                    </LibIuhTableCell>
                  </LibIuhTableRow>
                ))}
              </LibIuhTableBody>
            </LibIuhTable>
          </LibIuhTableContainer>

          <LibIuhStack direction={{ xs: "column", sm: "row" }} sx={stackJustifyContentAlignItemsSx} spacing={1.5}>
            <LibIuhCenteredStack direction="row" spacing={1}>
              <ReceiptLongIcon color="action" />
              <LibIuhTypography variant="body2" color="text.secondary">
                Hệ thống tự động gạch nợ sau khi chuyển khoản thành công chuẩn Napas 247.
              </LibIuhTypography>
            </LibIuhCenteredStack>

            {fines.length > 1 && (
              <LibIuhButton
                variant="contained"
                color="primary"
                startIcon={<QrCode2Icon />}
                disabled={paying}
                onClick={() => handlePay(fines.map((f) => f.record_id))}
                sx={buttonContainedBorderRadiusFontWeightSx}
              >
                Thanh toán tất cả ({totalDebt.toLocaleString("vi-VN")} đ)
              </LibIuhButton>
            )}
          </LibIuhStack>
        </LibIuhStack>
      )}

      <LibIuhDynamicQrPaymentDialog
        open={!!qrOrder}
        order={qrOrder}
        patronName={patronName}
        studentCode={studentCode}
        onClose={() => setQrOrder(null)}
        onSuccess={handlePaymentSuccess}
      />
    </LibIuhDashboardCard>
  );
}
