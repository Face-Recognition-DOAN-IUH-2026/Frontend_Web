"use client";



import type { ReturnActiveBorrowsProps } from "@/interface/Ireturn";
import type { BorrowRecord, StaffActiveBorrowerSummary, StaffPatronActiveBorrowsResponse } from "@/interface/Iborrow";
import { LibIuhAlert, LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhPaper, LibIuhStack, LibIuhTooltip, LibIuhTypography, LibIuhStartAlignedStack, LibIuhCompactChip, LibIuhBoldChip } from "@/shared/primitives";
import BookIcon from "@mui/icons-material/MenuBookOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import UsersIcon from "@mui/icons-material/GroupsOutlined";
import WarningAmberIcon from "@mui/icons-material/WarningAmberOutlined";
import { usePermission, getPermissionDeniedReason } from "@/lib/permission-context";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import LibIuhLoadingOverlay from "@/shared/LibIuhLoadingOverlay";
import {
  CONDITION_LABELS,
  COPY_STATUS_LABELS,
  getConditionColor,
  getStatusColor,
  CopyCondition,
  CopyStatus,
} from "@/lib/constants/copy";

const usersIconFontSizeOpacitySx = { fontSize: 64, opacity: 0.3 } as const;
const checkCircleIconFontSizeColorSx = { fontSize: 56, color: "success.main" } as const;
const boxWidthHeightSx = { width: 44, height: 62, objectFit: "cover", borderRadius: 1, flexShrink: 0 } as const;
const avatarRoundedWidthHeightSx = { width: 44, height: 62, bgcolor: "action.hover", color: "text.secondary", flexShrink: 0 } as const;
const stackFlexMinWidthSx = { flex: 1, minWidth: 0 } as const;
const typographyBody2FontWeightFontSizeSx = { fontWeight: 700, fontSize: 14 } as const;
const stackAlignItemsFlexWrapSx = { alignItems: "center", flexWrap: "wrap", gap: 0.5 } as const;
const typographyCaptionFontFamilyColorSx = { fontFamily: "JetBrains Mono, monospace", color: "primary.main", fontWeight: 600 } as const;
const buttonContainedFlexShrinkAlignSelfSx = { flexShrink: 0, alignSelf: "center", textTransform: "none", fontWeight: 700 } as const;

function isOverdue(record: BorrowRecord) {
  return new Date(record.due_at) < new Date();
}

function daysUntil(value: string) {
  const today = new Date();
  const due = new Date(value);
  today.setHours(0, 0, 0, 0);
  due.setHours(0, 0, 0, 0);
  return Math.ceil((due.getTime() - today.getTime()) / 86400000);
}

function formatDate(value?: string) {
  if (!value) return "-";
  return new Date(value).toLocaleDateString("vi-VN");
}

function dueChip(record: BorrowRecord) {
  const left = daysUntil(record.due_at);
  if (left < 0) return <LibIuhCompactChip size="small" color="error" label={`Quá hạn ${Math.abs(left)} ngày`} />;
  if (left <= 2) return <LibIuhCompactChip size="small" color="warning" label="Sắp đến hạn" />;
  return <LibIuhCompactChip size="small" color="success" label="Đúng hạn" />;
}

