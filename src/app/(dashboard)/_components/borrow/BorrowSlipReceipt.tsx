"use client";


import type { SlipReceiptItem, BorrowSlipReceiptProps } from "@/interface/Iborrow";
export type { SlipReceiptItem } from "@/interface/Iborrow";
export type { BorrowSlipReceiptProps } from "@/interface/Iborrow";
import { LibIuhBox, LibIuhButton, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogTitle, LibIuhDivider, LibIuhStack, LibIuhTooltip, LibIuhTypography, LibIuhBoldText, LibIuhFlexibleBox, LibIuhJustifiedStack, LibIuhBlockText } from "@/shared/primitives";
import React from "react";
import { usePermission, getPermissionDeniedReason } from "@/lib/permission-context";

import PrintIcon from "@mui/icons-material/PrintOutlined";
import LocalLibraryIcon from "@mui/icons-material/LocalLibraryOutlined";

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
const dialogContentPtPbSx = { pt: 2, pb: 1 } as const;
const stackMbSx = { mb: 1 } as const;
const typographyBody2FontWeightColorSx = { fontWeight: 700, color: "error.main" } as const;
const dividerMyBorderStyleSx = { my: 1.5, borderStyle: "dashed" } as const;
const typographySubtitle2FontWeightMbSx = { fontWeight: 700, mb: 1 } as const;
const boxLayoutSx = { display: "flex", gap: 1.5, alignItems: "flex-start" } as const;
const typographyBody2FontWeightColorSx2 = { fontWeight: 700, color: "text.secondary", width: 24 } as const;
const typographyCaptionFontFamilyColorSx = { fontFamily: "'JetBrains Mono', monospace", color: "primary.main" } as const;
const typographyCaptionDisplayFontStyleSx = { display: "block", fontStyle: "italic", mt: 1 } as const;
const dialogActionsJustifyContentPxSx = { justifyContent: "space-between", px: 3, pb: 2.5 } as const;

export default function BorrowSlipReceipt({
  open,
  patronName,
  patronCode,
  borrowDateStr,
  dueDateStr,
  items,
  onClose,
}: BorrowSlipReceiptProps) {
  const { can } = usePermission();
  const canPrintBorrow = can("borrows", "print");
  if (!open) return null;

  return (
    <LibIuhDialog
      open={open}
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
          PHIẾU MƯỢN SÁCH
        </LibIuhTypography>
      </LibIuhDialogTitle>

      <LibIuhDialogContent sx={dialogContentPtPbSx}>
        <LibIuhStack spacing={0.5} sx={stackMbSx}>
          <LibIuhJustifiedStack direction="row">
            <LibIuhTypography variant="caption" color="text.secondary">Độc giả:</LibIuhTypography>
            <LibIuhBoldText variant="body2">
              {patronName} ({patronCode})
            </LibIuhBoldText>
          </LibIuhJustifiedStack>
          <LibIuhJustifiedStack direction="row">
            <LibIuhTypography variant="caption" color="text.secondary">Ngày mượn:</LibIuhTypography>
            <LibIuhBoldText variant="body2">{borrowDateStr}</LibIuhBoldText>
          </LibIuhJustifiedStack>
          <LibIuhJustifiedStack direction="row">
            <LibIuhTypography variant="caption" color="text.secondary">Hạn trả:</LibIuhTypography>
            <LibIuhTypography variant="body2" sx={typographyBody2FontWeightColorSx}>{dueDateStr}</LibIuhTypography>
          </LibIuhJustifiedStack>
        </LibIuhStack>

        <LibIuhDivider sx={dividerMyBorderStyleSx} />

        <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightMbSx}>
          Danh sách {items.length} cuốn:
        </LibIuhTypography>
        <LibIuhStack spacing={1}>
          {items.map((item, idx) => (
            <LibIuhBox key={item.barcode || idx} sx={boxLayoutSx}>
              <LibIuhTypography variant="body2" sx={typographyBody2FontWeightColorSx2}>
                #{idx + 1}
              </LibIuhTypography>
              <LibIuhFlexibleBox>
                <LibIuhBoldText variant="body2">
                  {item.title}
                </LibIuhBoldText>
                {item.author ? (
                  <LibIuhBlockText variant="caption" color="text.secondary">
                    {item.author}
                  </LibIuhBlockText>
                ) : null}
                <LibIuhTypography variant="caption" sx={typographyCaptionFontFamilyColorSx}>
                  {item.barcode}
                </LibIuhTypography>
              </LibIuhFlexibleBox>
            </LibIuhBox>
          ))}
        </LibIuhStack>

        <LibIuhDivider sx={dividerMyBorderStyleSx} />

        <LibIuhTypography variant="caption" color="text.secondary" align="center" sx={typographyCaptionDisplayFontStyleSx}>
          Vui lòng giữ phiếu và trả sách đúng hạn. Chúc bạn đọc sách vui vẻ!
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
              In phiếu
            </LibIuhButton>
          </span>
        </LibIuhTooltip>
      </LibIuhDialogActions>
    </LibIuhDialog>
  );
}

export function toSlipReceiptItems(
  scanned: Array<{ book?: { title?: string | null; author?: string | null } | null; barcode: string; copy_barcode?: string | null }>
): SlipReceiptItem[] {
  return scanned.map((item) => ({
    title: item.book?.title || item.barcode,
    barcode: item.copy_barcode || item.barcode,
    author: item.book?.author ?? null,
  }));
}
