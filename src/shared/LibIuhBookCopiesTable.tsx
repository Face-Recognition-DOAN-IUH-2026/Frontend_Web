"use client";
import LibIuhMoreActions from "./LibIuhMoreActions";


import { LibIuhBox, LibIuhButton, LibIuhChip, LibIuhCircularProgress, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogTitle, LibIuhFormControl, LibIuhIconButton, LibIuhInputLabel, LibIuhMenuItem, LibIuhSelect, LibIuhStack, LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableContainer, LibIuhTableHead, LibIuhTableRow, LibIuhTextField, LibIuhTooltip, LibIuhTypography, LibIuhCenteredStack, LibIuhSemiboldTableCell } from "@/shared/primitives";
import React, { useState } from "react";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/EditOutlined";
import DeleteIcon from "@mui/icons-material/DeleteOutlineOutlined";
import QrCode2Icon from "@mui/icons-material/QrCode2";
import api, { getErrorMessage } from "@/lib/api-client";
import type { BookCopy } from "@/lib/types";
import {
  CONDITION_CODES,
  CONDITION_LABELS,
  getConditionColor,
  COPY_STATUS_CODES,
  COPY_STATUS_LABELS,
  getStatusColor,
  type CopyCondition,
  type CopyStatus,
} from "@/lib/constants/copy";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";

const boxDisplayJustifyContentSx = { display: "flex", justifyContent: "center", py: 4 } as const;
const boxPyTextAlignSx = { py: 3, textAlign: "center" } as const;
const qrCode2IconColorSx = { color: "text.secondary" } as const;
const typographyBody2FontFamilyFontWeightSx = { fontFamily: "monospace", fontWeight: 600 } as const;
const dialogTitleFontWeightSx = { fontWeight: 700 } as const;
const stackPtSx = { pt: 1 } as const;
const dialogActionsPxPySx = { px: 3, py: 2 } as const;

interface BookCopiesTableProps {
  bookId: string;
  isbn?: string;
  copies?: BookCopy[];
  loading?: boolean;
  onRefresh: () => void;
  renderHeader?: (actions: React.ReactNode) => React.ReactNode;
  showNotice: (
    severity: "success" | "error" | "warning" | "info",
    message: string
  ) => void;
}

