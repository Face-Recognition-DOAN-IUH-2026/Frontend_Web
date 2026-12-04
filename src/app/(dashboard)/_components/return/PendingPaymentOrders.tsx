"use client";



import { LIB_IUH_COLORS } from "@/constants/colors";
import { LibIuhBox, LibIuhButton, LibIuhPaper, LibIuhStack, LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableContainer, LibIuhTableHead, LibIuhTableRow, LibIuhTooltip, LibIuhTypography, LibIuhCenteredStack, LibIuhBoldText, LibIuhSemiboldText, LibIuhBoldChip, LibIuhBoldTableCell } from "@/shared/primitives";
import { useState } from "react";

import PendingActionsIcon from "@mui/icons-material/PendingActions";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import LibIuhConfirmDialog from "@/shared/LibIuhConfirmDialog";
import { getPermissionDeniedReason } from "@/lib/permission-context";
import type { PendingPaymentOrder } from "@/lib/types/borrow";

const stackAlignItemsJustifyContentSx = { alignItems: "center", justifyContent: "space-between", mb: 2 } as const;
const typographyBody2MbSx = { mb: 2 } as const;
const boxFontFamilyFontWeightSx = { fontFamily: "monospace", fontWeight: 700 } as const;
const boxPyTextAlignSx = { py: 3, textAlign: "center" } as const;
const typographyBody2FontFamilyFontWeightSx = { fontFamily: "monospace", fontWeight: 600 } as const;
const typographyBody2FontWeightColorSx = { fontWeight: 700, color: "primary.main" } as const;

interface PendingPaymentOrdersProps {
  items: PendingPaymentOrder[];
  loading: boolean;
  confirmingCode: string | null;
  canUpdateBorrow: boolean;
  onRefresh: () => void;
  onConfirm: (orderCode: string) => void;
}

