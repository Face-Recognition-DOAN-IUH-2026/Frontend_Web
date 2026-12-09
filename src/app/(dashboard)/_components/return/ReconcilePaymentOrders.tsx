"use client";

import { LIB_IUH_COLORS } from "@/constants/colors";
import type { ReconcilePaymentOrder } from "@/interface/Iborrow";
import { getPermissionDeniedReason } from "@/lib/permission-context";
import {
  LibIuhBoldChip,
  LibIuhBoldTableCell,
  LibIuhBoldText,
  LibIuhBox,
  LibIuhButton,
  LibIuhCenteredStack,
  LibIuhDialog,
  LibIuhDialogActions,
  LibIuhDialogContent,
  LibIuhDialogTitle,
  LibIuhPaper,
  LibIuhStack,
  LibIuhTable,
  LibIuhTableBody,
  LibIuhTableCell,
  LibIuhTableContainer,
  LibIuhTableHead,
  LibIuhTableRow,
  LibIuhTextField,
  LibIuhTooltip,
  LibIuhTypography,
} from "@/shared/primitives";
import AccountBalanceIcon from "@mui/icons-material/AccountBalanceOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useState } from "react";

interface ReconcilePaymentOrdersProps {
  items: ReconcilePaymentOrder[];
  loading: boolean;
  acknowledgingCode: string | null;
  canUpdateBorrow: boolean;
  onRefresh: () => void;
  onAcknowledge: (orderCode: string, note: string) => void;
}

const headerStackSx = { alignItems: "center", justifyContent: "space-between", mb: 2 } as const;
const emptyBoxSx = { py: 3, textAlign: "center" } as const;
const monoBoldSx = { fontFamily: "monospace", fontWeight: 600 } as const;