export function LibIuhBookCopiesTable({
  bookId,
  isbn,
  copies: rawCopies = [],
  loading = false,
  onRefresh,
  renderHeader,
  showNotice,
}: BookCopiesTableProps) {
  const copies = Array.isArray(rawCopies)
    ? rawCopies
    : Array.isArray((rawCopies as any)?.items)
    ? (rawCopies as any).items
    : Array.isArray((rawCopies as any)?.data)
    ? (rawCopies as any).data
    : [];

  // Add modal state
  const [addOpen, setAddOpen] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const [addBarcode, setAddBarcode] = useState("");
  const [addCondition, setAddCondition] = useState<CopyCondition>("new");
  const [addStatus, setAddStatus] = useState<CopyStatus>("available");
  const [addShelf, setAddShelf] = useState("");

  // Edit modal state
  const [editCopy, setEditCopy] = useState<BookCopy | null>(null);
  const [editLoading, setEditLoading] = useState(false);
  const [editCondition, setEditCondition] = useState<CopyCondition>("good");
  const [editStatus, setEditStatus] = useState<CopyStatus>("available");
  const [editShelf, setEditShelf] = useState("");
  const [editNote, setEditNote] = useState("");

  // Delete modal state
  const [deleteCopy, setDeleteCopy] = useState<BookCopy | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleOpenAdd = () => {
    setAddBarcode("");
    setAddCondition("new");
    setAddStatus("available");
    setAddShelf("");
    setAddOpen(true);
  };

  const handleCreate = async () => {
    setAddLoading(true);
    try {
      await api.createBookCopy({
        book_id: bookId,
        barcode: addBarcode.trim() || undefined,
        condition: addCondition,
        status: addStatus,
        shelf_location: addShelf.trim() || undefined,
      });
      showNotice("success", "Thêm bản sao thành công");
      setAddOpen(false);
      onRefresh();
    } catch (err) {
      showNotice("error", getErrorMessage(err) || "Thêm bản sao thất bại");
    } finally {
      setAddLoading(false);
    }
  };

  const handleOpenEdit = (copy: BookCopy) => {
    setEditCopy(copy);
    setEditCondition((copy.condition as CopyCondition) || "good");
    setEditStatus((copy.status as CopyStatus) || "available");
    setEditShelf(copy.shelf_location || "");
    setEditNote("");
  };

  const handleUpdate = async () => {
    if (!editCopy) return;
    setEditLoading(true);
    try {
      await api.updateBookCopy(editCopy.id, {
        condition: editCondition,
        status: editStatus,
        shelf_location: editShelf.trim() || undefined,
        note: editNote.trim() || undefined,
      });
      showNotice("success", "Cập nhật bản sao thành công");
      setEditCopy(null);
      onRefresh();
    } catch (err) {
      showNotice("error", getErrorMessage(err) || "Cập nhật bản sao thất bại");
    } finally {
      setEditLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteCopy) return;
    setDeleteLoading(true);
    try {
      await api.deleteBookCopy(deleteCopy.id);
      showNotice("success", "Xóa bản sao thành công");
      setDeleteCopy(null);
      onRefresh();
    } catch (err) {
      showNotice("error", getErrorMessage(err) || "Xóa bản sao thất bại");
    } finally {
      setDeleteLoading(false);
    }
  };

  const cardAction = (
    <LibIuhButton variant="contained" color="primary" data-appearance="solid" size="small" startIcon={<AddIcon />} onClick={handleOpenAdd}
    >Th?m m?i bản sao</LibIuhButton>
  );

  return (
    <>
      {renderHeader?.(cardAction)}
    <LibIuhDashboardCard actions={renderHeader ? undefined : cardAction}>
      {loading ? (
        <LibIuhBox sx={boxDisplayJustifyContentSx}>
          <LibIuhCircularProgress size={32} />
        </LibIuhBox>
      ) : copies.length === 0 ? (
        <LibIuhBox sx={boxPyTextAlignSx}>
          <LibIuhTypography color="text.secondary">
            Chưa có bản sao nào. Hãy nhấn &quot;Thêm bản sao&quot; để tạo mã vạch quản lý.
          </LibIuhTypography>
        </LibIuhBox>
      ) : (
        <LibIuhTableContainer>
          <LibIuhTable size="small">
            <LibIuhTableHead>
              <LibIuhTableRow>
                <LibIuhSemiboldTableCell>Mã vạch</LibIuhSemiboldTableCell>
                <LibIuhSemiboldTableCell>Tình trạng</LibIuhSemiboldTableCell>
                <LibIuhSemiboldTableCell>Trạng thái</LibIuhSemiboldTableCell>
                <LibIuhSemiboldTableCell>Ngày nhập</LibIuhSemiboldTableCell>
                <LibIuhSemiboldTableCell>Vị trí kệ</LibIuhSemiboldTableCell>
                <LibIuhTableCell align="right" />
              </LibIuhTableRow>
            </LibIuhTableHead>
            <LibIuhTableBody>
              {copies.map((copy: BookCopy) => {
                const condition = (copy.condition as CopyCondition) || "new";
                const status = (copy.status as CopyStatus) || "available";
                const formattedDate = copy.imported_at
                  ? new Date(copy.imported_at).toLocaleDateString("vi-VN", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                    })
                  : "-";

                return (
                  <LibIuhTableRow key={copy.id} hover>
                    <LibIuhTableCell>
                      <LibIuhCenteredStack direction="row" spacing={1}>
                        <QrCode2Icon fontSize="small" sx={qrCode2IconColorSx} />
                        <LibIuhTypography
                          variant="body2"
                          sx={typographyBody2FontFamilyFontWeightSx}
                        >
                          {copy.barcode}
                        </LibIuhTypography>
                      </LibIuhCenteredStack>
                    </LibIuhTableCell>
                    <LibIuhTableCell>
                      <LibIuhChip
                        size="small"
                        label={CONDITION_LABELS[condition] || condition}
                        color={getConditionColor(condition)}
                        variant="outlined"
                      />
                    </LibIuhTableCell>
                    <LibIuhTableCell>
                      <LibIuhChip
                        size="small"
                        label={COPY_STATUS_LABELS[status] || status}
                        color={getStatusColor(status)}
                      />
                    </LibIuhTableCell>
                    <LibIuhTableCell>{formattedDate}</LibIuhTableCell>
                    <LibIuhTableCell>{copy.shelf_location || "-"}</LibIuhTableCell>
                    <LibIuhTableCell align="right">
                      <LibIuhMoreActions label={"Thao tác bản sao " + copy.barcode} actions={[
                        { key: "edit", label: "Chỉnh sửa thông tin", icon: <EditIcon />, onClick: () => handleOpenEdit(copy) },
                        { key: "delete", label: "Xóa", icon: <DeleteIcon />, danger: true, onClick: () => setDeleteCopy(copy) },
                      ]} />
                    </LibIuhTableCell>
                  </LibIuhTableRow>
                );
              })}
            </LibIuhTableBody>
          </LibIuhTable>
        </LibIuhTableContainer>
      )}

      {/* Add Copy Dialog */}
      <LibIuhDialog
        open={addOpen}
        onClose={() => !addLoading && setAddOpen(false)}
        maxWidth="xs"
        fullWidth
      >
        <LibIuhDialogTitle sx={dialogTitleFontWeightSx}>Thêm bản sao mới</LibIuhDialogTitle>
        <LibIuhDialogContent dividers>
          <LibIuhStack spacing={2} sx={stackPtSx}>
            <LibIuhTextField
              label="Mã vạch (Barcode)"
              placeholder={`VD: LIB-${isbn || "..."}-001`}
              helperText="Để trống để hệ thống tự động sinh theo mẫu LIB-<isbn>-<seq>"
              value={addBarcode}
              onChange={(e) => setAddBarcode(e.target.value)}
              fullWidth
            />
            <LibIuhFormControl fullWidth>
              <LibIuhInputLabel id="add-condition-label">Tình trạng sách</LibIuhInputLabel>
              <LibIuhSelect
                labelId="add-condition-label"
                label="Tình trạng sách"
                value={addCondition}
                onChange={(e) => setAddCondition(e.target.value as CopyCondition)}
              >
                {CONDITION_CODES.map((code) => (
                  <LibIuhMenuItem key={code} value={code}>
                    {CONDITION_LABELS[code]}
                  </LibIuhMenuItem>
                ))}
              </LibIuhSelect>
            </LibIuhFormControl>
            <LibIuhFormControl fullWidth>
              <LibIuhInputLabel id="add-status-label">Trạng thái mượn</LibIuhInputLabel>
              <LibIuhSelect
                labelId="add-status-label"
                label="Trạng thái mượn"
                value={addStatus}
                onChange={(e) => setAddStatus(e.target.value as CopyStatus)}
              >
                {COPY_STATUS_CODES.map((code) => (
                  <LibIuhMenuItem key={code} value={code}>
                    {COPY_STATUS_LABELS[code]}
                  </LibIuhMenuItem>
                ))}
              </LibIuhSelect>
            </LibIuhFormControl>
            <LibIuhTextField
              label="Vị trí kệ"
              placeholder="VD: Kệ A1-02"
              value={addShelf}
              onChange={(e) => setAddShelf(e.target.value)}
              fullWidth
            />
          </LibIuhStack>
        </LibIuhDialogContent>
        <LibIuhDialogActions sx={dialogActionsPxPySx}>
          <LibIuhButton onClick={() => setAddOpen(false)} disabled={addLoading}>
            Hủy
          </LibIuhButton>
          <LibIuhButton variant="contained" color="primary" data-appearance="solid" onClick={handleCreate} disabled={addLoading} startIcon={addLoading ? <LibIuhCircularProgress size={16} /> : null}
          >{addLoading ? "Đang thêm..." : "Thêm mới bản sao"}</LibIuhButton>
        </LibIuhDialogActions>
      </LibIuhDialog>

      {/* Edit Copy Dialog */}
      <LibIuhDialog
        open={Boolean(editCopy)}
        onClose={() => !editLoading && setEditCopy(null)}
        maxWidth="xs"
        fullWidth
      >
        <LibIuhDialogTitle sx={dialogTitleFontWeightSx}>Cập nhật bản sao</LibIuhDialogTitle>
        <LibIuhDialogContent dividers>
          <LibIuhStack spacing={2} sx={stackPtSx}>
            <LibIuhTextField
              label="Mã vạch (Barcode)"
              value={editCopy?.barcode || ""}
              disabled
              fullWidth
            />
            <LibIuhFormControl fullWidth>
              <LibIuhInputLabel id="edit-condition-label">Tình trạng sách</LibIuhInputLabel>
              <LibIuhSelect
                labelId="edit-condition-label"
                label="Tình trạng sách"
                value={editCondition}
                onChange={(e) => setEditCondition(e.target.value as CopyCondition)}
              >
                {CONDITION_CODES.map((code) => (
                  <LibIuhMenuItem key={code} value={code}>
                    {CONDITION_LABELS[code]}
                  </LibIuhMenuItem>
                ))}
              </LibIuhSelect>
            </LibIuhFormControl>
            <LibIuhFormControl fullWidth>
              <LibIuhInputLabel id="edit-status-label">Trạng thái mượn</LibIuhInputLabel>
              <LibIuhSelect
                labelId="edit-status-label"
                label="Trạng thái mượn"
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value as CopyStatus)}
              >
                {COPY_STATUS_CODES.map((code) => (
                  <LibIuhMenuItem key={code} value={code}>
                    {COPY_STATUS_LABELS[code]}
                  </LibIuhMenuItem>
                ))}
              </LibIuhSelect>
            </LibIuhFormControl>
            <LibIuhTextField
              label="Vị trí kệ"
              value={editShelf}
              onChange={(e) => setEditShelf(e.target.value)}
              fullWidth
            />
            <LibIuhTextField
              label="Lý do thay đổi (ghi chú lịch sử)"
              placeholder="VD: Kiểm tra định kỳ, phát hiện rách gáy..."
              value={editNote}
              onChange={(e) => setEditNote(e.target.value)}
              multiline
              rows={2}
              fullWidth
            />
          </LibIuhStack>
        </LibIuhDialogContent>
        <LibIuhDialogActions sx={dialogActionsPxPySx}>
          <LibIuhButton onClick={() => setEditCopy(null)} disabled={editLoading}>
            Hủy
          </LibIuhButton>
          <LibIuhButton
            variant="contained"
            onClick={handleUpdate}
            disabled={editLoading}
            startIcon={editLoading ? <LibIuhCircularProgress size={16} /> : null}
          >
            {editLoading ? "Đang lưu..." : "Lưu"}
          </LibIuhButton>
        </LibIuhDialogActions>
      </LibIuhDialog>

      {/* Delete Copy Dialog */}
      <LibIuhDialog
        open={Boolean(deleteCopy)}
        onClose={() => !deleteLoading && setDeleteCopy(null)}
        maxWidth="xs"
        fullWidth
      >
        <LibIuhDialogTitle sx={dialogTitleFontWeightSx}>Xác nhận xóa bản sao</LibIuhDialogTitle>
        <LibIuhDialogContent>
          <LibIuhTypography color="text.secondary">
            Bạn có chắc muốn xóa bản sao{" "}
            <strong>{deleteCopy?.barcode}</strong>? Thao tác này không thể hoàn tác.
          </LibIuhTypography>
        </LibIuhDialogContent>
        <LibIuhDialogActions sx={dialogActionsPxPySx}>
          <LibIuhButton onClick={() => setDeleteCopy(null)} disabled={deleteLoading}>
            Hủy
          </LibIuhButton>
          <LibIuhButton
            color="error"
            variant="contained"
            onClick={handleDelete}
            disabled={deleteLoading}
            startIcon={deleteLoading ? <LibIuhCircularProgress size={16} /> : null}
          >
            {deleteLoading ? "Đang xóa..." : "Xóa"}
          </LibIuhButton>
        </LibIuhDialogActions>
      </LibIuhDialog>
    </LibIuhDashboardCard>
    </>
  );
}
export default LibIuhBookCopiesTable;
