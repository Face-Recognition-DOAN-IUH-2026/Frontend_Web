"use client";


import { LibIuhButton, LibIuhChip, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogTitle, LibIuhIconButton, LibIuhPaper, LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableContainer, LibIuhTableHead, LibIuhTableRow, LibIuhTooltip, LibIuhCenteredStack, LibIuhBoldText, LibIuhBoldChip, LibIuhSemiboldTableCell, LibIuhBoldTableCell } from "@/shared/primitives";
import React from "react";

import CloseIcon from "@mui/icons-material/Close";
import PrintIcon from "@mui/icons-material/PrintOutlined";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import type { BookImportResultRow } from "@/lib/types";
import { BarcodeRangeList } from "./BarcodeRangeList";
import { styled } from "@mui/material/styles";

const dialogTitleLayoutSx = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  borderBottom: 1,
  borderColor: "divider",
  pb: 1.5,
} as const;
const iconButtonColorSx = { color: "text.secondary" } as const;
const LibIuhIconButtonColor = styled(LibIuhIconButton)(({ theme }) => theme.unstable_sx(iconButtonColorSx)) as typeof LibIuhIconButton;
const dialogContentPSx = { p: 2.5 } as const;
const tableContainerOutlinedMaxHeightOverflowXSx = { maxHeight: 360, overflowX: "auto", borderRadius: 2 } as const;
const tableCellFontWeightBgcolorSx = { fontWeight: 700, bgcolor: "background.paper", zIndex: 3, whiteSpace: "nowrap" } as const;
const tableCellFontWeightBgcolorSx2 = { fontWeight: 700, bgcolor: "background.paper", zIndex: 3, minWidth: 180 } as const;
const tableCellFontWeightBgcolorSx3 = { fontWeight: 700, bgcolor: "background.paper", zIndex: 3, minWidth: 160, whiteSpace: "nowrap" } as const;
const tableCellFontWeightBgcolorSx4 = { fontWeight: 700, bgcolor: "background.paper", zIndex: 3, minWidth: 140 } as const;
const tableCellFontFamilyWhiteSpaceSx = { fontFamily: "'JetBrains Mono', monospace", whiteSpace: "nowrap" } as const;
const dialogActionsPxPySx = { px: 3, py: 2, borderTop: 1, borderColor: "divider" } as const;
const buttonOutlinedTextTransformFontWeightSx = { textTransform: "none", fontWeight: 600 } as const;

export interface BookImportResultSectionProps {
  showResults: boolean;
  importResults: BookImportResultRow[] | null;
  onPrintBarcodes: () => void;
  canPrint?: boolean;
  onClose?: () => void;
}

function statusColor(status: string): "success" | "info" | "warning" | "error" | "default" {
  if (["new", "imported"].includes(status)) return "success";
  if (["updated"].includes(status)) return "info";
  if (["exists", "skipped"].includes(status)) return "default";
  if (["warning"].includes(status)) return "warning";
  return "error";
}

function statusLabel(status: string) {
  const labels: Record<string, string> = {
    exists: "Đã có",
    new: "Mới",
    warning: "Cảnh báo",
    invalid: "Lỗi",
    imported: "Thành công",
    updated: "Cập nhật",
    skipped: "Bỏ qua",
    error: "Lỗi",
  };
  return labels[status] || status;
}

