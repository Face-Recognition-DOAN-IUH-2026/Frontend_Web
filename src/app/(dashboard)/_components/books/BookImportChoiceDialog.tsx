"use client";


import { LibIuhBox, LibIuhButton, LibIuhCard, LibIuhCardContent, LibIuhChip, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogTitle, LibIuhDivider, LibIuhIconButton, LibIuhStack, LibIuhTypography, LibIuhInlineRow } from "@/shared/primitives";
import React, { useRef } from "react";
import { alpha, useTheme } from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import CloudDownloadRoundedIcon from "@mui/icons-material/CloudDownloadRounded";
import FileUploadRoundedIcon from "@mui/icons-material/FileUploadRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import api from "@/lib/api-client";

const inputDisplayStyle = { display: "none" } as const;
const dialogTitleLayoutSx = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  pb: 1,
} as const;
const typographyH6FontWeightFontFamilySx = { fontWeight: 700, fontFamily: "'Wix Madefor Display', sans-serif" } as const;
const dialogContentPtPbSx = { pt: 2, pb: 2 } as const;
const stackMtSx = { mt: 1 } as const;
const cardContentFlexDisplaySx = { flex: 1, display: "flex", flexDirection: "column" } as const;
const boxLayoutSx = { display: "flex", alignItems: "center", gap: 1.5, mb: 1.5 } as const;
const typographySubtitle1FontWeightLineHeightSx = { fontWeight: 700, lineHeight: 1.3 } as const;
const chipOutlinedHeightFontSizeSx = { height: 20, fontSize: "0.7rem", fontWeight: 600, mt: 0.5 } as const;
const typographyBody2MbMinHeightSx = { mb: 2, minHeight: 40 } as const;
const stackMbFlexSx = { mb: 2.5, flex: 1 } as const;
const checkCircleOutlineRoundedIconFontSizeColorSx = { fontSize: 16, color: "success.main" } as const;
const dividerMySx = { my: 1.5 } as const;
const buttonOutlinedFlexTextTransformSx = { flex: 1, textTransform: "none", fontWeight: 600 } as const;
const dialogActionsPxPbSx = { px: 3, pb: 2 } as const;

export interface BookImportChoiceDialogProps {
  open: boolean;
  onClose: () => void;
  onSelectFile: (file: File, mode: "isbn" | "internal") => void;
}

