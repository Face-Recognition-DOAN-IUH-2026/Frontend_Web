"use client";


import type { BorrowStepScanBooksProps, BorrowCartItem } from "@/interface/Iborrow";
export type { BorrowStepScanBooksProps } from "@/interface/Iborrow";
import { LibIuhAlert, LibIuhAutocomplete, LibIuhBox, LibIuhButton, LibIuhChip, LibIuhDivider, LibIuhGrid, LibIuhIconButton, LibIuhPaper, LibIuhStack, LibIuhTextField, LibIuhTypography, LibIuhSemiboldText, LibIuhFlexibleBox, LibIuhBoldText, LibIuhBoldChip, LibIuhBlockText } from "@/shared/primitives";
import React, { useState, useRef, useCallback, useEffect } from "react";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import BookIcon from "@mui/icons-material/MenuBookOutlined";
import CameraAltIcon from "@mui/icons-material/CameraAltOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import DeleteIcon from "@mui/icons-material/DeleteOutlined";
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScannerOutlined";
import VideocamIcon from "@mui/icons-material/VideocamOutlined";

import { api } from "@/lib/api-client";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import BookRecommendations from "@/app/(dashboard)/_components/BookRecommendations";
import { staggerSx } from "@/lib/useStaggeredAnimation";
import { CONDITION_LABELS, getConditionColor, type CopyCondition } from "@/lib/constants/copy";
import type { QuickSearchCopy } from "@/interface/Iborrow";
import SelectBookCopyModal from "./SelectBookCopyModal";
import { styled } from "@mui/material/styles";

