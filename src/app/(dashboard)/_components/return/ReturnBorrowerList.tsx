"use client";
import LibIuhFilterTabs from "@/shared/LibIuhFilterTabs";



import { LibIuhAlert, LibIuhButton, LibIuhChip, LibIuhList, LibIuhPaper, LibIuhStack, LibIuhToggleButton, LibIuhToggleButtonGroup, LibIuhTypography, LibIuhCenteredStack, LibIuhFlexibleBox, LibIuhWrappingStack } from "@/shared/primitives";
import AlertIcon from "@mui/icons-material/WarningAmberOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScannerOutlined";
import UsersIcon from "@mui/icons-material/GroupsOutlined";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhAvatarUser from "@/shared/LibIuhAvatarUser";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import LibIuhLoadingOverlay from "@/shared/LibIuhLoadingOverlay";
import LibIuhSearchField from "@/shared/LibIuhSearchField";
import type { StaffActiveBorrowerSummary } from "@/lib/types";

const usersIconFontSizeOpacitySx = { fontSize: 48, opacity: 0.3 } as const;
const listFlexMaxHeightSx = { flex: 1, maxHeight: 420, overflowY: "auto", display: "flex", flexDirection: "column", gap: 1 } as const;
const typographyFontWeightFontSizeSx = { fontWeight: 700, fontSize: 13 } as const;
const typographyCaptionFontFamilyDisplaySx = { fontFamily: "monospace", display: "block", color: "text.secondary" } as const;
const stackAlignItemsMtSx = { alignItems: "center", mt: 0.3 } as const;
const chipHeightFontSizeSx = { height: 18, fontSize: 10 } as const;
const typographyCaptionTextAlignFlexShrinkSx = { textAlign: "right", flexShrink: 0 } as const;
const alertPySx = { py: 0.5 } as const;
const alertIconMrSx = { mr: 0.5 } as const;
const buttonOutlinedTextTransformFontWeightSx = { textTransform: "none", fontWeight: 600, borderRadius: 2 } as const;

export type BorrowerFilter = "all" | "overdue" | "active";

function formatDate(value?: string) {
  if (!value) return "-";
  return new Date(value).toLocaleDateString("vi-VN");
}

function borrowerName(borrower: StaffActiveBorrowerSummary) {
  return borrower.patron.full_name || borrower.patron.student_code || "Không rõ tên";
}

interface ReturnBorrowerListProps {
  filteredBorrowers: StaffActiveBorrowerSummary[];
  selectedStudentCode: string | null;
  onSelectBorrower: (code: string) => void;
  search: string;
  onSearchChange: (search: string) => void;
  filter: BorrowerFilter;
  filterCounts: Record<BorrowerFilter, number>;
  onFilterChange: (filter: BorrowerFilter) => void;
  loading: boolean;
  selectedBorrower: StaffActiveBorrowerSummary | null;
  onOpenScanner: () => void;
  onOpenOverdueGuide: () => void;
}