export default function PendingPaymentOrders({
  items,
  loading,
  confirmingCode,
  canUpdateBorrow,
  onRefresh,
  onConfirm,
}: PendingPaymentOrdersProps) {
  const [pendingConfirm, setPendingConfirm] = useState<PendingPaymentOrder | null>(null);

  return (
    <LibIuhPaper
      elevation={0}
      variant="outlined"
      sx={{
        p: 2.5,
        borderRadius: 2,
        bgcolor: (t) => (t.palette.mode === "dark" ? "background.paper" : LIB_IUH_COLORS.white),
      }}
    >
      <LibIuhStack direction="row" sx={stackAlignItemsJustifyContentSx}>
        <LibIuhCenteredStack direction="row" spacing={1.5}>
          <PendingActionsIcon color="info" />
          <LibIuhBoldText variant="h6">
            Đơn SePay chờ đối soát
          </LibIuhBoldText>
          <LibIuhBoldChip
            label={`${items.length} đơn`}
            size="small"
            color={items.length > 0 ? "info" : "default"}
          />
        </LibIuhCenteredStack>
        <LibIuhButton
          size="small"
          variant="text"
          onClick={onRefresh}
          disabled={loading}
        >
          Làm mới
        </LibIuhButton>
      </LibIuhStack>

      <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2MbSx}>
        Độc giả đã chuyển khoản nhưng webhook ngân hàng chưa báo về? Đối chiếu sao kê TK MB{" "}
        <LibIuhBox component="span" sx={boxFontFamilyFontWeightSx}>
          0395324779
        </LibIuhBox>{" "}
        theo mã GD rồi bấm xác nhận để gạch nợ.
      </LibIuhTypography>

      {items.length === 0 ? (
        <LibIuhBox sx={boxPyTextAlignSx}>
          <LibIuhTypography variant="body2" color="text.secondary">
            Không có đơn SePay nào đang chờ đối soát.
          </LibIuhTypography>
        </LibIuhBox>
      ) : (
        <LibIuhTableContainer>
          <LibIuhTable size="small">
            <LibIuhTableHead>
              <LibIuhTableRow>
                <LibIuhBoldTableCell>Mã GD</LibIuhBoldTableCell>
                <LibIuhBoldTableCell>Độc giả</LibIuhBoldTableCell>
                <LibIuhBoldTableCell align="right">Số tiền</LibIuhBoldTableCell>
                <LibIuhBoldTableCell>Trạng thái</LibIuhBoldTableCell>
                <LibIuhBoldTableCell>Tạo lúc</LibIuhBoldTableCell>
                <LibIuhBoldTableCell align="center">Hành động</LibIuhBoldTableCell>
              </LibIuhTableRow>
            </LibIuhTableHead>
            <LibIuhTableBody>
              {items.map((item) => (
                <LibIuhTableRow key={item.orderCode} hover>
                  <LibIuhTableCell>
                    <LibIuhTypography variant="body2" sx={typographyBody2FontFamilyFontWeightSx}>
                      {item.orderCode}
                    </LibIuhTypography>
                  </LibIuhTableCell>
                  <LibIuhTableCell>
                    <LibIuhSemiboldText variant="body2">
                      {item.patron?.full_name || "—"}
                    </LibIuhSemiboldText>
                    <LibIuhTypography variant="caption" color="text.secondary">
                      {item.patron?.student_code || item.patron?.id}
                    </LibIuhTypography>
                  </LibIuhTableCell>
                  <LibIuhTableCell align="right">
                    <LibIuhTypography variant="body2" sx={typographyBody2FontWeightColorSx}>
                      {Number(item.amount || 0).toLocaleString("vi-VN")} đ
                    </LibIuhTypography>
                  </LibIuhTableCell>
                  <LibIuhTableCell>
                    <LibIuhBoldChip
                      size="small"
                      label={item.status === "pending" ? "Chờ CK" : "Hết hạn QR"}
                      color={item.status === "pending" ? "warning" : "default"}
                      variant="outlined"
                    />
                  </LibIuhTableCell>
                  <LibIuhTableCell>
                    <LibIuhTypography variant="caption">
                      {item.createdAt ? new Date(item.createdAt).toLocaleString("vi-VN") : "—"}
                    </LibIuhTypography>
                  </LibIuhTableCell>
                  <LibIuhTableCell align="center">
                    <LibIuhTooltip title={!canUpdateBorrow ? getPermissionDeniedReason("borrows", "update") : "Chỉ bấm sau khi đã thấy tiền trên sao kê"}>
                      <span>
                        <LibIuhButton
                          variant="contained"
                          color="success"
                          size="small"
                          startIcon={<CheckCircleIcon fontSize="small" />}
                          disabled={!canUpdateBorrow || confirmingCode === item.orderCode}
                          onClick={() => setPendingConfirm(item)}
                        >
                          {confirmingCode === item.orderCode ? "Đang xử lý..." : "Đã nhận tiền"}
                        </LibIuhButton>
                      </span>
                    </LibIuhTooltip>
                  </LibIuhTableCell>
                </LibIuhTableRow>
              ))}
            </LibIuhTableBody>
          </LibIuhTable>
        </LibIuhTableContainer>
      )}

      <LibIuhConfirmDialog
        open={Boolean(pendingConfirm)}
        title="Xác nhận đã nhận chuyển khoản"
        message={
          pendingConfirm
            ? `Xác nhận đã thấy ${Number(pendingConfirm.amount || 0).toLocaleString("vi-VN")} đ (mã ${pendingConfirm.orderCode}) trên sao kê ngân hàng? Hệ thống sẽ gạch nợ và mở khóa thẻ độc giả.`
            : ""
        }
        confirmLabel="Xác nhận đã nhận tiền"
        onConfirm={() => {
          const target = pendingConfirm;
          setPendingConfirm(null);
          if (target) onConfirm(target.orderCode);
        }}
        onCancel={() => setPendingConfirm(null)}
        loading={pendingConfirm !== null && confirmingCode === pendingConfirm.orderCode}
        severity="info"
      />
    </LibIuhPaper>
  );
}
