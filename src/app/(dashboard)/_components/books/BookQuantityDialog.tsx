"use client";


import { LibIuhAlert, LibIuhBox, LibIuhButton, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogTitle, LibIuhPaper, LibIuhStack, LibIuhTextField, LibIuhTypography, LibIuhCenteredStack, LibIuhBoldText } from "@/shared/primitives";
import React from "react";

import BookIcon from "@mui/icons-material/MenuBookOutlined";
import type { BookWithStats } from "@/lib/types";

const dialogTitleFontFamilyFontWeightSx = { fontFamily: "'Wix Madefor Display', sans-serif", fontWeight: 700 } as const;
const stackMtSx = { mt: 1 } as const;
const boxWidthHeightSx = { width: 48, height: 64, objectFit: "cover", borderRadius: 1 } as const;
const paperOutlinedWidthHeightSx = { width: 48, height: 64, display: "grid", placeItems: "center", borderRadius: 1 } as const;
const typographyCaptionFontFamilySx = { fontFamily: "'JetBrains Mono', monospace" } as const;
const boxLayoutSx = { display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: 1 } as const;
const typographyBody2DisplayWebkitLineClampSx = { display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" } as const;
const dialogActionsPSx = { p: 2 } as const;

export interface BookQuantityDialogProps {
  selectedBook: BookWithStats | null;
  onClose: () => void;
  editQuantity: number;
  setEditQuantity: (q: number) => void;
  quantityError: string;
  setQuantityError: (err: string) => void;
  onSave: () => void;
  savingQuantity: boolean;
}

export function BookQuantityDialog({
  selectedBook,
  onClose,
  editQuantity,
  setEditQuantity,
  quantityError,
  setQuantityError,
  onSave,
  savingQuantity,
}: BookQuantityDialogProps) {
  if (!selectedBook) return null;

  return (
    <LibIuhDialog open={!!selectedBook} onClose={onClose} fullWidth maxWidth="sm">
      <LibIuhDialogTitle sx={dialogTitleFontFamilyFontWeightSx}>
        Sửa số lượng sách
      </LibIuhDialogTitle>
      <LibIuhDialogContent>
        <LibIuhStack spacing={2} sx={stackMtSx}>
          <LibIuhCenteredStack direction="row" spacing={1.5}>
            {selectedBook.cover_url ? (
              <LibIuhBox
                component="img"
                src={selectedBook.cover_url}
                alt={selectedBook.title}
                sx={boxWidthHeightSx}
              />
            ) : (
              <LibIuhPaper
                variant="outlined"
                sx={paperOutlinedWidthHeightSx}
              >
                <BookIcon />
              </LibIuhPaper>
            )}
            <LibIuhBox>
              <LibIuhBoldText noWrap>
                {selectedBook.title}
              </LibIuhBoldText>
              <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontFamilySx}>
                ISBN: {selectedBook.isbn}
              </LibIuhTypography>
            </LibIuhBox>
          </LibIuhCenteredStack>
          <LibIuhBox sx={boxLayoutSx}>
            <LibIuhAlert severity="info">Tổng: {selectedBook.total_copies}</LibIuhAlert>
            <LibIuhAlert severity="success">Sẵn sàng: {selectedBook.available_copies}</LibIuhAlert>
            <LibIuhAlert severity="warning">Đang mượn: {selectedBook.total_copies - selectedBook.available_copies}</LibIuhAlert>
          </LibIuhBox>
          {selectedBook.publisher ? (
            <LibIuhTypography variant="body2">
              <strong>NXB:</strong> {selectedBook.publisher}
            </LibIuhTypography>
          ) : null}
          {selectedBook.published_date ? (
            <LibIuhTypography variant="body2">
              <strong>Năm XB:</strong> {selectedBook.published_date}
            </LibIuhTypography>
          ) : null}
          {selectedBook.categories ? (
            <LibIuhTypography variant="body2">
              <strong>Thể loại:</strong> {selectedBook.categories}
            </LibIuhTypography>
          ) : null}
          {selectedBook.page_count ? (
            <LibIuhTypography variant="body2">
              <strong>Số trang:</strong> {selectedBook.page_count}
            </LibIuhTypography>
          ) : null}
          {selectedBook.average_rating ? (
            <LibIuhTypography variant="body2">
              <strong>Đánh giá:</strong> {selectedBook.average_rating}/5
            </LibIuhTypography>
          ) : null}
          {selectedBook.language ? (
            <LibIuhTypography variant="body2">
              <strong>Ngôn ngữ:</strong> {selectedBook.language}
            </LibIuhTypography>
          ) : null}
          {selectedBook.description ? (
            <LibIuhTypography
              variant="body2"
              color="text.secondary"
              sx={typographyBody2DisplayWebkitLineClampSx}
            >
              {selectedBook.description}
            </LibIuhTypography>
          ) : null}
          <LibIuhTextField
            label="Số lượng mới"
            type="number"
            value={editQuantity}
            onChange={(event) => {
              setEditQuantity(Number(event.target.value) || 0);
              setQuantityError("");
            }}
            error={!!quantityError}
            helperText={quantityError || "Số lượng không được nhỏ hơn số bản đang mượn"}
            fullWidth
            slotProps={{ htmlInput: { min: 1 } }}
          />
        </LibIuhStack>
      </LibIuhDialogContent>
      <LibIuhDialogActions sx={dialogActionsPSx}>
        <LibIuhButton onClick={onClose}>
          Hủy
        </LibIuhButton>
        <LibIuhButton
          variant="contained"
          onClick={onSave}
          disabled={savingQuantity}
        >
          {savingQuantity ? "Đang lưu..." : "Lưu thay đổi"}
        </LibIuhButton>
      </LibIuhDialogActions>
    </LibIuhDialog>
  );
}
