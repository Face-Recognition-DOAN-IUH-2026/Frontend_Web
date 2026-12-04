"use client";



import { LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhChip, LibIuhStack, LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableContainer, LibIuhTableHead, LibIuhTableRow, LibIuhTypography, LibIuhCenteredStack } from "@/shared/primitives";
import Link from "next/link";
import { useTheme } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import BookIcon from "@mui/icons-material/MenuBookOutlined";
import WarningAmberIcon from "@mui/icons-material/WarningAmberOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import type { BorrowRecord } from "@/lib/types";

const stackPxPtSx = { px: 2.5, pt: 2, pb: 1 } as const;
const chipFontWeightFontSizeSx = { fontWeight: 700, fontSize: "0.75rem" } as const;
const warningAmberIconFontSizeSx = { fontSize: "14px !important" } as const;
const chipOutlinedFontWeightFontSizeSx = { fontWeight: 600, fontSize: "0.75rem" } as const;
const bookIconFontSizeColorSx = { fontSize: 40, color: "text.disabled" } as const;
const tableContainerMtSx = { mt: 0.5 } as const;
const tableCellPySx = { py: 1.25 } as const;
const bookIconFontSizeSx = { fontSize: 18 } as const;
const boxMinWidthMaxWidthSx = { minWidth: 0, maxWidth: { xs: 120, sm: 180, md: 220 } } as const;
const typographyBody2FontWeightFontSizeSx = { fontWeight: 700, fontSize: "0.82rem" } as const;
const typographyCaptionFontSizeDisplaySx = { fontSize: "0.7rem", display: "block" } as const;
const tableCellFontSizeColorSx = { fontSize: "0.78rem", color: "text.secondary" } as const;

interface BorrowSummaryCardProps {
  borrowStats: { total: number; active: number; overdue: number } | null;
  borrows: BorrowRecord[];
  loading: boolean;
}

