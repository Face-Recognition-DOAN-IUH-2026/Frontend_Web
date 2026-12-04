"use client";



import { LIB_IUH_COLORS } from "@/constants/colors";
import { LibIuhBox, LibIuhButton, LibIuhMenu, LibIuhMenuItem, LibIuhPaper, LibIuhStack, LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableContainer, LibIuhTableHead, LibIuhTableRow, LibIuhTooltip, LibIuhTypography, LibIuhCenteredStack, LibIuhBoldText, LibIuhSemiboldText, LibIuhBoldChip, LibIuhBoldTableCell } from "@/shared/primitives";
import { useState } from "react";

import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import QrCode2Icon from "@mui/icons-material/QrCode2";
import LibIuhConfirmDialog from "@/shared/LibIuhConfirmDialog";
import { getPermissionDeniedReason } from "@/lib/permission-context";

const stackAlignItemsJustifyContentSx = { alignItems: "center", justifyContent: "space-between", mb: 2 } as const;
const boxPyTextAlignSx = { py: 3, textAlign: "center" } as const;
const typographyBody2FontWeightColorSx = { fontWeight: 700, color: "error.main" } as const;
const qrCode2IconMrSx = { mr: 1 } as const;

interface FinesLedgerProps {
  items: any[];
  payingFineId: string | null;
  canUpdateBorrow: boolean;
  onRefresh: () => void;
  onPayCash: (recordId: string) => void;
  onOpenQr: (item: any) => void;
}

export default function FinesLedger({
  items,
  payingFineId,
  canUpdateBorrow,
  onRefresh,
  onPayCash,
  onOpenQr,
}: FinesLedgerProps) {
  const [fineMenu, setFineMenu] = useState<{ anchor: HTMLElement; item: any } | null>(null);
  const [pendingPay, setPendingPay] = useState<any | null>(null);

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
          <ReceiptLongIcon color="warning" />
          <LibIuhBoldText variant="h6">
            Khoản phí chưa thu (Sổ nợ)
          </LibIuhBoldText>
          <LibIuhBoldChip
            label={`${items.length} khoản`}
            size="small"
            color={items.length > 0 ? "warning" : "default"}
          />
        </LibIuhCenteredStack>
        <LibIuhButton
          size="small"
          variant="text"
          onClick={onRefresh}
        >
          Làm mới
        </LibIuhButton>
      </LibIuhStack>

      {items.length === 0 ? (
        <LibIuhBox sx={boxPyTextAlignSx}>
          <LibIuhTypography variant="body2" color="text.secondary">
            Hiện không có khoản phí phạt hay hư hỏng nào chưa thu.
          </LibIuhTypography>
        </LibIuhBox>
      ) : (
        <LibIuhTableContainer>
          <LibIuhTable size="small">
            <LibIuhTableHead>
              <LibIuhTableRow>
                <LibIuhBoldTableCell>Độc giả</LibIuhBoldTableCell>
                <LibIuhBoldTableCell>Sách & Mã vạch</LibIuhBoldTableCell>
                <LibIuhBoldTableCell align="right">Phí trễ hạn</LibIuhBoldTableCell>
                <LibIuhBoldTableCell align="right">Phí hư hỏng</LibIuhBoldTableCell>
                <LibIuhBoldTableCell align="right">Tổng nợ</LibIuhBoldTableCell>
                <LibIuhBoldTableCell>Ngày trả</LibIuhBoldTableCell>
                <LibIuhBoldTableCell align="center">Hành động</LibIuhBoldTableCell>
              </LibIuhTableRow>
            </LibIuhTableHead>
            <LibIuhTableBody>
              {items.map((item) => (
                <LibIuhTableRow key={item.record_id} hover>
                  <LibIuhTableCell>
                    <LibIuhSemiboldText variant="body2">
                      {item.patron?.full_name || "—"}
                    </LibIuhSemiboldText>
                    <LibIuhTypography variant="caption" color="text.secondary">
                      {item.patron?.student_code || item.patron?.id}
                    </LibIuhTypography>
                  </LibIuhTableCell>
                  <LibIuhTableCell>
                    <LibIuhSemiboldText variant="body2">
                      {item.book?.title || "—"}
                    </LibIuhSemiboldText>
                    <LibIuhTypography variant="caption" color="text.secondary">
                      {item.barcode || item.book?.isbn || "—"}
                    </LibIuhTypography>
                  </LibIuhTableCell>
                  <LibIuhTableCell align="right">
                    {Number(item.overdue_fine || 0).toLocaleString("vi-VN")} đ
                  </LibIuhTableCell>
                  <LibIuhTableCell align="right">
                    {Number(item.damage_fee || 0).toLocaleString("vi-VN")} đ
                  </LibIuhTableCell>
                  <LibIuhTableCell align="right">
                    <LibIuhTypography variant="body2" sx={typographyBody2FontWeightColorSx}>
                      {Number(item.total || 0).toLocaleString("vi-VN")} đ
                    </LibIuhTypography>
                  </LibIuhTableCell>
                  <LibIuhTableCell>
                    <LibIuhTypography variant="caption">
                      {item.return_at ? new Date(item.return_at).toLocaleDateString("vi-VN") : "—"}
                    </LibIuhTypography>
                  </LibIuhTableCell>
                  <LibIuhTableCell align="center">
                    <LibIuhTooltip title={!canUpdateBorrow ? getPermissionDeniedReason("borrows", "update") : ""}>
                      <span>
                        <LibIuhButton
                          variant="contained"
                          color="success"
                          size="small"
                          disabled={!canUpdateBorrow || payingFineId === item.record_id}
                          onClick={(e) => setFineMenu({ anchor: e.currentTarget, item })}
                        >
                          {payingFineId === item.record_id ? "Đang thu..." : "Thu phí"}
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
      <LibIuhMenu
        anchorEl={fineMenu?.anchor ?? null}
        open={Boolean(fineMenu)}
        onClose={() => setFineMenu(null)}
      >
        <LibIuhMenuItem
          onClick={() => {
            const target = fineMenu?.item;
            setFineMenu(null);
            if (target) setPendingPay(target);
          }}
        >
          Tiền mặt
        </LibIuhMenuItem>
        <LibIuhMenuItem
          onClick={() => {
            const target = fineMenu?.item;
            setFineMenu(null);
            if (target) onOpenQr(target);
          }}
        >
          <QrCode2Icon fontSize="small" sx={qrCode2IconMrSx} /> Quét mã SePay
        </LibIuhMenuItem>
      </LibIuhMenu>

      <LibIuhConfirmDialog
        open={Boolean(pendingPay)}
        title="Xác nhận thu phí"
        message={
          pendingPay
            ? `Thu ${Number(pendingPay.total || 0).toLocaleString("vi-VN")} đ tiền mặt cho ${pendingPay.patron?.full_name || "độc giả"} (${pendingPay.patron?.student_code || pendingPay.patron?.id})?`
            : ""
        }
        confirmLabel="Thu phí"
        onConfirm={() => {
          const target = pendingPay;
          setPendingPay(null);
          if (target) onPayCash(target.record_id);
        }}
        onCancel={() => setPendingPay(null)}
        loading={Boolean(pendingPay) && payingFineId === pendingPay.record_id}
        severity="info"
      />
    </LibIuhPaper>
  );
}
