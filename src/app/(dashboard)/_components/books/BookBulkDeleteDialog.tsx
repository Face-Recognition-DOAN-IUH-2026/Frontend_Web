"use client";


import { LibIuhAlert, LibIuhBox, LibIuhButton, LibIuhCircularProgress, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogTitle, LibIuhStack, LibIuhTextField, LibIuhTypography } from "@/shared/primitives";
import React from "react";

import AlertIcon from "@mui/icons-material/WarningAmberOutlined";
import LockIcon from "@mui/icons-material/LockOutlined";
import DeleteIcon from "@mui/icons-material/DeleteOutlineOutlined";
import type { BookWithStats } from "@/lib/types";

const dialogTitleLayoutSx = { display: "flex", alignItems: "center", gap: 1, fontFamily: "'Wix Madefor Display', sans-serif" } as const;
const alertIconColorSx = { color: "warning.main" } as const;
const stackMtSx = { mt: 1 } as const;
const boxMaxHeightOverflowSx = { maxHeight: 200, overflow: "auto", p: 1, bgcolor: "grey.900", borderRadius: 1 } as const;
const stackPyAlignItemsSx = { py: 0.5, alignItems: "center" } as const;
const lockIconColorSx = { color: "error.main" } as const;
const typographyBody2FontFamilyColorSx = { fontFamily: "'JetBrains Mono', monospace", color: "text.secondary", minWidth: 120 } as const;
const typographyBody2FontWeightFlexSx = { fontWeight: 600, flex: 1 } as const;
const dialogActionsPSx = { p: 2 } as const;

export interface BookBulkDeleteDialogProps {
  open: boolean;
  onClose: () => void;
  selectedIds: Set<string>;
  displayBooks: BookWithStats[];
  deleteInput: string;
  setDeleteInput: (val: string) => void;
  deleteConfirmed: boolean;
  deleting: boolean;
  onDelete: () => void;
}

export function BookBulkDeleteDialog({
  open,
  onClose,
  selectedIds,
  displayBooks,
  deleteInput,
  setDeleteInput,
  deleteConfirmed,
  deleting,
  onDelete,
}: BookBulkDeleteDialogProps) {
  const selectedBooks = displayBooks.filter((b) => selectedIds.has(b.id));
  const hasBorrowed = selectedBooks.some((b) => b.total_copies - b.available_copies > 0);

  return (
    <LibIuhDialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <LibIuhDialogTitle sx={dialogTitleLayoutSx}>
        <AlertIcon sx={alertIconColorSx} />
        Xóa {selectedIds.size} cuốn sách?
      </LibIuhDialogTitle>
      <LibIuhDialogContent>
        <LibIuhStack spacing={2} sx={stackMtSx}>
          <LibIuhTypography variant="body2" color="text.secondary">
            Sách sẽ bị xóa vĩnh viễn cùng tất cả bản sao:
          </LibIuhTypography>
          <LibIuhBox sx={boxMaxHeightOverflowSx}>
            {selectedBooks.map((book) => (
              <LibIuhStack key={book.id} direction="row" spacing={1} sx={stackPyAlignItemsSx}>
                {book.total_copies - book.available_copies > 0 ? (
                  <LockIcon fontSize="small" sx={lockIconColorSx} />
                ) : null}
                <LibIuhTypography variant="body2" sx={typographyBody2FontFamilyColorSx}>
                  {book.isbn}
                </LibIuhTypography>
                <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFlexSx} noWrap>
                  {book.title}
                </LibIuhTypography>
                <LibIuhTypography variant="caption" color="text.secondary">
                  {book.total_copies} bản
                </LibIuhTypography>
              </LibIuhStack>
            ))}
          </LibIuhBox>
          {hasBorrowed ? (
            <LibIuhAlert severity="error">
              Một số sách đang được mượn và sẽ không thể xóa. Hệ thống sẽ bỏ qua chúng.
            </LibIuhAlert>
          ) : null}
          <LibIuhTextField
            label='Nhập "XÓA" để xác nhận'
            value={deleteInput}
            onChange={(e) => setDeleteInput(e.target.value)}
            fullWidth
            size="small"
            autoFocus
          />
        </LibIuhStack>
      </LibIuhDialogContent>
      <LibIuhDialogActions sx={dialogActionsPSx}>
        <LibIuhButton onClick={onClose}>
          Hủy
        </LibIuhButton>
        <LibIuhButton
          variant="contained"
          color="error"
          disabled={!deleteConfirmed || deleting}
          onClick={onDelete}
          startIcon={deleting ? <LibIuhCircularProgress size={16} /> : <DeleteIcon />}
        >
          {deleting ? "Đang xóa..." : "Xóa vĩnh viễn"}
        </LibIuhButton>
      </LibIuhDialogActions>
    </LibIuhDialog>
  );
}
