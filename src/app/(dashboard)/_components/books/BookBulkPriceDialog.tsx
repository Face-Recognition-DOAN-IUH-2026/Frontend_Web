"use client";


import { LibIuhAlert, LibIuhBox, LibIuhButton, LibIuhCircularProgress, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogTitle, LibIuhInputAdornment, LibIuhStack, LibIuhTextField, LibIuhTypography, LibIuhSemiboldText, LibIuhSemiboldChip } from "@/shared/primitives";
import React, { useState, useEffect } from "react";

import PaidOutlinedIcon from "@mui/icons-material/PaidOutlined";
import SellOutlinedIcon from "@mui/icons-material/SellOutlined";
import type { BookWithStats } from "@/lib/types";
import api, { getErrorMessage } from "@/lib/api-client";

const dialogTitleLayoutSx = { display: "flex", alignItems: "center", gap: 1, fontFamily: "'Wix Madefor Display', sans-serif" } as const;
const paidOutlinedIconColorSx = { color: "primary.main" } as const;
const stackMtSx = { mt: 1 } as const;
const boxMaxHeightOverflowSx = { maxHeight: 150, overflow: "auto", p: 1.5, bgcolor: "action.hover", borderRadius: 1 } as const;
const stackPyAlignItemsSx = { py: 0.5, alignItems: "center" } as const;
const sellOutlinedIconColorFontSizeSx = { color: "text.secondary", fontSize: 16 } as const;
const typographyBody2FontFamilyColorSx = { fontFamily: "'JetBrains Mono', monospace", color: "text.secondary", minWidth: 120 } as const;
const typographyBody2FontWeightFlexSx = { fontWeight: 600, flex: 1 } as const;
const typographyCaptionDisplayMtSx = { display: "block", mt: 0.5, textAlign: "center" } as const;
const stackFlexWrapGapSx = { flexWrap: "wrap", gap: 1 } as const;
const dialogActionsPSx = { p: 2 } as const;

export interface BookBulkPriceDialogProps {
  open: boolean;
  onClose: () => void;
  selectedIds: Set<string>;
  displayBooks: BookWithStats[];
  onSuccess: () => void;
  showNotice: (severity: "success" | "error" | "warning" | "info", message: string) => void;
}

const PRESET_PRICES = [50000, 80000, 100000, 120000, 150000, 200000];

