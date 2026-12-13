"use client";


import type { BorrowStepSuccessProps } from "@/interface/Iborrow";
export type { BorrowStepSuccessProps } from "@/interface/Iborrow";
import { LibIuhBox, LibIuhButton, LibIuhStack, LibIuhTooltip, LibIuhTypography } from "@/shared/primitives";
import React from "react";
import Link from "next/link";
import { alpha, useTheme } from "@mui/material";
import PrintIcon from "@mui/icons-material/PrintOutlined";
import RefreshIcon from "@mui/icons-material/RefreshOutlined";
import ListAltOutlinedIcon from "@mui/icons-material/ListAltOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";

import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import BookRecommendations from "@/app/(dashboard)/_components/BookRecommendations";
import { fadeInUp } from "@/lib/animations";
import { staggerSx } from "@/lib/useStaggeredAnimation";
import { usePermission, getPermissionDeniedReason } from "@/lib/permission-context";

const stackFlexMinHeightSx = { flex: 1, minHeight: 0, overflowY: "auto" } as const;
const stackAlignItemsTextAlignSx = { alignItems: "center", textAlign: "center", py: 4, px: 2 } as const;
const checkCircleOutlineOutlinedIconFontSizeSx = { fontSize: 44 } as const;
const typographyH5FontWeightMbSx = { fontWeight: 700, mb: 1, fontFamily: "Wix Madefor Display, sans-serif" } as const;
const typographyBody1MaxWidthMxSx = { maxWidth: 540, mx: "auto", lineHeight: 1.6 } as const;
const stackPtSx = { pt: 1 } as const;
const buttonContainedBorderRadiusFontWeightSx = {
  borderRadius: 1,
  fontWeight: 700,
  textTransform: "none",
  px: 3.5,
  py: 1.2,
  boxShadow: "0 4px 14px rgba(48, 79, 254, 0.25)",
} as const;
const buttonOutlinedBorderRadiusFontWeightSx = {
  borderRadius: 1,
  fontWeight: 700,
  textTransform: "none",
  px: 3,
  borderColor: "divider",
} as const;

export function BorrowStepSuccess({
  slipSuccess,
  patronName,
  patronCode,
  dueDateStr,
  handleClearSession,
  onPrintReceipt,
  hideSecondaryActions = false,
}: BorrowStepSuccessProps) {
  const theme = useTheme();
  const { can } = usePermission();
  const canPrintBorrow = can("borrows", "print");

  return (
    <LibIuhStack spacing={3} sx={stackFlexMinHeightSx}>
      <LibIuhDashboardCard>
        <LibIuhStack spacing={2.5} sx={stackAlignItemsTextAlignSx}>
          <LibIuhBox
            sx={{
              width: 76,
              height: 76,
              borderRadius: "50%",
              bgcolor: alpha(theme.palette.success.main, 0.12),
              color: "success.main",
              display: "grid",
              placeItems: "center",
              boxShadow: `0 0 0 8px ${alpha(theme.palette.success.main, 0.05)}`,
            }}
          >
            <CheckCircleOutlineOutlinedIcon sx={checkCircleOutlineOutlinedIconFontSizeSx} />
          </LibIuhBox>

          <LibIuhBox>
            <LibIuhTypography variant="h5" sx={typographyH5FontWeightMbSx}>
              Lập phiếu mượn sách thành công!
            </LibIuhTypography>
            <LibIuhTypography variant="body1" color="text.secondary" sx={typographyBody1MaxWidthMxSx}>
              Đã mượn thành công <strong>{slipSuccess.count}</strong> cuốn sách cho độc giả{" "}
              <strong>{patronName}</strong> (MSSV: {patronCode}). Hạn trả sách: <strong>{dueDateStr}</strong>.
            </LibIuhTypography>
          </LibIuhBox>

          <LibIuhStack direction="row" spacing={2} useFlexGap sx={{ ...stackPtSx, flexWrap: "wrap", justifyContent: "center" }}>
            <LibIuhButton
              variant="contained"
              size="large"
              startIcon={<RefreshIcon />}
              onClick={handleClearSession}
              sx={buttonContainedBorderRadiusFontWeightSx}
            >
              Tạo lượt mượn mới
            </LibIuhButton>

            {!hideSecondaryActions && (
              <>
                <LibIuhButton
                  component={Link}
                  href="/borrow-slips"
                  variant="outlined"
                  size="large"
                  startIcon={<ListAltOutlinedIcon />}
                  sx={buttonOutlinedBorderRadiusFontWeightSx}
                >
                  Xem danh sách phiếu
                </LibIuhButton>

                <LibIuhTooltip title={!canPrintBorrow ? getPermissionDeniedReason("borrows", "print") : ""}>
                  <span>
                    <LibIuhButton
                      variant="outlined"
                      size="large"
                      disabled={!canPrintBorrow}
                      startIcon={<PrintIcon />}
                      onClick={() => {
                        if (!canPrintBorrow) return;
                        onPrintReceipt();
                      }}
                      sx={buttonOutlinedBorderRadiusFontWeightSx}
                    >
                      In biên nhận
                    </LibIuhButton>
                  </span>
                </LibIuhTooltip>
              </>
            )}
          </LibIuhStack>
        </LibIuhStack>
      </LibIuhDashboardCard>

      {/* AI Book Recommendations for this Patron */}
      {patronCode.trim() && (
        <LibIuhBox sx={{ ...staggerSx(2), animation: `${fadeInUp} 0.4s ease-out` }}>
          <BookRecommendations studentCode={patronCode.trim()} />
        </LibIuhBox>
      )}
    </LibIuhStack>
  );
}
