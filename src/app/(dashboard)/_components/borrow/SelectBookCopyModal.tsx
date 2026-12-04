"use client";


import { LibIuhAlert, LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhChip, LibIuhCircularProgress, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogTitle, LibIuhDivider, LibIuhIconButton, LibIuhInputAdornment, LibIuhStack, LibIuhTextField, LibIuhTypography, LibIuhSpacedStack, LibIuhCenteredStack, LibIuhStartAlignedStack, LibIuhBoldText, LibIuhCompactChip } from "@/shared/primitives";
import React, { useState, useEffect, useRef, useMemo } from "react";

import CloseIcon from "@mui/icons-material/Close";
import CheckCircleIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import BookmarkIcon from "@mui/icons-material/BookmarkBorderOutlined";
import BookIcon from "@mui/icons-material/MenuBookOutlined";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutlineOutlined";
import api, { getErrorMessage } from "@/lib/api-client";
import type { BookWithStats, BookCopyData } from "@/lib/types";

const dialogTitlePbSx = { pb: 1 } as const;
const typographyH6FontWeightFontSizeSx = { fontWeight: 700, fontSize: "1.1rem" } as const;
const dialogContentPSx = { p: 2.5 } as const;
const stackAlignItemsPySx = { alignItems: "center", py: 5 } as const;
const boxWidthHeightSx = {
  width: 64,
  height: 90,
  objectFit: "cover",
  borderRadius: 1,
  border: 1,
  borderColor: "divider",
  flexShrink: 0,
} as const;
const avatarRoundedWidthHeightSx = { width: 64, height: 90, bgcolor: "primary.50", color: "primary.main", flexShrink: 0 } as const;
const bookIconFontSizeSx = { fontSize: 32 } as const;
const stackMinWidthFlexSx = { minWidth: 0, flex: 1 } as const;
const typographySubtitle1FontWeightLineHeightSx = { fontWeight: 700, lineHeight: 1.3 } as const;
const typographyCaptionFontFamilyColorSx = { fontFamily: "monospace", color: "primary.main" } as const;
const stackMtSx = { mt: 0.5 } as const;
const chipHeightFontSizeSx = { height: 20, fontSize: 11, fontWeight: 700 } as const;
const alertPyFontSizeSx = { py: 0.5, fontSize: "0.85rem" } as const;
const typographySubtitle2FontWeightMbSx = { fontWeight: 700, mb: 1 } as const;
const textFieldAppearanceSx = { "& .MuiOutlinedInput-root": { borderRadius: 2 } } as const;
const typographyCaptionFontWeightColorSx = { fontWeight: 700, color: "text.secondary" } as const;
const buttonContainedTextTransformFontWeightSx = { textTransform: "none", fontWeight: 700, px: 2.5, borderRadius: 2, flexShrink: 0 } as const;
const typographyCaptionFontWeightColorSx2 = { fontWeight: 700, color: "text.secondary", mb: 1, display: "block" } as const;
const boxDisplayFlexWrapSx = { display: "flex", flexWrap: "wrap", gap: 1 } as const;
const chipOutlinedPyPxSx = {
  py: 1.5,
  px: 0.5,
  borderRadius: 2,
  "&:hover": { bgcolor: "success.light", color: "white" },
} as const;
const checkCircleIconFontSizeSx = { fontSize: "16px !important" } as const;
const boxMtSx = { mt: 1.5 } as const;
const typographyCaptionDisplayMbSx = { display: "block", mb: 0.5 } as const;
const boxDisplayFlexWrapSx2 = { display: "flex", flexWrap: "wrap", gap: 0.8 } as const;
const chipFontSizeHeightSx = { fontSize: "0.75rem", height: 22 } as const;
const dialogActionsPxPySx = { px: 2.5, py: 1.5 } as const;
const buttonTextTransformFontWeightSx = { textTransform: "none", fontWeight: 600 } as const;

export interface SelectBookCopyModalProps {
  open: boolean;
  isbn: string | null;
  onSelectCopy: (copyBarcode: string) => void;
  onClose: () => void;
}