export default function ReturnActiveBorrows({
  selectedBorrower,
  detail,
  detailError,
  loadingDetail,
  returningId,
  onConfirmReturn,
}: ReturnActiveBorrowsProps) {
  const { can } = usePermission();
  const canUpdateBorrow = can("borrows", "update");

  if (!selectedBorrower) {
    return (
      <LibIuhDashboardCard>
        <LibIuhEmptyState
          icon={<UsersIcon sx={usersIconFontSizeOpacitySx} />}
          title="Chọn độc giả để xem sách cần trả"
          description="Chọn một độc giả từ danh sách bên trái để kiểm tra danh sách sách đang mượn"
        />
      </LibIuhDashboardCard>
    );
  }

  return (
    <LibIuhDashboardCard
      title="Sách cần trả"
      actions={detail ? <LibIuhBoldChip size="small" label={`${detail.total} cuốn`} /> : null}
    >
      {loadingDetail ? (
        <LibIuhLoadingOverlay loading message="Đang tải danh sách sách..." />
      ) : detailError || !detail ? (
        <LibIuhEmptyState
          icon={<WarningAmberIcon sx={{ fontSize: 56, color: "warning.main" }} />}
          title="Không thể tải danh sách sách đang mượn"
          description={detailError || "Đã xảy ra lỗi khi tải thông tin mượn sách của độc giả."}
        />
      ) : detail.records.length === 0 ? (
        <LibIuhEmptyState
          icon={<CheckCircleIcon sx={checkCircleIconFontSizeColorSx} />}
          title="Độc giả đã trả hết sách"
          description="Hiện tại độc giả này không còn cuốn sách nào đang mượn."
        />
      ) : (
        <LibIuhStack spacing={1.5}>
          {detail.inside === false ? (
            <LibIuhAlert severity="warning">
              Độc giả hiện chưa quét vào cổng thư viện.
            </LibIuhAlert>
          ) : null}
          {detail.records.map((record) => (
            <LibIuhPaper
              key={record.id}
              variant="outlined"
              sx={{
                p: 1.5,
                borderRadius: 2,
                borderLeft: isOverdue(record) ? 4 : 1,
                borderLeftColor: isOverdue(record) ? "error.main" : "divider",
                bgcolor: "background.paper",
              }}
            >
              <LibIuhStartAlignedStack direction="row" spacing={1.5}>
                {record.book?.cover_url ? (
                  <LibIuhBox
                    component="img"
                    src={record.book.cover_url}
                    alt={record.book.title}
                    sx={boxWidthHeightSx}
                  />
                ) : (
                  <LibIuhAvatar variant="rounded" sx={avatarRoundedWidthHeightSx}>
                    <BookIcon />
                  </LibIuhAvatar>
                )}
                <LibIuhStack spacing={0.4} sx={stackFlexMinWidthSx}>
                  <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFontSizeSx} noWrap>
                    {record.book?.title || record.book_id}
                  </LibIuhTypography>
                  <LibIuhTypography variant="caption" color="text.secondary" noWrap>
                    {record.book?.author || "Chưa rõ tác giả"}
                  </LibIuhTypography>
                  <LibIuhStack direction="row" spacing={1} sx={stackAlignItemsFlexWrapSx}>
                    <LibIuhTypography variant="caption" sx={typographyCaptionFontFamilyColorSx}>
                      {record.book?.isbn}
                    </LibIuhTypography>
                    {dueChip(record)}
                    {record.copy?.condition && (
                      <LibIuhCompactChip
                        size="small"
                        color={getConditionColor(record.copy.condition)}
                        label={CONDITION_LABELS[record.copy.condition as CopyCondition] || record.copy.condition}
                      />
                    )}
                    {record.copy?.status && (
                      <LibIuhCompactChip
                        size="small"
                        color={getStatusColor(record.copy.status)}
                        label={COPY_STATUS_LABELS[record.copy.status as CopyStatus] || record.copy.status}
                      />
                    )}
                  </LibIuhStack>
                  <LibIuhTypography variant="caption" color="text.secondary">
                    {record.copy?.barcode ? `Mã: ${record.copy.barcode} | ` : ""}Mượn: {formatDate(record.borrow_at)} | Hạn: {formatDate(record.due_at)}
                  </LibIuhTypography>
                </LibIuhStack>
                <LibIuhTooltip title={!canUpdateBorrow ? getPermissionDeniedReason("borrows", "update") : ""}>
                  <span>
                    <LibIuhButton
                      size="small"
                      variant="contained"
                      color="success"
                      startIcon={<CheckCircleIcon />}
                      disabled={!!returningId || !canUpdateBorrow}
                      onClick={() => {
                        if (!canUpdateBorrow) return;
                        onConfirmReturn(record);
                      }}
                      sx={buttonContainedFlexShrinkAlignSelfSx}
                    >
                      Trả
                    </LibIuhButton>
                  </span>
                </LibIuhTooltip>
              </LibIuhStartAlignedStack>
            </LibIuhPaper>
          ))}
        </LibIuhStack>
      )}
    </LibIuhDashboardCard>
  );
}
