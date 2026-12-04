"use client";


import { LibIuhAlert, LibIuhBox, LibIuhButton, LibIuhCheckbox, LibIuhChip, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogTitle, LibIuhIconButton, LibIuhPaper, LibIuhStack, LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableContainer, LibIuhTableHead, LibIuhTableRow, LibIuhTextField, LibIuhTypography, LibIuhCenteredStack, LibIuhBoldText, LibIuhBoldChip, LibIuhWrappingStack, LibIuhSemiboldChip } from "@/shared/primitives";
import React, { useState } from "react";

import CloseIcon from "@mui/icons-material/Close";
import AlertIcon from "@mui/icons-material/WarningAmberOutlined";
import CheckIcon from "@mui/icons-material/CheckCircleOutlined";
import DeleteIcon from "@mui/icons-material/DeleteOutlineOutlined";
import type { BookImportPreviewRow } from "@/lib/types";
import { BarcodeRangeList } from "./BarcodeRangeList";

const dialogTitleLayoutSx = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  pb: 1.5,
  borderBottom: 1,
  borderColor: "divider",
} as const;
const iconButtonColorSx = { color: "text.secondary" } as const;
const dialogContentPDisplaySx = { p: 2.5, display: "flex", flexDirection: "column", gap: 2 } as const;
const stackAlignItemsJustifyContentSx = { alignItems: { sm: "center" }, justifyContent: "space-between" } as const;
const buttonContainedBorderRadiusTextTransformSx = { borderRadius: "4px", textTransform: "none", fontWeight: 700 } as const;
const tableContainerOutlinedMaxHeightBorderRadiusSx = {
  maxHeight: "calc(75vh - 160px)",
  borderRadius: 2,
  overflowX: "auto",
  bgcolor: "background.paper",
} as const;
const tableMinWidthSx = { minWidth: 1050 } as const;
const tableCellFontWeightBorderBottomSx = {
  fontWeight: 700,
  borderBottom: "2px solid",
  borderColor: "divider",
  bgcolor: "background.paper",
  zIndex: 3,
} as const;
const tableCellFontWeightBorderBottomSx2 = {
  fontWeight: 700,
  borderBottom: "2px solid",
  borderColor: "divider",
  bgcolor: "background.paper",
  zIndex: 3,
  minWidth: 140,
  whiteSpace: "nowrap",
} as const;
const tableCellFontWeightBorderBottomSx3 = {
  fontWeight: 700,
  borderBottom: "2px solid",
  borderColor: "divider",
  bgcolor: "background.paper",
  zIndex: 3,
  minWidth: 220,
} as const;
const tableCellFontWeightBorderBottomSx4 = {
  fontWeight: 700,
  borderBottom: "2px solid",
  borderColor: "divider",
  bgcolor: "background.paper",
  zIndex: 3,
  minWidth: 150,
  whiteSpace: "nowrap",
} as const;
const tableCellFontWeightBorderBottomSx5 = {
  fontWeight: 700,
  borderBottom: "2px solid",
  borderColor: "divider",
  bgcolor: "background.paper",
  zIndex: 3,
  minWidth: 80,
  whiteSpace: "nowrap",
} as const;
const tableCellFontWeightBorderBottomSx6 = {
  fontWeight: 700,
  borderBottom: "2px solid",
  borderColor: "divider",
  bgcolor: "background.paper",
  zIndex: 3,
  minWidth: 200,
  whiteSpace: "nowrap",
} as const;
const tableCellFontWeightBorderBottomSx7 = {
  fontWeight: 700,
  borderBottom: "2px solid",
  borderColor: "divider",
  bgcolor: "background.paper",
  zIndex: 3,
  minWidth: 100,
  whiteSpace: "nowrap",
} as const;
const tableCellFontWeightBorderBottomSx8 = {
  fontWeight: 700,
  borderBottom: "2px solid",
  borderColor: "divider",
  bgcolor: "background.paper",
  zIndex: 3,
  width: 50,
  whiteSpace: "nowrap",
} as const;
const tableCellPyColorSx = { py: 3, color: "text.secondary" } as const;
const tableCellFontFamilyPySx = { fontFamily: "'JetBrains Mono', monospace", py: 0.75, whiteSpace: "nowrap" } as const;
const tableCellPyFontWeightSx = { py: 0.75, fontWeight: 600 } as const;
const tableCellPyColorSx2 = { py: 0.75, color: "text.secondary" } as const;
const tableCellPyFontWeightSx2 = { py: 0.75, fontWeight: 700 } as const;
const tableCellPyMinWidthSx = { py: 0.75, minWidth: 140 } as const;
const textFieldStandardWidthSx = { width: 120 } as const;
const typographyCaptionColorMlSx = { color: "text.secondary", ml: 0.5 } as const;
const tableCellPySx = { py: 0.75 } as const;
const iconButtonOpacityTransitionSx = { opacity: 0.6, "&:hover": { opacity: 1, color: "error.main" }, transition: "opacity 0.15s" } as const;
const dialogActionsPxPySx = { px: 3, py: 2, borderTop: 1, borderColor: "divider" } as const;
const dialogTitleLayoutSx2 = { display: "flex", alignItems: "center", gap: 1 } as const;
const alertIconColorSx = { color: "warning.main" } as const;
const stackMtSx = { mt: 1 } as const;
const boxMaxHeightOverflowSx = { maxHeight: 200, overflow: "auto", p: 1, bgcolor: "grey.900", borderRadius: 1 } as const;
const stackPyAlignItemsSx = { py: 0.5, alignItems: "center" } as const;
const typographyBody2FontFamilyColorSx = { fontFamily: "'JetBrains Mono', monospace", color: "text.secondary", minWidth: 130 } as const;
const typographyBody2FontWeightFlexSx = { fontWeight: 600, flex: 1 } as const;
const typographyCaptionDisplayMtSx = { display: "block", mt: 1, textAlign: "center" } as const;