export default function SelectBookCopyModal({
  open,
  isbn,
  onSelectCopy,
  onClose,
}: SelectBookCopyModalProps) {
  const [loading, setLoading] = useState(false);
  const [book, setBook] = useState<BookWithStats | null>(null);
  const [copies, setCopies] = useState<BookCopyData[]>([]);
  const [suffixInput, setSuffixInput] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open || !isbn) {
      setBook(null);
      setCopies([]);
      setSuffixInput("");
      setErrorMsg(null);
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);
    setErrorMsg(null);
    setSuffixInput("");

    (async () => {
      try {
        const bookData = await api.lookupBookByIsbn(isbn);
        if (!active) return;
        setBook(bookData);

        if (bookData?.id) {
          const copiesData = await api.getBookCopies(bookData.id);
          if (!active) return;
          setCopies(copiesData);
        }
      } catch (err) {
        if (!active) return;
        console.error("Failed to load book copies:", err);
        setErrorMsg(getErrorMessage(err) || `Không tìm thấy sách với ISBN: ${isbn}`);
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [open, isbn]);

  // Focus ô nhập khi modal mở và tải xong
  useEffect(() => {
    if (open && !loading && book) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [open, loading, book]);

  // Trích xuất số thứ tự (suffix) từ barcode bản sao.
  // Hỗ trợ cả 2 định dạng:
  //   - Có dấu gạch: "LIB-9780140328721-009" → "009"
  //   - Liền không dấu: "LIB9780140328721009"  → "009"
  const getCopySuffix = (barcode: string): string => {
    if (!barcode) return "";
    // Định dạng có dấu gạch ngang
    if (barcode.includes("-")) {
      const parts = barcode.split("-");
      return parts[parts.length - 1];
    }
    // Nếu có ISBN sách, trích xuất phần sau ISBN
    const targetIsbn = (book?.isbn || isbn || "").replace(/[-\s]/g, "");
    if (targetIsbn) {
      const cleanBc = barcode.replace(/[-\s]/g, "");
      const idx = cleanBc.indexOf(targetIsbn);
      if (idx !== -1) {
        const rest = cleanBc.slice(idx + targetIsbn.length);
        if (rest) return rest;
      }
    }
    // Định dạng liền: LIB + ISBN(10-13 chữ số) + suffix(1-4 chữ số)
    const withoutLib = barcode.replace(/^LIB/i, "");
    const isbnMatch = withoutLib.match(/^(\d{10,13})(\d{1,4})$/);
    if (isbnMatch) return isbnMatch[2];
    // Fallback: lấy 1-4 chữ số cuối
    const fallback = barcode.match(/(\d{1,4})$/);
    return fallback ? fallback[1] : barcode;
  };

  // Phần tiền tố hiển thị trong ô nhập (VD: "LIB9780140328721" hoặc "LIB-9780140328721-")
  const copyPrefix = useMemo(() => {
    if (!copies.length) return "LIB-…-";
    const sample = copies[0].barcode;
    const suffix = getCopySuffix(sample);
    if (!suffix || suffix === sample) return "LIB-…-";
    return sample.endsWith(suffix) ? sample.slice(0, -suffix.length) : "LIB-…-";
  }, [copies]);

  // Lọc danh sách bản sao sẵn sàng và bản sao không khả dụng
  const { availableCopies, unavailableCopies } = useMemo(() => {
    const avail: BookCopyData[] = [];
    const unavail: BookCopyData[] = [];
    for (const c of copies) {
      if (c.is_available) avail.push(c);
      else unavail.push(c);
    }
    // Sắp xếp theo hậu tố tăng dần
    const sortFn = (a: BookCopyData, b: BookCopyData) =>
      getCopySuffix(a.barcode).localeCompare(getCopySuffix(b.barcode), undefined, { numeric: true });
    avail.sort(sortFn);
    unavail.sort(sortFn);
    return { availableCopies: avail, unavailableCopies: unavail };
  }, [copies]);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMsg(null);
    const trimmed = suffixInput.trim();
    if (!trimmed) {
      setErrorMsg("Vui lòng nhập số thứ tự bản sao (VD: 001 hoặc 1).");
      return;
    }

    const normTrimmed = trimmed.toLowerCase();
    const cleanInput = normTrimmed.replace(/[-\s]/g, "");
    const padded = /^\d+$/.test(trimmed) ? trimmed.padStart(3, "0") : trimmed;
    const numVal = parseInt(trimmed, 10);

    // Tìm bản sao khớp (hỗ trợ cả "9", "09", "009", dán cả mã đầy đủ, hoặc có/không dấu gạch)
    const matched = copies.find((c) => {
      const bc = c.barcode.toLowerCase();
      const cleanBc = bc.replace(/[-\s]/g, "");
      const suffix = getCopySuffix(c.barcode).toLowerCase();
      const suffixNum = parseInt(suffix, 10);
      return (
        bc === normTrimmed ||
        cleanBc === cleanInput ||
        suffix === normTrimmed ||
        suffix === padded ||
        (!isNaN(numVal) && !isNaN(suffixNum) && numVal === suffixNum) ||
        bc.endsWith(`-${normTrimmed}`) ||
        bc.endsWith(`-${padded}`) ||
        (cleanInput.length >= 6 && cleanBc.endsWith(cleanInput))
      );
    });

    if (!matched) {
      setErrorMsg(
        `Không tìm thấy bản sao số "${trimmed}" của cuốn sách này. Vui lòng kiểm tra lại tem dán trên sách.`,
      );
      return;
    }

    if (!matched.is_available) {
      setErrorMsg(
        `Bản sao "${matched.barcode}" hiện ${
          matched.status === "borrowed" ? "đã được mượn" : "không khả dụng"
        }. Vui lòng chọn bản sao khác.`,
      );
      return;
    }

    onSelectCopy(matched.barcode);
    onClose();
  };

  return (
    <LibIuhDialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <LibIuhDialogTitle sx={dialogTitlePbSx}>
        <LibIuhSpacedStack direction="row">
          <LibIuhCenteredStack direction="row" spacing={1}>
            <BookmarkIcon color="primary" />
            <LibIuhTypography variant="h6" sx={typographyH6FontWeightFontSizeSx}>
              Xác định bản sao sách
            </LibIuhTypography>
          </LibIuhCenteredStack>
          <LibIuhIconButton size="small" onClick={onClose} disabled={loading}>
            <CloseIcon fontSize="small" />
          </LibIuhIconButton>
        </LibIuhSpacedStack>
      </LibIuhDialogTitle>

      <LibIuhDialogContent dividers sx={dialogContentPSx}>
        {loading ? (
          <LibIuhStack sx={stackAlignItemsPySx} spacing={2}>
            <LibIuhCircularProgress size={36} />
            <LibIuhTypography variant="body2" color="text.secondary">
              Đang tra cứu thông tin sách & bản sao...
            </LibIuhTypography>
          </LibIuhStack>
        ) : book ? (
          <LibIuhStack spacing={2.5}>
            {/* Thông tin đầu sách */}
            <LibIuhStartAlignedStack direction="row" spacing={2}>
              {book.cover_url ? (
                <LibIuhBox
                  component="img"
                  src={book.cover_url}
                  alt={book.title}
                  sx={boxWidthHeightSx}
                />
              ) : (
                <LibIuhAvatar
                  variant="rounded"
                  sx={avatarRoundedWidthHeightSx}
                >
                  <BookIcon sx={bookIconFontSizeSx} />
                </LibIuhAvatar>
              )}

              <LibIuhStack spacing={0.5} sx={stackMinWidthFlexSx}>
                <LibIuhTypography variant="subtitle1" sx={typographySubtitle1FontWeightLineHeightSx}>
                  {book.title}
                </LibIuhTypography>
                <LibIuhTypography variant="body2" color="text.secondary">
                  Tác giả: <b>{book.author || "Chưa rõ"}</b>
                </LibIuhTypography>
                <LibIuhTypography variant="caption" sx={typographyCaptionFontFamilyColorSx}>
                  ISBN: {book.isbn}
                </LibIuhTypography>
                <LibIuhStack direction="row" spacing={1} sx={stackMtSx}>
                  <LibIuhCompactChip
                    size="small"
                    label={`Kho: ${book.total_copies}`}
                    variant="outlined"
                  />
                  <LibIuhChip
                    size="small"
                    color={book.available_copies > 0 ? "success" : "default"}
                    label={`Sẵn sàng: ${book.available_copies}`}
                    sx={chipHeightFontSizeSx}
                  />
                </LibIuhStack>
              </LibIuhStack>
            </LibIuhStartAlignedStack>

            <LibIuhDivider />

            {errorMsg && (
              <LibIuhAlert severity="error" sx={alertPyFontSizeSx}>
                {errorMsg}
              </LibIuhAlert>
            )}

            {/* Ô nhập hậu tố bản sao */}
            <LibIuhBox component="form" onSubmit={handleSubmit}>
              <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightMbSx}>
                Nhập số thứ tự / hậu tố bản sao (trên tem dán):
              </LibIuhTypography>
              <LibIuhStack direction="row" spacing={1}>
                <LibIuhTextField
                  inputRef={inputRef}
                  size="small"
                  fullWidth
                  value={suffixInput}
                  onChange={(e) => {
                    setSuffixInput(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder="VD: 001 hoặc 1..."
                  slotProps={{
                    input: {
                      startAdornment: (
                        <LibIuhInputAdornment position="start">
                          <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx}>
                            {copyPrefix}
                          </LibIuhTypography>
                        </LibIuhInputAdornment>
                      ),
                    },
                  }}
                  sx={textFieldAppearanceSx}
                />
                <LibIuhButton
                  variant="contained"
                  type="submit"
                  disabled={!suffixInput.trim()}
                  sx={buttonContainedTextTransformFontWeightSx}
                >
                  Chọn
                </LibIuhButton>
              </LibIuhStack>
            </LibIuhBox>

            {/* Danh sách bản sao có sẵn để chọn nhanh 1-chạm */}
            <LibIuhBox>
              <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx2}>
                Hoặc chọn nhanh bản sao đang có sẵn trên kệ:
              </LibIuhTypography>

              {availableCopies.length > 0 ? (
                <LibIuhBox sx={boxDisplayFlexWrapSx}>
                  {availableCopies.map((c) => {
                    const suffix = getCopySuffix(c.barcode);
                    return (
                      <LibIuhChip
                        key={c.id}
                        clickable
                        onClick={() => {
                          onSelectCopy(c.barcode);
                          onClose();
                        }}
                        icon={<CheckCircleIcon sx={checkCircleIconFontSizeSx} />}
                        color="success"
                        variant="outlined"
                        label={
                          <LibIuhBoldText component="span" variant="caption">
                            Bản {suffix} {c.shelf_location ? `(Kệ ${c.shelf_location})` : ""}
                          </LibIuhBoldText>
                        }
                        sx={chipOutlinedPyPxSx}
                      />
                    );
                  })}
                </LibIuhBox>
              ) : (
                <LibIuhAlert severity="warning" icon={<ErrorOutlineIcon fontSize="small" />} sx={alertPyFontSizeSx}>
                  Tất cả các bản sao của cuốn sách này hiện đã được mượn hoặc không khả dụng.
                </LibIuhAlert>
              )}

              {/* Bản sao không khả dụng (để thông tin) */}
              {unavailableCopies.length > 0 && (
                <LibIuhBox sx={boxMtSx}>
                  <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionDisplayMbSx}>
                    Bản sao không khả dụng:
                  </LibIuhTypography>
                  <LibIuhBox sx={boxDisplayFlexWrapSx2}>
                    {unavailableCopies.map((c) => (
                      <LibIuhChip
                        key={c.id}
                        size="small"
                        disabled
                        label={`Bản ${getCopySuffix(c.barcode)} (${c.status === "borrowed" ? "Đã mượn" : "Không khả dụng"})`}
                        sx={chipFontSizeHeightSx}
                      />
                    ))}
                  </LibIuhBox>
                </LibIuhBox>
              )}
            </LibIuhBox>
          </LibIuhStack>
        ) : (
          <LibIuhAlert severity="error">
            {errorMsg || `Không tìm thấy sách với ISBN: ${isbn}`}
          </LibIuhAlert>
        )}
      </LibIuhDialogContent>

      <LibIuhDialogActions sx={dialogActionsPxPySx}>
        <LibIuhButton onClick={onClose} color="inherit" sx={buttonTextTransformFontWeightSx}>
          Hủy
        </LibIuhButton>
      </LibIuhDialogActions>
    </LibIuhDialog>
  );
}

