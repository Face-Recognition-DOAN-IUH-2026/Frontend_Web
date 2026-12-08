"use client";

import type { DataTableColumn } from "@/interface/Itable";
import type { PatronPublic } from "@/interface/Ipatrons";
import type { PatronListViewProps } from "@/interface/Ipatrons";
import { LibIuhBox, LibIuhChip, LibIuhTypography, LibIuhCenteredStack, LibIuhSemiboldText, LibIuhMonospaceText, LibIuhStartAlignedStack } from "@/shared/primitives";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import FaceIcon from "@mui/icons-material/FaceRetouchingNaturalOutlined";
import LibIuhDataTable from "@/shared/LibIuhDataTable";
import LibIuhAvatarUser from "@/shared/LibIuhAvatarUser";
import { statusLabel, statusColor } from "@/lib/utils";
import { usePermission } from "@/lib/permission-context";

const typographyBody2FontWeightColorSx = { fontWeight: 700, color: "text.primary" } as const;
const typographyCaptionFontFamilyDisplaySx = { fontFamily: "monospace", display: "block" } as const;
const typographyCaptionDisplayColorSx = { display: "block", color: "text.primary", fontWeight: 500 } as const;
const chipOutlinedFontWeightFontSizeSx = { fontWeight: 700, fontSize: "0.7rem", height: 24 } as const;
const faceIconFontSizeSx = { fontSize: "14px !important" } as const;
const chipOutlinedFontWeightFontSizeSx2 = {
  fontWeight: 600,
  fontSize: "0.7rem",
  height: 24,
  color: "text.secondary",
  borderColor: "divider",
} as const;
const typographyCaptionFontWeightColorSx = { fontWeight: 700, color: "error.main" } as const;
const chipHeightFontSizeSx = { height: 18, fontSize: "0.65rem", fontWeight: 700 } as const;
const typographyCaptionFontWeightColorSx2 = { fontWeight: 700, color: "warning.main" } as const;
const typographyBody2FontSizeFontWeightSx = { fontSize: "0.82rem", fontWeight: 500 } as const;