export function BookBulkPriceDialog({
  open,
  onClose,
  selectedIds,
  displayBooks,
  onSuccess,
  showNotice,
}: BookBulkPriceDialogProps) {
  const [priceInput, setPriceInput] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedBooks = displayBooks.filter((b) => selectedIds.has(b.id));

  // Reset form khi mở dialog
  useEffect(() => {
    if (open) {
      if (selectedBooks.length === 1 && selectedBooks[0].price != null) {
        setPriceInput(String(Math.round(Number(selectedBooks[0].price))));
      } else {
        setPriceInput("");
      }
      setError(null);
      setLoading(false);
    }
  }, [open, selectedBooks.length]);

  const numPrice = Number(priceInput.replace(/\D/g, ""));

  const handlePriceChange = (val: string) => {
    const raw = val.replace(/\D/g, "");
    setPriceInput(raw);
    if (error) setError(null);
  };

  const handleSave = async () => {
    if (!priceInput || isNaN(numPrice) || numPrice <= 0) {
      setError("Vui lòng nhập giá sách hợp lệ lớn hơn 0 đ");
      return;
    }
    if (selectedIds.size === 0) {
      setError("Chưa chọn cuốn sách nào");
      return;
    }

    setLoading(true);
    try {
      const bookIds = Array.from(selectedIds);
      const res = await api.bulkUpdateBookPrices(bookIds, numPrice);
      showNotice(
        "success",
        `Đã cập nhật đơn giá ${numPrice.toLocaleString("vi-VN")} đ cho ${res.updated || bookIds.length} cuốn sách`
      );
      onSuccess();
      onClose();
    } catch (err) {
      setError(getErrorMessage(err) || "Không thể cập nhật giá sách");
    } finally {
      setLoading(false);
    }
  };

  return (
    <LibIuhDialog open={open} onClose={loading ? undefined : onClose} maxWidth="sm" fullWidth>
      <LibIuhDialogTitle sx={dialogTitleLayoutSx}>
        <PaidOutlinedIcon sx={paidOutlinedIconColorSx} />
        {selectedIds.size === 1
          ? `Cập nhật đơn giá: ${selectedBooks[0]?.title || "1 cuốn sách"}`
          : `Sửa giá hàng loạt cho ${selectedIds.size} cuốn sách`}
      </LibIuhDialogTitle>
      <LibIuhDialogContent>
        <LibIuhStack spacing={2.5} sx={stackMtSx}>
          <LibIuhTypography variant="body2" color="text.secondary">
            Đơn giá này được dùng để quản lý giá trị tài sản thư viện và tự động tính phí bồi thường khi bạn đọc làm mất hoặc hư hỏng sách.
          </LibIuhTypography>

          {/* Danh sách sách đang chọn */}
          <LibIuhBox sx={boxMaxHeightOverflowSx}>
            {selectedBooks.slice(0, 5).map((book) => (
              <LibIuhStack key={book.id} direction="row" spacing={1} sx={stackPyAlignItemsSx}>
                <SellOutlinedIcon fontSize="small" sx={sellOutlinedIconColorFontSizeSx} />
                <LibIuhTypography
                  variant="body2"
                  sx={typographyBody2FontFamilyColorSx}
                >
                  {book.isbn}
                </LibIuhTypography>
                <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFlexSx} noWrap>
                  {book.title}
                </LibIuhTypography>
                <LibIuhSemiboldText variant="caption" color="primary.main">
                  {book.price != null && Number(book.price) > 0
                    ? `${Number(book.price).toLocaleString("vi-VN")} đ`
                    : "Chưa có giá"}
                </LibIuhSemiboldText>
              </LibIuhStack>
            ))}
            {selectedBooks.length > 5 && (
              <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionDisplayMtSx}>
                ... và {selectedBooks.length - 5} cuốn sách khác
              </LibIuhTypography>
            )}
          </LibIuhBox>

          {/* Ô nhập giá */}
          <LibIuhTextField
            label="Đơn giá mới (VNĐ)"
            value={priceInput ? Number(priceInput).toLocaleString("vi-VN") : ""}
            onChange={(e) => handlePriceChange(e.target.value)}
            fullWidth
            size="small"
            autoFocus
            error={Boolean(error)}
            helperText={error || "Ví dụ: 120.000 đ"}
            slotProps={{
              input: {
                endAdornment: <LibIuhInputAdornment position="end">VNĐ</LibIuhInputAdornment>,
              },
            }}
          />

          {/* Gợi ý mức giá phổ biến */}
          <LibIuhStack spacing={1}>
            <LibIuhSemiboldText variant="caption" color="text.secondary">
              Gợi ý mức giá thông dụng:
            </LibIuhSemiboldText>
            <LibIuhStack direction="row" spacing={1} sx={stackFlexWrapGapSx}>
              {PRESET_PRICES.map((p) => (
                <LibIuhSemiboldChip
                  key={p}
                  label={`${p.toLocaleString("vi-VN")} đ`}
                  clickable
                  variant={numPrice === p ? "filled" : "outlined"}
                  color={numPrice === p ? "primary" : "default"}
                  size="small"
                  onClick={() => handlePriceChange(String(p))}
                />
              ))}
            </LibIuhStack>
          </LibIuhStack>

          {error && <LibIuhAlert severity="error">{error}</LibIuhAlert>}
        </LibIuhStack>
      </LibIuhDialogContent>
      <LibIuhDialogActions sx={dialogActionsPSx}>
        <LibIuhButton onClick={onClose} disabled={loading}>
          Hủy
        </LibIuhButton>
        <LibIuhButton
          variant="contained"
          color="primary"
          disabled={loading || !numPrice || numPrice <= 0}
          onClick={handleSave}
          startIcon={loading ? <LibIuhCircularProgress size={16} color="inherit" /> : <PaidOutlinedIcon />}
        >
          {loading ? "Đang cập nhật..." : `Áp dụng ${numPrice > 0 ? `${numPrice.toLocaleString("vi-VN")} đ` : ""}`}
        </LibIuhButton>
      </LibIuhDialogActions>
    </LibIuhDialog>
  );
}