export function BookImportChoiceDialog({
  open,
  onClose,
  onSelectFile,
}: BookImportChoiceDialogProps) {
  const theme = useTheme();
  const isbnInputRef = useRef<HTMLInputElement | null>(null);
  const internalInputRef = useRef<HTMLInputElement | null>(null);

  const handleDownloadTemplate = async (type: "basic" | "full") => {
    try {
      await api.downloadBookTemplate(type);
    } catch (err) {
      console.error("Lỗi tải template:", err);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, mode: "isbn" | "internal") => {
    const file = e.target.files?.[0];
    if (file) {
      onSelectFile(file, mode);
      e.target.value = "";
      onClose();
    }
  };

  return (
    <LibIuhDialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      slotProps={{
        paper: {
          sx: {
            borderRadius: 1,
            p: 1,
          },
        },
      }}
    >
      {/* Hidden file inputs */}
      <input
        ref={isbnInputRef}
        type="file"
        accept=".xlsx, .xls"
        style={inputDisplayStyle}
        onChange={(e) => handleFileChange(e, "isbn")}
      />
      <input
        ref={internalInputRef}
        type="file"
        accept=".xlsx, .xls"
        style={inputDisplayStyle}
        onChange={(e) => handleFileChange(e, "internal")}
      />

      <LibIuhDialogTitle
        component="div"
        sx={dialogTitleLayoutSx}
      >
        <LibIuhBox>
          <LibIuhTypography variant="h6" sx={typographyH6FontWeightFontFamilySx}>
            Chọn phương thức nhập dữ liệu Excel
          </LibIuhTypography>
          <LibIuhTypography variant="body2" color="text.secondary">
            Hệ thống hỗ trợ 2 cơ chế nhập sách phù hợp với từng nhu cầu quản lý thư viện
          </LibIuhTypography>
        </LibIuhBox>
        <LibIuhIconButton onClick={onClose} size="small" aria-label="Đóng">
          <CloseRoundedIcon />
        </LibIuhIconButton>
      </LibIuhDialogTitle>

      <LibIuhDialogContent sx={dialogContentPtPbSx}>
        <LibIuhStack
          direction={{ xs: "column", md: "row" }}
          spacing={2.5}
          sx={stackMtSx}
        >
          {/* Option 1: Nhập nhanh theo ISBN (Google Books) */}
          <LibIuhCard
            variant="outlined"
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              borderRadius: 1,
              borderColor: alpha(theme.palette.primary.main, 0.25),
              background: alpha(theme.palette.primary.main, 0.02),
              transition: "all 0.2s ease-in-out",
              "&:hover": {
                borderColor: theme.palette.primary.main,
                boxShadow: `0 4px 20px ${alpha(theme.palette.primary.main, 0.12)}`,
              },
            }}
          >
            <LibIuhCardContent sx={cardContentFlexDisplaySx}>
              <LibIuhBox sx={boxLayoutSx}>
                <LibIuhBox
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: alpha(theme.palette.primary.main, 0.12),
                    color: theme.palette.primary.main,
                  }}
                >
                  <AutoAwesomeRoundedIcon />
                </LibIuhBox>
                <LibIuhBox>
                  <LibIuhTypography variant="subtitle1" sx={typographySubtitle1FontWeightLineHeightSx}>
                    Nhập nhanh theo ISBN
                  </LibIuhTypography>
                  <LibIuhChip
                    label="Tự động tra cứu Google Books"
                    size="small"
                    color="primary"
                    variant="outlined"
                    sx={chipOutlinedHeightFontSizeSx}
                  />
                </LibIuhBox>
              </LibIuhBox>

              <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2MbMinHeightSx}>
                Chỉ cần điền mã <b>ISBN</b>, số lượng và đơn giá. Hệ thống sẽ tự động tìm kiếm tiêu đề, tác giả, ảnh bìa từ Google Books.
              </LibIuhTypography>

              <LibIuhStack spacing={0.8} sx={stackMbFlexSx}>
                <LibIuhInlineRow>
                  <CheckCircleOutlineRoundedIcon sx={checkCircleOutlineRoundedIconFontSizeColorSx} />
                  <LibIuhTypography variant="caption" color="text.secondary">
                    3 cột cơ bản: ISBN, Số lượng, Đơn giá
                  </LibIuhTypography>
                </LibIuhInlineRow>
                <LibIuhInlineRow>
                  <CheckCircleOutlineRoundedIcon sx={checkCircleOutlineRoundedIconFontSizeColorSx} />
                  <LibIuhTypography variant="caption" color="text.secondary">
                    Tối ưu cho sách có mã ISBN quốc tế chuẩn
                  </LibIuhTypography>
                </LibIuhInlineRow>
                <LibIuhInlineRow>
                  <CheckCircleOutlineRoundedIcon sx={checkCircleOutlineRoundedIconFontSizeColorSx} />
                  <LibIuhTypography variant="caption" color="text.secondary">
                    Tương thích mẫu Excel cũ
                  </LibIuhTypography>
                </LibIuhInlineRow>
              </LibIuhStack>

              <LibIuhDivider sx={dividerMySx} />

              <LibIuhStack direction="row" spacing={1.5}>
                <LibIuhButton
                  variant="outlined"
                  size="small"
                  startIcon={<CloudDownloadRoundedIcon />}
                  onClick={() => handleDownloadTemplate("basic")}
                  sx={buttonOutlinedFlexTextTransformSx}
                >
                  Tải mẫu ISBN
                </LibIuhButton>
                <LibIuhButton
                  variant="contained"
                  size="small"
                  startIcon={<FileUploadRoundedIcon />}
                  onClick={() => isbnInputRef.current?.click()}
                  sx={buttonOutlinedFlexTextTransformSx}
                >
                  Chọn file tải lên
                </LibIuhButton>
              </LibIuhStack>
            </LibIuhCardContent>
          </LibIuhCard>

          {/* Option 2: Nhập đầy đủ thông tin nội bộ (Không cần Google Books) */}
          <LibIuhCard
            variant="outlined"
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              borderRadius: 1,
              borderColor: alpha(theme.palette.secondary.main, 0.3),
              background: alpha(theme.palette.secondary.main, 0.02),
              transition: "all 0.2s ease-in-out",
              "&:hover": {
                borderColor: theme.palette.secondary.main,
                boxShadow: `0 4px 20px ${alpha(theme.palette.secondary.main, 0.12)}`,
              },
            }}
          >
            <LibIuhCardContent sx={cardContentFlexDisplaySx}>
              <LibIuhBox sx={boxLayoutSx}>
                <LibIuhBox
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: alpha(theme.palette.secondary.main, 0.12),
                    color: theme.palette.secondary.main,
                  }}
                >
                  <StorageRoundedIcon />
                </LibIuhBox>
                <LibIuhBox>
                  <LibIuhTypography variant="subtitle1" sx={typographySubtitle1FontWeightLineHeightSx}>
                    Nhập đầy đủ thông tin nội bộ
                  </LibIuhTypography>
                  <LibIuhChip
                    label="Không cần Google Books API"
                    size="small"
                    color="secondary"
                    variant="outlined"
                    sx={chipOutlinedHeightFontSizeSx}
                  />
                </LibIuhBox>
              </LibIuhBox>

              <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2MbMinHeightSx}>
                Nhập đầy đủ thông tin sách: Tên sách, tác giả, nhà xuất bản, năm XB, thể loại, vị trí kệ, số trang, mô tả. <b>Xử lý tức thì, không bị timeout.</b>
              </LibIuhTypography>

              <LibIuhStack spacing={0.8} sx={stackMbFlexSx}>
                <LibIuhInlineRow>
                  <CheckCircleOutlineRoundedIcon sx={checkCircleOutlineRoundedIconFontSizeColorSx} />
                  <LibIuhTypography variant="caption" color="text.secondary">
                    11 cột đầy đủ thông tin sách & kho
                  </LibIuhTypography>
                </LibIuhInlineRow>
                <LibIuhInlineRow>
                  <CheckCircleOutlineRoundedIcon sx={checkCircleOutlineRoundedIconFontSizeColorSx} />
                  <LibIuhTypography variant="caption" color="text.secondary">
                    Thích hợp giáo trình IUH, sách Việt Nam, luận văn
                  </LibIuhTypography>
                </LibIuhInlineRow>
                <LibIuhInlineRow>
                  <CheckCircleOutlineRoundedIcon sx={checkCircleOutlineRoundedIconFontSizeColorSx} />
                  <LibIuhTypography variant="caption" color="text.secondary">
                    Không phụ thuộc mạng ngoài / Không lo timeout
                  </LibIuhTypography>
                </LibIuhInlineRow>
              </LibIuhStack>

              <LibIuhDivider sx={dividerMySx} />

              <LibIuhStack direction="row" spacing={1.5}>
                <LibIuhButton
                  variant="outlined"
                  color="secondary"
                  size="small"
                  startIcon={<CloudDownloadRoundedIcon />}
                  onClick={() => handleDownloadTemplate("full")}
                  sx={buttonOutlinedFlexTextTransformSx}
                >
                  Tải mẫu Đầy đủ
                </LibIuhButton>
                <LibIuhButton
                  variant="contained"
                  color="secondary"
                  size="small"
                  startIcon={<FileUploadRoundedIcon />}
                  onClick={() => internalInputRef.current?.click()}
                  sx={buttonOutlinedFlexTextTransformSx}
                >
                  Chọn file tải lên
                </LibIuhButton>
              </LibIuhStack>
            </LibIuhCardContent>
          </LibIuhCard>
        </LibIuhStack>
      </LibIuhDialogContent>

      <LibIuhDialogActions sx={dialogActionsPxPbSx}>
        <LibIuhButton onClick={onClose} color="inherit">
          Đóng
        </LibIuhButton>
      </LibIuhDialogActions>
    </LibIuhDialog>
  );
}