export default function ReturnBorrowerList({
  filteredBorrowers,
  selectedStudentCode,
  onSelectBorrower,
  search,
  onSearchChange,
  filter,
  filterCounts,
  onFilterChange,
  loading,
  selectedBorrower,
  onOpenScanner,
  onOpenOverdueGuide,
}: ReturnBorrowerListProps) {
  return (
    <LibIuhStack spacing={2}>
      <LibIuhDashboardCard>
        <LibIuhStack spacing={2}>
          <LibIuhFilterTabs
            value={filter}
            onChange={onFilterChange}
            label="Lọc tình trạng mượn sách"
            options={[
              { value: "all", label: "Tất cả", count: filterCounts.all },
              { value: "overdue", label: "Quá hạn", count: filterCounts.overdue, tone: "error" },
              { value: "active", label: "Đúng hạn", count: filterCounts.active, tone: "success" },
            ]}
          />
          <LibIuhSearchField
            value={search}
            onChange={onSearchChange}
            placeholder="Tìm theo MSSV hoặc tên..."
          />


        </LibIuhStack>
      </LibIuhDashboardCard>

      {loading ? (
        <LibIuhDashboardCard>
          <LibIuhLoadingOverlay loading message="Đang tải danh sách độc giả..." />
        </LibIuhDashboardCard>
      ) : filteredBorrowers.length === 0 ? (
        <LibIuhDashboardCard>
          <LibIuhEmptyState
            icon={<UsersIcon sx={usersIconFontSizeOpacitySx} />}
            title="Không tìm thấy độc giả phù hợp"
          />
        </LibIuhDashboardCard>
      ) : (
        <LibIuhList disablePadding sx={listFlexMaxHeightSx}>
          {filteredBorrowers.map((borrower) => {
            const selected = borrower.patron.student_code === selectedStudentCode;
            const hasOverdue = borrower.overdue_count > 0;
            return (
              <LibIuhPaper
                key={borrower.patron.id}
                variant="outlined"
                onClick={() => onSelectBorrower(borrower.patron.student_code)}
                sx={{
                  cursor: "pointer",
                  p: 1.5,
                  borderRadius: 2,
                  borderLeft: 4,
                  borderLeftColor: hasOverdue ? "error.main" : "success.main",
                  borderColor: selected ? "primary.main" : "divider",
                  bgcolor: selected ? "action.selected" : "background.paper",
                  transition: "all .15s",
                  "&:hover": { borderColor: "primary.light", transform: "translateY(-1px)", boxShadow: 1 },
                }}
              >
                <LibIuhCenteredStack direction="row" spacing={1.5}>
                  <LibIuhAvatarUser
                    user={borrower.patron}
                    name={borrowerName(borrower)}
                    role="patron"
                    size={36}
                  />
                  <LibIuhFlexibleBox>
                    <LibIuhTypography sx={typographyFontWeightFontSizeSx} noWrap>
                      {borrowerName(borrower)}
                    </LibIuhTypography>
                    <LibIuhTypography variant="caption" sx={typographyCaptionFontFamilyDisplaySx}>
                      {borrower.patron.student_code}
                    </LibIuhTypography>
                    <LibIuhStack direction="row" spacing={0.5} sx={stackAlignItemsMtSx}>
                      <LibIuhChip size="small" label={`${borrower.total_borrowed} sách`} sx={chipHeightFontSizeSx} />
                      {hasOverdue ? (
                        <LibIuhChip size="small" color="error" label={`${borrower.overdue_count} quá hạn`} sx={chipHeightFontSizeSx} />
                      ) : (
                        <LibIuhChip size="small" color="success" label="Tốt" sx={chipHeightFontSizeSx} />
                      )}
                    </LibIuhStack>
                  </LibIuhFlexibleBox>
                  <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionTextAlignFlexShrinkSx}>
                    {formatDate(borrower.nearest_due_at)}
                  </LibIuhTypography>
                </LibIuhCenteredStack>
              </LibIuhPaper>
            );
          })}
        </LibIuhList>
      )}

      {selectedBorrower ? (
        <LibIuhDashboardCard
          title={borrowerName(selectedBorrower)}
          subtitle={selectedBorrower.patron.student_code}
          actions={<LibIuhChip size="small" color="success" label="Đang mượn" icon={<CheckCircleIcon />} />}
        >
          <LibIuhStack spacing={2}>
            <LibIuhWrappingStack direction="row" spacing={1}>
              <LibIuhChip size="small" color="primary" label={`${selectedBorrower.total_borrowed} sách`} />
              {selectedBorrower.overdue_count > 0 ? (
                <LibIuhChip size="small" color="error" label={`${selectedBorrower.overdue_count} quá hạn`} />
              ) : null}
            </LibIuhWrappingStack>

            {selectedBorrower.overdue_count > 0 ? (
              <>
                <LibIuhAlert severity="error" sx={alertPySx}>
                  <AlertIcon fontSize="small" sx={alertIconMrSx} />
                  Có {selectedBorrower.overdue_count} cuốn sách quá hạn
                </LibIuhAlert>
                <LibIuhButton
                  variant="outlined"
                  size="small"
                  onClick={onOpenOverdueGuide}
                  sx={buttonOutlinedTextTransformFontWeightSx}
                >
                  Xem hướng dẫn xử lý
                </LibIuhButton>
              </>
            ) : null}

            <LibIuhButton
              variant="contained"
              size="large"
              fullWidth
              startIcon={<QrCodeScannerIcon />}
              onClick={onOpenScanner}
            >
              Quét mã vạch trả sách
            </LibIuhButton>
          </LibIuhStack>
        </LibIuhDashboardCard>
      ) : null}
    </LibIuhStack>
  );
}