export default function PatronListView({ patrons, onEdit, onRenew, onSuspendCard, onUnlockCard, onDelete, onRestore }: PatronListViewProps) {
  const router = useRouter();
  const { can } = usePermission();
  const canUpdate = can("patrons", "update");
  const canDelete = can("patrons", "delete");
  const canApproveOrUpdate = can("patrons", "approve") || can("patrons", "update");

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Tự động đưa về trang đầu tiên nếu danh sách thay đổi và trang hiện tại vượt quá số lượng
  useEffect(() => {
    if (page > 0 && page * rowsPerPage >= patrons.length) {
      setPage(0);
    }
  }, [patrons.length, page, rowsPerPage]);

  const columns: DataTableColumn<PatronPublic>[] = [
    {
      key: "full_name",
      label: "Độc giả",
      sortable: true,
      render: (_, row) => (
        <LibIuhCenteredStack direction="row" spacing={1.5}>
          <LibIuhAvatarUser user={row} role="patron" size={38} />
          <LibIuhBox>
            <LibIuhTypography variant="body2" sx={typographyBody2FontWeightColorSx}>
              {row.full_name}
            </LibIuhTypography>
            <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontFamilyDisplaySx}>
              {row.student_code}
            </LibIuhTypography>
          </LibIuhBox>
        </LibIuhCenteredStack>
      ),
    },
    {
      key: "class_name",
      label: "Lớp & Khóa",
      sortable: true,
      render: (_, row) => (
        <LibIuhBox>
          <LibIuhSemiboldText variant="body2">
            {row.class_name || "—"}
          </LibIuhSemiboldText>
          {row.course ? (
            <LibIuhTypography variant="caption" color="text.secondary">
              {row.course}
            </LibIuhTypography>
          ) : null}
        </LibIuhBox>
      ),
    },
    {
      key: "contact",
      label: "Liên hệ",
      render: (_, row) => (
        <LibIuhBox>
          <LibIuhTypography variant="caption" sx={typographyCaptionDisplayColorSx}>
            {row.email || "—"}
          </LibIuhTypography>
          {row.phone ? (
            <LibIuhMonospaceText variant="caption" color="text.secondary">
              {row.phone}
            </LibIuhMonospaceText>
          ) : null}
        </LibIuhBox>
      ),
    },
    {
      key: "has_face",
      label: "Khuôn mặt",
      sortable: true,
      render: (_, row) =>
        row.has_face ? (
          <LibIuhChip
            size="small"
            icon={<FaceIcon sx={faceIconFontSizeSx} />}
            label="Đã đăng ký"
            color="success"
            variant="outlined"
            sx={chipOutlinedFontWeightFontSizeSx}
          />
        ) : (
          <LibIuhChip
            size="small"
            label="Chưa có"
            variant="outlined"
            sx={chipOutlinedFontWeightFontSizeSx2}
          />
        ),
    },
    {
      key: "membership_expiry",
      label: "Hạn thẻ",
      sortable: true,
      render: (_, row) => {
        if (!row.membership_expiry) return "—";
        const expDate = new Date(row.membership_expiry);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        expDate.setHours(0, 0, 0, 0);
        const diffDays = Math.ceil((expDate.getTime() - today.getTime()) / 86400000);
        const isExp = diffDays < 0;
        const isExpiringSoon = !isExp && diffDays <= 30;
        const formattedDate = expDate.toLocaleDateString("vi-VN");

        if (isExp) {
          return (
            <LibIuhStartAlignedStack spacing={0.25}>
              <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx}>
                {formattedDate}
              </LibIuhTypography>
              <LibIuhChip
                size="small"
                label={`Hết hạn ${Math.abs(diffDays)} ngày`}
                color="error"
                sx={chipHeightFontSizeSx}
              />
            </LibIuhStartAlignedStack>
          );
        }
        if (isExpiringSoon) {
          return (
            <LibIuhStartAlignedStack spacing={0.25}>
              <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx2}>
                {formattedDate}
              </LibIuhTypography>
              <LibIuhChip
                size="small"
                label={`Còn ${diffDays} ngày`}
                color="warning"
                sx={chipHeightFontSizeSx}
              />
            </LibIuhStartAlignedStack>
          );
        }
        return (
          <LibIuhTypography variant="body2" sx={typographyBody2FontSizeFontWeightSx}>
            {formattedDate}
          </LibIuhTypography>
        );
      },
    },
    {
      key: "status",
      label: "Trạng thái",
      render: (_, row) => (
        <LibIuhChip
          label={statusLabel(row.status)}
          color={statusColor(row.status)}
          size="small"
          variant="filled"
          sx={chipOutlinedFontWeightFontSizeSx}
        />
      ),
    },
  ];

  return (
    <LibIuhDataTable<PatronPublic>
      columns={columns}
      rowActions={row => [
        { key: "view", label: "Xem chi tiết", onClick: () => router.push("/patrons/" + row.id) },
        ...(row.status === "deleted" ? [
          { key: "restore", label: "Khôi phục", disabled: !canUpdate, onClick: () => onRestore(row) },
        ] : [
          { key: "edit", label: "Chỉnh sửa thông tin", disabled: !canUpdate, onClick: () => onEdit(row) },
          { key: "renew", label: "Gia hạn thẻ", disabled: !canApproveOrUpdate, onClick: () => onRenew(row) },
          ...(row.status === "suspended" ? [
            { key: "unlock-card", label: "Mở khóa thẻ", disabled: !canUpdate, onClick: () => onUnlockCard(row) },
          ] : [
            { key: "suspend-card", label: "Khóa thẻ", danger: true, disabled: !canDelete, onClick: () => onSuspendCard(row) },
          ]),
        ]),
        { key: "delete", label: "Xóa", danger: true, disabled: !canDelete, onClick: () => onDelete(row) },
      ]}
      rows={patrons}
      getRowId={(row) => row.id}
      onRowClick={(row) => router.push(`/patrons/${row.id}`)}
      emptyTitle="Không tìm thấy độc giả nào"
      page={page}
      rowsPerPage={rowsPerPage}
      totalCount={patrons.length}
      onPageChange={setPage}
      onRowsPerPageChange={(ps) => {
        setRowsPerPage(ps);
        setPage(0);
      }}
    />
  );
}