export interface BookImportPreviewSectionProps {
  previewFile: File | null;
  previewData: BookImportPreviewRow[] | null;
  setPreviewData: React.Dispatch<React.SetStateAction<BookImportPreviewRow[] | null>>;
  selectedPreviewIndices: Set<number>;
  setSelectedPreviewIndices: React.Dispatch<React.SetStateAction<Set<number>>>;
  onCancel: () => void;
  onImport: () => void;
  importing: boolean;
  showNotice: (severity: "success" | "error" | "warning" | "info", message: string) => void;
}

function statusColor(status: string): "success" | "info" | "warning" | "error" | "default" {
  if (["new", "imported"].includes(status)) return "success";
  if (["updated"].includes(status)) return "info";
  if (["exists", "skipped"].includes(status)) return "default";
  if (["warning"].includes(status)) return "warning";
  return "error";
}

function statusLabel(status: string) {
  const labels: Record<string, string> = {
    exists: "Đã có",
    new: "Mới",
    warning: "Cảnh báo",
    invalid: "Lỗi",
    imported: "Thành công",
    updated: "Cập nhật",
    skipped: "Bỏ qua",
    error: "Lỗi",
  };
  return labels[status] || status;
}

export function BookImportPreviewSection({
  previewFile,
  previewData,
  setPreviewData,
  selectedPreviewIndices,
  setSelectedPreviewIndices,
  onCancel,
  onImport,
  importing,
  showNotice,
}: BookImportPreviewSectionProps) {
  const [deletePreviewOpen, setDeletePreviewOpen] = useState(false);

  if (!previewFile || !previewData) return null;

  const newCount = previewData.filter((r) => ["new", "imported"].includes(r.status)).length;
  const existsCount = previewData.filter((r) => ["exists"].includes(r.status)).length;
  const warningCount = previewData.filter((r) => ["warning", "invalid", "error"].includes(r.status)).length;

  return (
    <>
      <LibIuhDialog
        open={Boolean(previewFile && previewData)}
        onClose={(_, reason) => {
          if (importing) return;
          if (reason !== "backdropClick") onCancel();
        }}
        maxWidth="xl"
        fullWidth
        scroll="paper"
        slotProps={{
          paper: {
            sx: {
              borderRadius: 1,
              bgcolor: "background.paper",
              maxHeight: "90vh",
            },
          },
        }}
      >
        <LibIuhDialogTitle
          component="div"
          sx={dialogTitleLayoutSx}
        >
          <LibIuhCenteredStack direction="row" spacing={1.5}>
            <LibIuhBoldText variant="h6">
              Xem trước dữ liệu nhập kho: {previewFile.name}
            </LibIuhBoldText>
            <LibIuhBoldChip size="small" color="primary" label={`${previewData.length} dòng`} />
          </LibIuhCenteredStack>
          <LibIuhIconButton size="small" onClick={onCancel} disabled={importing} sx={iconButtonColorSx}>
            <CloseIcon fontSize="small" />
          </LibIuhIconButton>
        </LibIuhDialogTitle>

        <LibIuhDialogContent sx={dialogContentPDisplaySx}>
          {/* Quick Summary Badges & Action */}
          <LibIuhStack
            direction={{ xs: "column", sm: "row" }}
            spacing={1}
            sx={stackAlignItemsJustifyContentSx}
          >
            <LibIuhWrappingStack direction="row" spacing={1}>
              <LibIuhSemiboldChip size="small" variant="filled" color="success" label={`Mới: ${newCount}`} />
              <LibIuhSemiboldChip size="small" variant="outlined" label={`Đã có sẵn: ${existsCount}`} />
              {warningCount > 0 && (
                <LibIuhSemiboldChip
                  size="small"
                  variant="filled"
                  color="warning"
                  label={`Cần lưu ý / Lỗi: ${warningCount}`}
                />
              )}
            </LibIuhWrappingStack>

            {selectedPreviewIndices.size > 0 && (
              <LibIuhButton
                size="small"
                color="error"
                variant="contained"
                startIcon={<DeleteIcon />}
                onClick={() => setDeletePreviewOpen(true)}
                sx={buttonContainedBorderRadiusTextTransformSx}
              >
                Xóa {selectedPreviewIndices.size} dòng đã chọn
              </LibIuhButton>
            )}
          </LibIuhStack>

          <LibIuhTableContainer
            component={LibIuhPaper}
            variant="outlined"
            sx={tableContainerOutlinedMaxHeightBorderRadiusSx}
          >
            <LibIuhTable size="small" stickyHeader sx={tableMinWidthSx}>
              <LibIuhTableHead>
                <LibIuhTableRow>
                  <LibIuhTableCell
                    padding="checkbox"
                    sx={tableCellFontWeightBorderBottomSx}
                  >
                    <LibIuhCheckbox
                      size="small"
                      indeterminate={
                        selectedPreviewIndices.size > 0 &&
                        selectedPreviewIndices.size < (previewData?.filter((r) => r.status !== "invalid").length ?? 0)
                      }
                      checked={
                        !!previewData?.length &&
                        selectedPreviewIndices.size === previewData.filter((r) => r.status !== "invalid").length
                      }
                      onChange={(_, checked) => {
                        if (checked) {
                          setSelectedPreviewIndices(
                            new Set(previewData.map((_, i) => i).filter((i) => previewData[i].status !== "invalid"))
                          );
                        } else {
                          setSelectedPreviewIndices(new Set());
                        }
                      }}
                    />
                  </LibIuhTableCell>
                  <LibIuhTableCell
                    sx={tableCellFontWeightBorderBottomSx2}
                  >
                    ISBN
                  </LibIuhTableCell>
                  <LibIuhTableCell
                    sx={tableCellFontWeightBorderBottomSx3}
                  >
                    Tên sách
                  </LibIuhTableCell>
                  <LibIuhTableCell
                    sx={tableCellFontWeightBorderBottomSx4}
                  >
                    Tác giả
                  </LibIuhTableCell>
                  <LibIuhTableCell
                    sx={tableCellFontWeightBorderBottomSx4}
                  >
                    NXB
                  </LibIuhTableCell>
                  <LibIuhTableCell
                    align="center"
                    sx={tableCellFontWeightBorderBottomSx5}
                  >
                    Số lượng
                  </LibIuhTableCell>
                  <LibIuhTableCell
                    sx={tableCellFontWeightBorderBottomSx2}
                  >
                    Đơn giá (VNĐ)
                  </LibIuhTableCell>
                  <LibIuhTableCell
                    sx={tableCellFontWeightBorderBottomSx6}
                  >
                    Mã vạch mẫu
                  </LibIuhTableCell>
                  <LibIuhTableCell
                    sx={tableCellFontWeightBorderBottomSx7}
                  >
                    Trạng thái
                  </LibIuhTableCell>
                  <LibIuhTableCell
                    align="center"
                    sx={tableCellFontWeightBorderBottomSx8}
                  >
                    Xóa
                  </LibIuhTableCell>
                </LibIuhTableRow>
              </LibIuhTableHead>
              <LibIuhTableBody>
                {previewData.length === 0 ? (
                  <LibIuhTableRow>
                    <LibIuhTableCell colSpan={10} align="center" sx={tableCellPyColorSx}>
                      Không có dòng nào
                    </LibIuhTableCell>
                  </LibIuhTableRow>
                ) : (
                  previewData.slice(0, 50).map((row, index) => {
                    const isSelected = selectedPreviewIndices.has(index);
                    const isInvalid = row.status === "invalid";
                    return (
                      <LibIuhTableRow
                        key={`${row.isbn}-${index}`}
                        selected={isInvalid || isSelected}
                        sx={{
                          "&:hover .preview-delete-btn": { opacity: 1 },
                          "& > td": { py: 0.75 },
                          cursor: isInvalid ? "default" : "pointer",
                        }}
                      >
                        <LibIuhTableCell padding="checkbox">
                          <LibIuhCheckbox
                            size="small"
                            checked={isSelected}
                            disabled={isInvalid}
                            onChange={(_, checked) => {
                              const newSet = new Set(selectedPreviewIndices);
                              if (checked) newSet.add(index);
                              else newSet.delete(index);
                              setSelectedPreviewIndices(newSet);
                            }}
                            onClick={(e) => e.stopPropagation()}
                          />
                        </LibIuhTableCell>
                        <LibIuhTableCell sx={tableCellFontFamilyPySx}>
                          {row.isbn || "-"}
                        </LibIuhTableCell>
                        <LibIuhTableCell sx={tableCellPyFontWeightSx}>{row.title || "-"}</LibIuhTableCell>
                        <LibIuhTableCell sx={tableCellPyColorSx2}>{row.author || "-"}</LibIuhTableCell>
                        <LibIuhTableCell sx={tableCellPyColorSx2}>{row.publisher || "-"}</LibIuhTableCell>
                        <LibIuhTableCell align="center" sx={tableCellPyFontWeightSx2}>
                          {row.quantity}
                        </LibIuhTableCell>
                        <LibIuhTableCell sx={tableCellPyMinWidthSx}>
                          <LibIuhTextField
                            size="small"
                            variant="standard"
                            value={row.price != null ? row.price : ""}
                            placeholder="Chưa đặt"
                            type="number"
                            onClick={(e: React.MouseEvent) => e.stopPropagation()}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                              const val = e.target.value === "" ? null : Number(e.target.value);
                              setPreviewData((prev) => {
                                if (!prev) return prev;
                                const next = [...prev];
                                next[index] = { ...next[index], price: val };
                                return next;
                              });
                            }}
                            slotProps={{
                              input: {
                                endAdornment: (
                                  <LibIuhTypography variant="caption" sx={typographyCaptionColorMlSx}>
                                    đ
                                  </LibIuhTypography>
                                ),
                                sx: { fontSize: "0.85rem", fontWeight: 600 },
                              },
                            }}
                            sx={textFieldStandardWidthSx}
                          />
                        </LibIuhTableCell>
                        <LibIuhTableCell sx={tableCellPySx}>
                          <BarcodeRangeList barcodes={row.barcodes} />
                        </LibIuhTableCell>
                        <LibIuhTableCell sx={tableCellPySx}>
                          <LibIuhChip size="small" color={statusColor(row.status)} label={statusLabel(row.status)} />
                        </LibIuhTableCell>
                        <LibIuhTableCell align="center" sx={tableCellPySx}>
                          <LibIuhIconButton
                            className="preview-delete-btn"
                            size="small"
                            sx={iconButtonOpacityTransitionSx}
                            onClick={(e) => {
                              e.stopPropagation();
                              setPreviewData(previewData.filter((_, i) => i !== index));
                              setSelectedPreviewIndices((prev) => {
                                const next = new Set<number>();
                                prev.forEach((v) => {
                                  if (v < index) next.add(v);
                                  else if (v > index) next.add(v - 1);
                                });
                                return next;
                              });
                              showNotice("info", "Đã xóa dòng");
                            }}
                          >
                            <DeleteIcon fontSize="small" color="error" />
                          </LibIuhIconButton>
                        </LibIuhTableCell>
                      </LibIuhTableRow>
                    );
                  })
                )}
              </LibIuhTableBody>
            </LibIuhTable>
          </LibIuhTableContainer>
        </LibIuhDialogContent>

        <LibIuhDialogActions sx={dialogActionsPxPySx}>
          <LibIuhButton variant="outlined" onClick={onCancel} disabled={importing}>
            Hủy
          </LibIuhButton>
          <LibIuhButton
            variant="contained"
            startIcon={<CheckIcon />}
            onClick={onImport}
            disabled={importing}
          >
            {importing ? "Đang nhập..." : "Xác nhận nhập kho"}
          </LibIuhButton>
        </LibIuhDialogActions>
      </LibIuhDialog>

      <LibIuhDialog open={deletePreviewOpen} onClose={() => setDeletePreviewOpen(false)} maxWidth="sm" fullWidth>
        <LibIuhDialogTitle sx={dialogTitleLayoutSx2}>
          <AlertIcon sx={alertIconColorSx} />
          Xóa {selectedPreviewIndices.size} dòng khỏi danh sách?
        </LibIuhDialogTitle>
        <LibIuhDialogContent>
          <LibIuhStack spacing={2} sx={stackMtSx}>
            <LibIuhTypography variant="body2" color="text.secondary">
              Các dòng sau sẽ bị xóa khỏi danh sách trước khi nhập:
            </LibIuhTypography>
            <LibIuhBox sx={boxMaxHeightOverflowSx}>
              {previewData?.filter((_, i) => selectedPreviewIndices.has(i)).slice(0, 10).map((row, idx) => (
                <LibIuhStack key={idx} direction="row" spacing={1} sx={stackPyAlignItemsSx}>
                  <LibIuhTypography variant="body2" sx={typographyBody2FontFamilyColorSx}>
                    {row.isbn}
                  </LibIuhTypography>
                  <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFlexSx} noWrap>
                    {row.title || "Không có tên"}
                  </LibIuhTypography>
                  <LibIuhTypography variant="caption" color="text.secondary">
                    SL: {row.quantity}
                  </LibIuhTypography>
                </LibIuhStack>
              ))}
              {selectedPreviewIndices.size > 10 ? (
                <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionDisplayMtSx}>
                  ... và {selectedPreviewIndices.size - 10} dòng khác
                </LibIuhTypography>
              ) : null}
            </LibIuhBox>
          </LibIuhStack>
        </LibIuhDialogContent>
        <LibIuhDialogActions>
          <LibIuhButton onClick={() => setDeletePreviewOpen(false)}>Hủy</LibIuhButton>
          <LibIuhButton
            variant="contained"
            color="error"
            startIcon={<DeleteIcon />}
            onClick={() => {
              setPreviewData(previewData.filter((_, i) => !selectedPreviewIndices.has(i)));
              setSelectedPreviewIndices(new Set());
              setDeletePreviewOpen(false);
              showNotice("info", `Đã xóa ${selectedPreviewIndices.size} dòng`);
            }}
          >
            Xóa {selectedPreviewIndices.size} dòng
          </LibIuhButton>
        </LibIuhDialogActions>
      </LibIuhDialog>
    </>
  );
}