export default function ReconcilePaymentOrders({
  items,
  loading,
  acknowledgingCode,
  canUpdateBorrow,
  onRefresh,
  onAcknowledge,
}: ReconcilePaymentOrdersProps) {
  const [ackTarget, setAckTarget] = useState<ReconcilePaymentOrder | null>(null);
  const [ackNote, setAckNote] = useState("Đã hoàn tiền chuyển khoản cho độc giả");

  const handleSubmit = () => {
    if (!ackTarget || ackNote.trim().length < 5) return;
    onAcknowledge(ackTarget.orderCode, ackNote.trim());
    setAckTarget(null);
  };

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
      <LibIuhStack direction="row" sx={headerStackSx}>
        <LibIuhCenteredStack direction="row" spacing={1.5}>
          <AccountBalanceIcon color="warning" />
          <LibIuhBoldText variant="h6">Đối soát giao dịch cần hoàn tiền</LibIuhBoldText>
          <LibIuhBoldChip
            label={`${items.length} đơn`}
            size="small"
            color={items.length > 0 ? "warning" : "default"}
          />
        </LibIuhCenteredStack>
        <LibIuhButton size="small" variant="text" onClick={onRefresh} disabled={loading}>
          Làm mới
        </LibIuhButton>
      </LibIuhStack>

      <LibIuhTypography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Các đơn SePay nhận tiền sau khi khoản nợ đã được gạch trước đó (thanh toán trùng/trễ). Sau khi hoàn tiền thủ công cho độc giả, hãy xác nhận đóng hồ sơ đối soát.
      </LibIuhTypography>

      {items.length === 0 ? (
        <LibIuhBox sx={emptyBoxSx}>
          <LibIuhTypography variant="body2" color="text.secondary">
            Không có giao dịch nào cần đối soát hoàn tiền.
          </LibIuhTypography>
        </LibIuhBox>
      ) : (
        <LibIuhTableContainer>
          <LibIuhTable size="small">
            <LibIuhTableHead>
              <LibIuhTableRow>
                <LibIuhBoldTableCell>Mã GD</LibIuhBoldTableCell>
                <LibIuhBoldTableCell>Patron ID</LibIuhBoldTableCell>
                <LibIuhBoldTableCell align="right">Số tiền cần hoàn</LibIuhBoldTableCell>
                <LibIuhBoldTableCell>Lý do đối soát</LibIuhBoldTableCell>
                <LibIuhBoldTableCell>Thời gian tạo</LibIuhBoldTableCell>
                <LibIuhBoldTableCell align="center">Hành động</LibIuhBoldTableCell>
              </LibIuhTableRow>
            </LibIuhTableHead>
            <LibIuhTableBody>
              {items.map((item) => (
                <LibIuhTableRow key={item.orderCode} hover>
                  <LibIuhTableCell>
                    <LibIuhTypography variant="body2" sx={monoBoldSx}>
                      {item.orderCode}
                    </LibIuhTypography>
                  </LibIuhTableCell>
                  <LibIuhTableCell>
                    <LibIuhTypography variant="caption" sx={monoBoldSx}>
                      {item.patronId}
                    </LibIuhTypography>
                  </LibIuhTableCell>
                  <LibIuhTableCell align="right">
                    <LibIuhBoldText variant="body2" color="error.main">
                      {Number(item.reconcileAmount ?? item.amount).toLocaleString("vi-VN")} đ
                    </LibIuhBoldText>
                  </LibIuhTableCell>
                  <LibIuhTableCell>
                    <LibIuhTypography variant="caption" color="text.secondary">
                      {item.reconcileReason || "Thanh toán trùng sau khi nợ đã đóng"}
                    </LibIuhTypography>
                  </LibIuhTableCell>
                  <LibIuhTableCell>
                    <LibIuhTypography variant="caption" color="text.secondary">
                      {item.createdAt ? new Date(item.createdAt).toLocaleString("vi-VN") : "—"}
                    </LibIuhTypography>
                  </LibIuhTableCell>
                  <LibIuhTableCell align="center">
                    <LibIuhTooltip title={!canUpdateBorrow ? getPermissionDeniedReason("borrows", "update") : ""}>
                      <span>
                        <LibIuhButton
                          size="small"
                          variant="contained"
                          color="warning"
                          startIcon={<CheckCircleIcon />}
                          disabled={!canUpdateBorrow || acknowledgingCode === item.orderCode}
                          onClick={() => {
                            setAckNote("Đã hoàn tiền chuyển khoản cho độc giả");
                            setAckTarget(item);
                          }}
                        >
                          {acknowledgingCode === item.orderCode ? "Đang xử lý..." : "Đã hoàn tiền"}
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

      <LibIuhDialog open={!!ackTarget} onClose={() => setAckTarget(null)} maxWidth="xs" fullWidth>
        <LibIuhDialogTitle>Xác nhận hoàn tiền đối soát</LibIuhDialogTitle>
        <LibIuhDialogContent>
          <LibIuhStack spacing={2} sx={{ mt: 1 }}>
            <LibIuhTypography variant="body2">
              Xác nhận đã hoàn tiền cho đơn <strong>{ackTarget?.orderCode}</strong> ({Number(ackTarget?.reconcileAmount ?? ackTarget?.amount ?? 0).toLocaleString("vi-VN")} đ)?
            </LibIuhTypography>
            <LibIuhTextField
              label="Ghi chú đối soát (tối thiểu 5 ký tự)"
              value={ackNote}
              onChange={(e) => setAckNote(e.target.value)}
              size="small"
              fullWidth
              multiline
              rows={2}
            />
          </LibIuhStack>
        </LibIuhDialogContent>
        <LibIuhDialogActions>
          <LibIuhButton color="inherit" onClick={() => setAckTarget(null)}>
            Hủy
          </LibIuhButton>
          <LibIuhButton
            variant="contained"
            color="warning"
            disabled={ackNote.trim().length < 5}
            onClick={handleSubmit}
          >
            Xác nhận đóng
          </LibIuhButton>
        </LibIuhDialogActions>
      </LibIuhDialog>
    </LibIuhPaper>
  );
}