export default function BorrowSummaryCard({ borrowStats, borrows, loading }: BorrowSummaryCardProps) {
  const theme = useTheme();
  const recentBorrows = [...borrows]
    .sort((a, b) => new Date(b.borrow_at).getTime() - new Date(a.borrow_at).getTime())
    .slice(0, 5);

  return (
    <LibIuhDashboardCard
      title="Hoạt động Mượn sách"
      subtitle={`${borrowStats?.active ?? 0} đang mượn · ${borrowStats?.overdue ?? 0} quá hạn`}
      actions={
        <LibIuhButton component={Link} href="/books" endIcon={<ArrowForwardIcon />} size="small">
          Chi tiết
        </LibIuhButton>
      }
      noPadding
    >
      {borrowStats && (
        <LibIuhStack direction="row" spacing={1} sx={stackPxPtSx}>
          <LibIuhChip
            size="small"
            label={`${borrowStats.active} cuốn đang mượn`}
            color="primary"
            sx={chipFontWeightFontSizeSx}
          />
          {borrowStats.overdue > 0 ? (
            <LibIuhChip
              size="small"
              icon={<WarningAmberIcon sx={warningAmberIconFontSizeSx} />}
              label={`${borrowStats.overdue} quá hạn`}
              color="error"
              sx={chipFontWeightFontSizeSx}
            />
          ) : (
            <LibIuhChip
              size="small"
              icon={<CheckCircleOutlineIcon sx={warningAmberIconFontSizeSx} />}
              label="0 quá hạn"
              color="success"
              variant="outlined"
              sx={chipOutlinedFontWeightFontSizeSx}
            />
          )}
        </LibIuhStack>
      )}

      {recentBorrows.length === 0 ? (
        <LibIuhEmptyState
          icon={<BookIcon sx={bookIconFontSizeColorSx} />}
          title="Không có sách nào đang mượn"
        />
      ) : (
        <LibIuhTableContainer sx={tableContainerMtSx}>
          <LibIuhTable size="small">
            <LibIuhTableHead>
              <LibIuhTableRow sx={{ bgcolor: theme.palette.mode === "dark" ? "rgba(30, 41, 59, 0.4)" : "rgba(248, 250, 252, 0.6)" }}>
                <LibIuhTableCell sx={chipFontWeightFontSizeSx}>Sách</LibIuhTableCell>
                <LibIuhTableCell sx={chipFontWeightFontSizeSx}>Ngày mượn</LibIuhTableCell>
                <LibIuhTableCell sx={chipFontWeightFontSizeSx}>Hạn trả</LibIuhTableCell>
                <LibIuhTableCell sx={chipFontWeightFontSizeSx}>Trạng thái</LibIuhTableCell>
              </LibIuhTableRow>
            </LibIuhTableHead>
            <LibIuhTableBody>
              {recentBorrows.map((record) => {
                const overdue = new Date(record.due_at) < new Date();
                const bookTitle = record.book?.title || `Sách #${record.book_id.slice(0, 8)}`;
                const author = record.book?.author;

                return (
                  <LibIuhTableRow
                    key={record.id}
                    hover
                    sx={{
                      transition: "background-color 0.15s ease",
                      bgcolor: overdue
                        ? theme.palette.mode === "dark"
                          ? "rgba(239, 68, 68, 0.08)"
                          : "rgba(254, 242, 242, 0.6)"
                        : "transparent",
                    }}
                  >
                    <LibIuhTableCell sx={tableCellPySx}>
                      <LibIuhCenteredStack direction="row" spacing={1.25}>
                        <LibIuhAvatar
                          sx={{
                            width: 32,
                            height: 32,
                            borderRadius: 1.5,
                            bgcolor: overdue ? "error.main" : "primary.main",
                            color: LIB_IUH_LEGACY_COLORS["#FFF"],
                            fontSize: "0.8rem",
                            fontWeight: 700,
                          }}
                        >
                          <BookIcon sx={bookIconFontSizeSx} />
                        </LibIuhAvatar>
                        <LibIuhBox sx={boxMinWidthMaxWidthSx}>
                          <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFontSizeSx} noWrap title={bookTitle}>
                            {bookTitle}
                          </LibIuhTypography>
                          {author && (
                            <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontSizeDisplaySx} noWrap>
                              {author}
                            </LibIuhTypography>
                          )}
                        </LibIuhBox>
                      </LibIuhCenteredStack>
                    </LibIuhTableCell>

                    <LibIuhTableCell sx={tableCellFontSizeColorSx}>
                      {new Date(record.borrow_at).toLocaleDateString("vi-VN")}
                    </LibIuhTableCell>

                    <LibIuhTableCell sx={{ fontSize: "0.78rem", fontWeight: overdue ? 700 : 500, color: overdue ? "error.main" : "text.primary" }}>
                      {new Date(record.due_at).toLocaleDateString("vi-VN")}
                    </LibIuhTableCell>

                    <LibIuhTableCell>
                      <LibIuhChip
                        size="small"
                        color={overdue ? "error" : "success"}
                        label={overdue ? "Quá hạn" : "Đang mượn"}
                        sx={{
                          fontWeight: 700,
                          fontSize: "0.68rem",
                          height: 22,
                          bgcolor: overdue ? "rgba(239, 68, 68, 0.12)" : "rgba(16, 185, 129, 0.12)",
                          color: overdue ? LIB_IUH_LEGACY_COLORS["#DC2626"] : LIB_IUH_LEGACY_COLORS["#059669"],
                          border: "1px solid",
                          borderColor: overdue ? "rgba(239, 68, 68, 0.25)" : "rgba(16, 185, 129, 0.25)",
                        }}
                      />
                    </LibIuhTableCell>
                  </LibIuhTableRow>
                );
              })}
            </LibIuhTableBody>
          </LibIuhTable>
        </LibIuhTableContainer>
      )}
    </LibIuhDashboardCard>
  );
}