export function BookImportResultSection({
  showResults,
  importResults,
  onPrintBarcodes,
  canPrint = true,
  onClose,
}: BookImportResultSectionProps) {
  if (!showResults || !importResults) return null;

  const importedCount = importResults.filter((r) => r.status === "imported" || r.status === "new").length;

  return (
    <LibIuhDialog
      open={Boolean(showResults && importResults)}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      scroll="paper"
      slotProps={{ paper: { sx: { borderRadius: 1, bgcolor: "background.paper" } } }}
    >
      <LibIuhDialogTitle
        component="div"
        sx={dialogTitleLayoutSx}
      >
        <LibIuhCenteredStack direction="row" spacing={1.5}>
          <CheckCircleOutlinedIcon color="success" />
          <LibIuhBoldText variant="h6">
            Kết quả nhập kho sách
          </LibIuhBoldText>
          <LibIuhBoldChip size="small" color="primary" label={`${importResults.length} dòng`} />
        </LibIuhCenteredStack>
        {onClose && (
          <LibIuhIconButtonColor size="small" onClick={onClose}>
            <CloseIcon fontSize="small" />
          </LibIuhIconButtonColor>
        )}
      </LibIuhDialogTitle>

      <LibIuhDialogContent sx={dialogContentPSx}>
        <LibIuhTableContainer component={LibIuhPaper} variant="outlined" sx={tableContainerOutlinedMaxHeightOverflowXSx}>
          <LibIuhTable size="small" stickyHeader>
            <LibIuhTableHead>
              <LibIuhTableRow>
                <LibIuhTableCell sx={tableCellFontWeightBgcolorSx}>
                  ISBN
                </LibIuhTableCell>
                <LibIuhTableCell sx={tableCellFontWeightBgcolorSx2}>
                  Tên sách
                </LibIuhTableCell>
                <LibIuhTableCell align="center" sx={tableCellFontWeightBgcolorSx}>
                  Số lượng
                </LibIuhTableCell>
                <LibIuhTableCell sx={tableCellFontWeightBgcolorSx3}>
                  Barcode mẫu
                </LibIuhTableCell>
                <LibIuhTableCell sx={tableCellFontWeightBgcolorSx}>
                  Trạng thái
                </LibIuhTableCell>
                <LibIuhTableCell sx={tableCellFontWeightBgcolorSx4}>
                  Thông báo
                </LibIuhTableCell>
              </LibIuhTableRow>
            </LibIuhTableHead>
            <LibIuhTableBody>
              {importResults.map((row, index) => (
                <LibIuhTableRow key={`${row.isbn}-${index}`} selected={row.status === "error" || row.status === "warning"}>
                  <LibIuhTableCell sx={tableCellFontFamilyWhiteSpaceSx}>
                    {row.isbn || "-"}
                  </LibIuhTableCell>
                  <LibIuhSemiboldTableCell>{row.title || "-"}</LibIuhSemiboldTableCell>
                  <LibIuhBoldTableCell align="center">
                    {row.quantity}
                  </LibIuhBoldTableCell>
                  <LibIuhTableCell>
                    <BarcodeRangeList barcodes={row.barcodes} />
                  </LibIuhTableCell>
                  <LibIuhTableCell>
                    <LibIuhChip size="small" color={statusColor(row.status)} label={statusLabel(row.status)} />
                  </LibIuhTableCell>
                  <LibIuhTableCell sx={iconButtonColorSx}>{row.message || "-"}</LibIuhTableCell>
                </LibIuhTableRow>
              ))}
            </LibIuhTableBody>
          </LibIuhTable>
        </LibIuhTableContainer>
      </LibIuhDialogContent>

      <LibIuhDialogActions sx={dialogActionsPxPySx}>
        {importResults.some((row) => row.status === "imported" || row.status === "warning") && (
          <LibIuhTooltip title={!canPrint ? "Bạn không có quyền in ấn mã vạch sách" : ""}>
            <span>
              <LibIuhButton
                variant="outlined"
                disabled={!canPrint}
                startIcon={<PrintIcon />}
                onClick={onPrintBarcodes}
                sx={buttonOutlinedTextTransformFontWeightSx}
              >
                In mã vạch vừa tạo
              </LibIuhButton>
            </span>
          </LibIuhTooltip>
        )}
        {onClose && (
          <LibIuhButton variant="contained" onClick={onClose}>
            Hoàn tất & Đóng
          </LibIuhButton>
        )}
      </LibIuhDialogActions>
    </LibIuhDialog>
  );
}