const gridFlexMinHeightSx = { flex: 1, minHeight: 0 } as const;
const gridDisplayFlexDirectionSx = { display: "flex", flexDirection: "column", gap: 2 } as const;
const typographySubtitle2FontWeightMbSx = { fontWeight: 700, mb: 1 } as const;
const boxPositionWidthSx = { position: "relative", width: "100%" } as const;
const boxLayoutSx = { display: "flex", alignItems: "center", gap: 1, px: 2, py: 1.2 } as const;
const boxDisplayFlexDirectionSx = { display: "flex", flexDirection: "column", gap: 0.25, minWidth: 0, flex: 1 } as const;
const typographyBody2FontWeightTextOverflowSx = { fontWeight: 700, textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap" } as const;
const typographyCaptionTextOverflowOverflowSx = { textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap" } as const;
const chipFontSizeHeightSx = { fontSize: "0.68rem", height: 20, fontWeight: 600, minWidth: 70 } as const;
const textFieldAppearanceSx = { "& .MuiOutlinedInput-root": { borderRadius: "4px" } } as const;
const typographySubtitle2FontWeightMbSx2 = { fontWeight: 700, mb: 1.5 } as const;
const buttonOutlinedPyBorderRadiusSx = {
  py: 1.2,
  borderRadius: "4px",
  textTransform: "none",
  fontWeight: 700,
  justifyContent: "flex-start",
  px: 2,
} as const;
const LibIuhButtonOutlinedPyBorderRadius = styled(LibIuhButton)(({ theme }) => theme.unstable_sx(buttonOutlinedPyBorderRadiusSx)) as typeof LibIuhButton;
const alertBorderRadiusSx = { borderRadius: "4px" } as const;
const buttonOutlinedFlexPySx = { flex: 1, py: 1.2, textTransform: "none", fontWeight: 700, borderRadius: "4px" } as const;
const buttonContainedFlexPySx = { flex: 2, py: 1.2, textTransform: "none", fontWeight: 700, borderRadius: "4px" } as const;
const gridDisplayFlexDirectionSx2 = { display: "flex", flexDirection: "column", gap: 2, overflowY: "auto", minHeight: 0 } as const;
const stackAlignItemsJustifyContentSx = { alignItems: "center", justifyContent: "center", py: 8, color: "text.secondary" } as const;
const bookIconFontSizeOpacitySx = { fontSize: 64, opacity: 0.2 } as const;
const typographyBody2MaxWidthTextAlignSx = { maxWidth: 300, textAlign: "center" } as const;
const boxWidthHeightSx = { width: 44, height: 60, objectFit: "cover", borderRadius: "2px", border: 1, borderColor: "divider" } as const;
const paperOutlinedWidthHeightSx = { width: 44, height: 60, display: "grid", placeItems: "center", borderRadius: "2px", bgcolor: "background.default" } as const;
const bookIconColorSx = { color: "text.secondary" } as const;
const stackMtFlexWrapSx = { mt: 0.5, flexWrap: "wrap", gap: 0.5 } as const;
const chipFontSizeFontFamilySx = { fontSize: "0.68rem", fontFamily: "'JetBrains Mono', monospace", height: 20 } as const;
const chipOutlinedFontSizeHeightSx = { fontSize: "0.68rem", height: 20 } as const;
const chipFontSizeHeightSx2 = { fontSize: "0.68rem", height: 20, fontWeight: 600 } as const;
const checkCircleIconFontSizeSx = { fontSize: "14px !important" } as const;

export function BorrowStepScanBooks({
  manualIsbn,
  setManualIsbn,
  isLookingUpBook,
  cartItems,
  remaining,
  handleAddBookToCart,
  handleRemoveFromCart,
  setWebcamScannerOpen,
  setIpScannerOpen,
  borrowCamUrl,
  setCurrentStep,
  patronCode,
}: BorrowStepScanBooksProps) {
  // Quick search state (autocomplete dropdown when barcode scan fails / manual entry)
  const [inputVal, setInputVal] = useState("");
  const [suggestions, setSuggestions] = useState<QuickSearchCopy[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [pendingIsbn, setPendingIsbn] = useState<string | null>(null);
  const searchAnchorRef = useRef<HTMLInputElement | null>(null);
  const searchDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sync with parent when manualIsbn is reset
  useEffect(() => {
    if (!manualIsbn) {
      setInputVal("");
    }
  }, [manualIsbn]);

  const handleSearchChange = useCallback((val: string) => {
    if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
    if (!val.trim()) {
      setSuggestions([]);
      setIsSearching(false);
      return;
    }
    searchDebounceRef.current = setTimeout(async () => {
      setIsSearching(true);
      try {
        const data = await api.quickSearchCopies(val.trim(), 10);
        setSuggestions(data);
      } catch {
        setSuggestions([]);
      } finally {
        setIsSearching(false);
      }
    }, 300);
  }, []);

  useEffect(() => {
    return () => {
      if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
    };
  }, []);

  return (
    <LibIuhGrid container spacing={2} sx={gridFlexMinHeightSx}>
      {/* Left Column: Scanner Tools & Manual Input */}
      <LibIuhGrid size={{ xs: 12, md: 5 }} sx={gridDisplayFlexDirectionSx}>
        <LibIuhDashboardCard
          title="Phương thức quét sách"
          actions={<QrCodeScannerIcon color="primary" />}
        >
          <LibIuhStack spacing={2.5}>
            {/* Manual Barcode / ISBN Entry + Quick Search suggestions */}
            <LibIuhBox>
              <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightMbSx}>
                Nhập mã vạch bản sao (Barcode) hoặc mã ISBN:
              </LibIuhTypography>
              <LibIuhBox sx={boxPositionWidthSx}>
                <LibIuhAutocomplete<QuickSearchCopy, false, false, true>
                  freeSolo
                  forcePopupIcon={false}
                  options={suggestions}
                  loading={isSearching}
                  filterOptions={(options) => options}
                  getOptionLabel={(option) =>
                    typeof option === "string" ? option : option.barcode
                  }
                  isOptionEqualToValue={(option, value) =>
                    typeof value === "string"
                      ? option.barcode === value
                      : option.id === value.id
                  }
                  value={null}
                  inputValue={inputVal}
                  onInputChange={(_, value, reason) => {
                    if (reason === "input") {
                      setInputVal(value);
                      handleSearchChange(value);
                    } else if (reason === "reset" || reason === "clear") {
                      setInputVal("");
                      setSuggestions([]);
                    }
                  }}
                  onChange={(_, value) => {
                    if (value && typeof value !== "string") {
                      if (!value.is_available) return;
                      setManualIsbn(value.barcode);
                      handleAddBookToCart(value.barcode);
                      setInputVal("");
                      setSuggestions([]);
                      setTimeout(() => searchAnchorRef.current?.focus(), 50);
                    } else if (typeof value === "string") {
                      const code = value.trim();
                      if (!code) return;
                      setManualIsbn(code);
                      setInputVal("");
                      setSuggestions([]);
                      const isCopy = /^LIB/i.test(code.replace(/[-\s]/g, ""));
                      if (isCopy) {
                        handleAddBookToCart(code);
                      } else if (/^\d{10,13}$/.test(code.replace(/[-\s]/g, ""))) {
                        setPendingIsbn(code);
                      } else {
                        handleAddBookToCart(code);
                      }
                      setTimeout(() => searchAnchorRef.current?.focus(), 50);
                    }
                  }}
                  getOptionDisabled={(option) =>
                    typeof option !== "string" && !option.is_available
                  }
                  disabled={isLookingUpBook || cartItems.length >= remaining}
                  loadingText="Đang tìm..."
                  noOptionsText="Không tìm thấy sách phù hợp"
                  slotProps={{
                    popper: {
                      placement: "bottom-start",
                      sx: { zIndex: 1200 },
                    },
                    paper: {
                      sx: {
                        mt: 0.5,
                        borderRadius: 1,
                        border: 1,
                        borderColor: "divider",
                        boxShadow: 2,
                        maxHeight: 260,
                      },
                    },
                  }}
                  renderOption={(props, option) => {
                    const { key, ...optionProps } = props;
                    return (
                      <LibIuhBox
                        component="li"
                        key={key}
                        {...optionProps}
                        sx={boxLayoutSx}
                      >
                        <LibIuhBox sx={boxDisplayFlexDirectionSx}>
                          <LibIuhTypography component="span" variant="body2" sx={typographyBody2FontWeightTextOverflowSx}>
                            {option.book?.title || option.barcode}
                          </LibIuhTypography>
                          <LibIuhTypography component="span" variant="caption" color="text.secondary" sx={typographyCaptionTextOverflowOverflowSx}>
                            {option.barcode} | {option.book?.author || "—"} | {option.book?.isbn || "—"}
                          </LibIuhTypography>
                          <LibIuhTypography component="span" variant="caption" color="text.secondary" sx={typographyCaptionTextOverflowOverflowSx}>
                            Kệ: {option.shelf_location || "Chưa xếp"}
                          </LibIuhTypography>
                        </LibIuhBox>
                        <LibIuhStack direction="row" spacing={0.75} sx={{ flexShrink: 0, alignItems: "center" }}>
                          {option.condition ? (
                            <LibIuhChip
                              size="small"
                              variant="outlined"
                              label={CONDITION_LABELS[option.condition as CopyCondition] || option.condition}
                              color={getConditionColor(option.condition)}
                              sx={chipOutlinedFontSizeHeightSx}
                            />
                          ) : null}
                          <LibIuhChip
                            size="small"
                            label={option.is_available ? "Sẵn sàng" : "Đã mượn / Bảo trì"}
                            color={option.is_available ? "success" : "default"}
                            sx={chipFontSizeHeightSx}
                          />
                        </LibIuhStack>
                      </LibIuhBox>
                    );
                  }}
                  renderInput={(params) => (
                    <LibIuhTextField
                      {...params}
                      size="small"
                      label="Mã sách (Barcode / ISBN)"
                      placeholder="Quét hoặc nhập mã bản sao (VD: LIB-9780140328721-001) hoặc ISBN..."
                      inputRef={searchAnchorRef}
                      sx={textFieldAppearanceSx}
                    />
                  )}
                />
              </LibIuhBox>
            </LibIuhBox>

            <LibIuhDivider />

            {/* Hardware Scanner Trigger Buttons */}
            <LibIuhBox>
              <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightMbSx2}>
                Sử dụng Camera quét mã vạch:
              </LibIuhTypography>
              <LibIuhStack spacing={1.5}>
                <LibIuhButtonOutlinedPyBorderRadius
                  variant="outlined"
                  fullWidth
                  size="large"
                  startIcon={<CameraAltIcon />}
                  onClick={() => setWebcamScannerOpen(true)}
                  disabled={cartItems.length >= remaining}
                >
                  Quét bằng Webcam máy tính
                </LibIuhButtonOutlinedPyBorderRadius>

                {borrowCamUrl ? (
                  <LibIuhButtonOutlinedPyBorderRadius
                    variant="outlined"
                    fullWidth
                    size="large"
                    color="secondary"
                    startIcon={<VideocamIcon />}
                    onClick={() => setIpScannerOpen(true)}
                    disabled={cartItems.length >= remaining}
                  >
                    Quét qua Camera IP quầy
                  </LibIuhButtonOutlinedPyBorderRadius>
                ) : null}
              </LibIuhStack>
            </LibIuhBox>

            {cartItems.length >= remaining && (
              <LibIuhAlert severity="warning" sx={alertBorderRadiusSx}>
                Đã đạt giới hạn tối đa ({remaining} cuốn) được phép mượn thêm cho độc giả này.
              </LibIuhAlert>
            )}
          </LibIuhStack>
        </LibIuhDashboardCard>

        {/* Back and Continue Buttons */}
        <LibIuhStack direction="row" spacing={1.5}>
          <LibIuhButton
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => setCurrentStep(0)}
            sx={buttonOutlinedFlexPySx}
          >
            Quay lại
          </LibIuhButton>
          <LibIuhButton
            variant="contained"
            endIcon={<ArrowForwardIcon />}
            disabled={cartItems.length === 0}
            onClick={() => setCurrentStep(2)}
            sx={buttonContainedFlexPySx}
          >
            Xem phiếu mượn ({cartItems.length})
          </LibIuhButton>
        </LibIuhStack>
      </LibIuhGrid>

      {/* Right Column: Scanned Books Cart */}
      <LibIuhGrid size={{ xs: 12, md: 7 }} sx={gridDisplayFlexDirectionSx2}>
        <LibIuhDashboardCard
          title={`Danh sách sách đã quét (${cartItems.length}/${remaining} cuốn)`}
          actions={
            cartItems.length > 0 ? (
              <LibIuhBoldChip size="small" color="primary" label={`${cartItems.length} cuốn`} />
            ) : undefined
          }
        >
          {cartItems.length === 0 ? (
            <LibIuhStack spacing={2} sx={stackAlignItemsJustifyContentSx}>
              <BookIcon sx={bookIconFontSizeOpacitySx} />
              <LibIuhSemiboldText variant="body1">
                Chưa có sách nào trong danh sách
              </LibIuhSemiboldText>
              <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2MaxWidthTextAlignSx}>
                Nhập mã ISBN hoặc dùng camera quét mã vạch trên bìa sau của sách để thêm vào phiếu mượn
              </LibIuhTypography>
            </LibIuhStack>
          ) : (
            <LibIuhStack spacing={1.5}>
              {cartItems.map((item, idx) => (
                <LibIuhPaper
                  key={item.barcode || idx}
                  variant="outlined"
                  sx={{
                    p: 1.5,
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    ...staggerSx(idx),
                  }}
                >
                  {item.book?.cover_url ? (
                    <LibIuhBox
                      component="img"
                      src={item.book.cover_url}
                      alt={item.book.title}
                      sx={boxWidthHeightSx}
                    />
                  ) : (
                    <LibIuhPaper
                      variant="outlined"
                      sx={paperOutlinedWidthHeightSx}
                    >
                      <BookIcon fontSize="small" sx={bookIconColorSx} />
                    </LibIuhPaper>
                  )}

                  <LibIuhFlexibleBox>
                    <LibIuhBoldText variant="subtitle2" noWrap>
                      {item.book?.title || item.barcode}
                    </LibIuhBoldText>
                    <LibIuhBlockText variant="caption" color="text.secondary">
                      Tác giả: {item.book?.author || "—"}
                    </LibIuhBlockText>
                    <LibIuhStack direction="row" spacing={1} sx={stackMtFlexWrapSx}>
                      <LibIuhChip
                        size="small"
                        label={`Barcode: ${item.copy_barcode || item.barcode}`}
                        sx={chipFontSizeFontFamilySx}
                      />
                      {item.condition ? (
                        <LibIuhChip
                          size="small"
                          label={CONDITION_LABELS[item.condition as CopyCondition] || item.condition}
                          color={getConditionColor(item.condition)}
                          variant="outlined"
                          sx={chipOutlinedFontSizeHeightSx}
                        />
                      ) : null}
                      {item.shelf_location ? (
                        <LibIuhChip
                          size="small"
                          label={`Kệ: ${item.shelf_location}`}
                          sx={chipOutlinedFontSizeHeightSx}
                        />
                      ) : null}
                      <LibIuhChip
                        size="small"
                        color="success"
                        label="Sẵn sàng"
                        icon={<CheckCircleIcon sx={checkCircleIconFontSizeSx} />}
                        sx={chipFontSizeHeightSx2}
                      />
                    </LibIuhStack>
                  </LibIuhFlexibleBox>

                  <LibIuhIconButton
                    size="small"
                    color="error"
                    onClick={() => handleRemoveFromCart(item.barcode)}
                    title="Xóa khỏi danh sách"
                  >
                    <DeleteIcon fontSize="small" />
                  </LibIuhIconButton>
                </LibIuhPaper>
              ))}
            </LibIuhStack>
          )}
        </LibIuhDashboardCard>

        {/* AI Recommendations based on patron */}
        {patronCode.trim() ? (
          <BookRecommendations studentCode={patronCode.trim()} />
        ) : null}
      </LibIuhGrid>

      <SelectBookCopyModal
        open={Boolean(pendingIsbn)}
        isbn={pendingIsbn}
        onSelectCopy={(barcode) => {
          handleAddBookToCart(barcode);
          setPendingIsbn(null);
        }}
        onClose={() => setPendingIsbn(null)}
      />
    </LibIuhGrid>
  );
}
