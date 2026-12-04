"use client";



import { LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhCard, LibIuhChip, LibIuhCircularProgress, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogTitle, LibIuhDivider, LibIuhFormControl, LibIuhIconButton, LibIuhInputAdornment, LibIuhLinearProgress, LibIuhPaper, LibIuhRadio, LibIuhRadioGroup, LibIuhStack, LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableContainer, LibIuhTableHead, LibIuhTablePagination, LibIuhTableRow, LibIuhTextField, LibIuhTooltip, LibIuhTypography, LibIuhCenteredStack, LibIuhSpacedStack, LibIuhSemiboldText, LibIuhStartAlignedStack, LibIuhBoldText, LibIuhSemiboldChip, LibIuhBoldChip, LibIuhWrappingStack, LibIuhSemiboldTableCell, LibIuhBlockText, LibIuhBoldTableCell } from "@/shared/primitives";
import React, { useMemo, useRef, useState } from "react";
import { CardActionArea, Fade, Step, StepLabel, Stepper, alpha, useTheme } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CloudUploadIcon from "@mui/icons-material/CloudUploadOutlined";
import FileDownloadIcon from "@mui/icons-material/FileDownloadOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutlineOutlined";
import WarningAmberIcon from "@mui/icons-material/WarningAmberOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";
import InsertDriveFileOutlinedIcon from "@mui/icons-material/InsertDriveFileOutlined";
import TableViewOutlinedIcon from "@mui/icons-material/TableViewOutlined";
import RefreshIcon from "@mui/icons-material/Refresh";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import api, { getErrorMessage } from "@/lib/api-client";
import type {
  PatronImportErrorItem,
  PatronImportPreviewResponse,
  PatronImportPreviewRow,
  PatronImportResponse,
} from "@/lib/types";
import { styled } from "@mui/material/styles";

const tableViewOutlinedIconFontSizeSx = { fontSize: 26 } as const;
const typographyH6FontWeightLineHeightSx = { fontWeight: 700, lineHeight: 1.2 } as const;
const iconButtonColorSx = { color: "text.secondary" } as const;
const LibIuhIconButtonColor = styled(LibIuhIconButton)(({ theme }) => theme.unstable_sx(iconButtonColorSx)) as typeof LibIuhIconButton;
const dialogContentPFlexSx = { p: 3, flex: 1, overflowY: "auto", display: "flex", flexDirection: "column" } as const;
const alertMbBorderRadiusSx = { mb: 2.5, borderRadius: 2 } as const;
const inputDisplayStyle = { display: "none" } as const;
const cloudUploadIconFontSizeSx = { fontSize: 36 } as const;
const typographyH6FontWeightMbSx = { fontWeight: 700, mb: 0.5 } as const;
const buttonOutlinedBorderRadiusFontWeightSx = { borderRadius: 2, fontWeight: 600, textTransform: "none" } as const;
const LibIuhButtonOutlinedBorderRadiusFontWeight = styled(LibIuhButton)(({ theme }) => theme.unstable_sx(buttonOutlinedBorderRadiusFontWeightSx)) as typeof LibIuhButton;
const typographySubtitle2LayoutSx = { fontWeight: 700, mb: 1.5, display: "flex", alignItems: "center", gap: 1 } as const;
const boxDisplayFlexWrapSx = { display: "flex", flexWrap: "wrap", gap: 1 } as const;
const typographyCaptionDisplayMtSx = { display: "block", mt: 1.5 } as const;
const alertBorderRadiusSx = { borderRadius: 2.5 } as const;
const typographyBody2LineHeightSx = { lineHeight: 1.6 } as const;
const boxLayoutSx = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr 1fr", md: "1.2fr 1fr 1fr 1fr" },
  gap: 1.75,
} as const;
const typographyH5FontWeightMtSx = { fontWeight: 700, mt: 0.25 } as const;
const typographyCaptionColorFontWeightSx = { color: "success.dark", fontWeight: 700 } as const;
const checkCircleRoundedIconFontSizeSx = { fontSize: 18 } as const;
const typographyH5FontWeightColorSx = { fontWeight: 700, color: "success.main", mt: 0.25 } as const;
const typographyCaptionColorSx = { color: "success.dark" } as const;
const typographyCaptionColorFontWeightSx2 = { color: "warning.dark", fontWeight: 700 } as const;
const typographyH5FontWeightColorSx2 = { fontWeight: 700, color: "warning.main", mt: 0.25 } as const;
const typographyCaptionColorSx2 = { color: "warning.dark" } as const;
const typographyCaptionColorFontWeightSx3 = { color: "error.dark", fontWeight: 700 } as const;
const typographyH5FontWeightColorSx3 = { fontWeight: 700, color: "error.main", mt: 0.25 } as const;
const typographyCaptionColorSx3 = { color: "error.dark" } as const;
const typographySubtitle2FontWeightMbSx = { fontWeight: 700, mb: 1 } as const;
const boxLayoutSx2 = { display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 1.5, width: "100%" } as const;
const cardActionAreaPSx = { p: 1.75 } as const;
const radioPMtSx = { p: 0.25, mt: 0.25 } as const;
const typographyCaptionFontWeightColorSx = { fontWeight: 700, color: "text.secondary", mr: 0.5 } as const;
const textFieldWidthSx = { width: { xs: "100%", sm: 280 } } as const;
const tableCellFontWeightBgcolorSx = { fontWeight: 700, bgcolor: "background.paper" } as const;
const tableCellPyColorSx = { py: 5, color: "text.secondary" } as const;
const tableCellColorFontWeightSx = { color: "text.secondary", fontWeight: 600 } as const;
const typographyCaptionColorDisplaySx = { color: "primary.main", display: "block" } as const;
const boxPSx = { p: 0.5 } as const;
const typographyCaptionFontWeightDisplaySx = { fontWeight: 700, display: "block" } as const;
const chipFontWeightFontSizeSx = { fontWeight: 700, fontSize: "0.75rem", cursor: "help" } as const;
const chipFontWeightFontSizeSx2 = { fontWeight: 700, fontSize: "0.75rem" } as const;
const boxLayoutSx3 = { display: "flex", justifyContent: "space-between", alignItems: "center" } as const;
const tablePaginationBorderSx = { border: "none" } as const;
const alertBorderRadiusSx2 = { borderRadius: 2 } as const;
const boxLayoutSx4 = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr 1fr", sm: "1fr 1fr 1fr 1fr" },
  gap: 1.5,
} as const;
const cardOutlinedPTextAlignSx = { p: 2, textAlign: "center", borderRadius: 2.5 } as const;
const typographyH4FontWeightMtSx = { fontWeight: 700, mt: 0.5 } as const;
const typographyH4FontWeightColorSx = { fontWeight: 700, color: "success.main", mt: 0.5 } as const;
const typographyCaptionColorFontWeightSx4 = { color: "primary.dark", fontWeight: 700 } as const;
const typographyH4FontWeightColorSx2 = { fontWeight: 700, color: "primary.main", mt: 0.5 } as const;
const typographySubtitle2FontWeightColorSx = { fontWeight: 700, color: "error.main" } as const;
const buttonOutlinedTextTransformBorderRadiusSx = { textTransform: "none", borderRadius: 1.5 } as const;
const tableCellFontWeightColorSx = { fontWeight: 700, color: "text.primary" } as const;
const tableCellColorSx = { color: "error.main" } as const;
const buttonFontWeightPxSx = { fontWeight: 600, px: 2.5 } as const;
const buttonContainedBorderRadiusPxSx = {
  borderRadius: 2,
  px: 3.5,
  py: 1,
  fontWeight: 700,
  boxShadow: "0 2px 8px rgba(48, 79, 254,0.25)",
} as const;
const LibIuhButtonContainedBorderRadiusPx = styled(LibIuhButton)(({ theme }) => theme.unstable_sx(buttonContainedBorderRadiusPxSx)) as typeof LibIuhButton;
const buttonContainedBorderRadiusPxSx2 = {
  borderRadius: 2,
  px: 4,
  py: 1,
  fontWeight: 700,
} as const;

interface PatronImportWizardProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const STEPS = ["Chọn file Excel", "Xem trước dữ liệu", "Báo cáo kết quả"];

const ERROR_LABELS: Record<string, string> = {
  missing_field: "Thiếu trường bắt buộc (MSSV hoặc Họ tên)",
  invalid_phone: "SĐT không hợp lệ (cần đúng 10 số, bắt đầu bằng 0)",
  invalid_email: "Email không đúng định dạng",
  duplicate_in_file: "Trùng lặp MSSV/Email/CCCD ngay trong file",
  duplicate_email: "Email này đã được dùng bởi tài khoản khác trong hệ thống",
  duplicate_identity: "Số CCCD đã tồn tại trong hệ thống",
  duplicate_student_code: "Mã sinh viên đã tồn tại trong hệ thống",
  card_conflict: "Mã thẻ THV-[MSSV] trùng với thẻ đã cấp cho người khác",
  create_failed: "Lỗi hệ thống khi tạo tài khoản",
  update_failed: "Lỗi hệ thống khi cập nhật thông tin",
};

export default function PatronImportWizard({
  open,
  onClose,
  onSuccess,
}: PatronImportWizardProps) {
  const theme = useTheme();
  const [activeStep, setActiveStep] = useState(0);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Preview state
  const [previewData, setPreviewData] = useState<PatronImportPreviewResponse | null>(null);
  const [mode, setMode] = useState<"skip" | "update">("skip");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "new" | "exists" | "error">("all");

  // Pagination for Preview table
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Result state
  const [result, setResult] = useState<PatronImportResponse | null>(null);
  const [copiedErrors, setCopiedErrors] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleReset = () => {
    setActiveStep(0);
    setFile(null);
    setPreviewData(null);
    setResult(null);
    setError(null);
    setLoading(false);
    setMode("skip");
    setSearchQuery("");
    setStatusFilter("all");
    setPage(0);
    setCopiedErrors(false);
  };

  const handleClose = () => {
    handleReset();
    onClose();
  };

  const handleDownloadTemplate = async () => {
    try {
      const blob = await api.downloadPatronTemplate();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "patron_import_template.xlsx";
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      setError(getErrorMessage(err) || "Không thể tải file mẫu");
    }
  };

  const handleDownloadSample100 = () => {
    const a = document.createElement("a");
    a.href = "/patron_test_100.xlsx";
    a.download = "patron_test_100.xlsx";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      if (selected.size > 5 * 1024 * 1024) {
        setError("Dung lượng file tối đa là 5MB");
        return;
      }
      setFile(selected);
      setError(null);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) {
      if (dropped.size > 5 * 1024 * 1024) {
        setError("Dung lượng file tối đa là 5MB");
        return;
      }
      setFile(dropped);
      setError(null);
    }
  };

  const handleProceedToPreview = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const res = await api.previewPatronImport(file);
      setPreviewData(res);
      setPage(0);
      setActiveStep(1);
    } catch (err) {
      setError(getErrorMessage(err) || "Lỗi đọc file Excel");
    } finally {
      setLoading(false);
    }
  };

  const handleExecuteImport = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const res = await api.executePatronImport(file, mode);
      setResult(res);
      setActiveStep(2);
      onSuccess();
    } catch (err) {
      setError(getErrorMessage(err) || "Lỗi xử lý import");
    } finally {
      setLoading(false);
    }
  };

  // Filter & Search preview rows
  const filteredPreviewRows = useMemo(() => {
    if (!previewData?.preview) return [];
    let list = previewData.preview;

    if (statusFilter !== "all") {
      list = list.filter((r) => r.status === statusFilter);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (r) =>
          r.student_code.toLowerCase().includes(q) ||
          r.full_name.toLowerCase().includes(q) ||
          (r.class_name && r.class_name.toLowerCase().includes(q)) ||
          r.email.toLowerCase().includes(q) ||
          (r.phone && r.phone.toLowerCase().includes(q)) ||
          (r.identity_number && r.identity_number.toLowerCase().includes(q))
      );
    }

    return list;
  }, [previewData, statusFilter, searchQuery]);

  const paginatedPreviewRows = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredPreviewRows.slice(start, start + rowsPerPage);
  }, [filteredPreviewRows, page, rowsPerPage]);

  const handleCopyErrors = () => {
    if (!result?.errors || result.errors.length === 0) return;
    const text = result.errors
      .map(
        (e) =>
          `Dòng ${e.row} [${e.student_code || "N/A"}]: ${
            ERROR_LABELS[e.code] || e.message
          }`
      )
      .join("\n");
    navigator.clipboard.writeText(text);
    setCopiedErrors(true);
    setTimeout(() => setCopiedErrors(false), 2500);
  };

  return (
    <LibIuhDialog
      open={open}
      onClose={handleClose}
      maxWidth="lg"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: 3.5,
            maxHeight: "92vh",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            boxShadow: theme.palette.mode === "dark"
              ? "0 24px 48px rgba(0,0,0,0.7)"
              : "0 24px 48px rgba(10,37,64,0.18)",
            border: `1px solid ${theme.palette.divider}`,
          },
        },
      }}
    >
      {/* DIALOG HEADER */}
      <LibIuhDialogTitle
        component="div"
        sx={{
          m: 0,
          px: 3,
          py: 2.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `1px solid ${theme.palette.divider}`,
          background: theme.palette.mode === "dark"
            ? "linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)"
            : "linear-gradient(135deg, rgba(48, 79, 254,0.04) 0%, rgba(10,37,64,0.03) 100%)",
        }}
      >
        <LibIuhCenteredStack direction="row" spacing={1.75}>
          <LibIuhAvatar
            sx={{
              bgcolor: alpha(theme.palette.primary.main, 0.12),
              color: "primary.main",
              width: 44,
              height: 44,
              borderRadius: 1,
            }}
          >
            <TableViewOutlinedIcon sx={tableViewOutlinedIconFontSizeSx} />
          </LibIuhAvatar>
          <LibIuhBox>
            <LibIuhTypography variant="h6" sx={typographyH6FontWeightLineHeightSx}>
              Import Độc Giả Hàng Loạt Bằng Excel
            </LibIuhTypography>
            <LibIuhTypography variant="caption" color="text.secondary">
              Tải danh sách sinh viên đầu khóa vào hệ thống và khởi tạo tài khoản tự động
            </LibIuhTypography>
          </LibIuhBox>
        </LibIuhCenteredStack>
        <LibIuhIconButtonColor onClick={handleClose} size="small" aria-label="close">
          <CloseIcon />
        </LibIuhIconButtonColor>
      </LibIuhDialogTitle>

      {/* STEPPER BAR */}
      <LibIuhBox
        sx={{
          px: 4,
          py: 1.75,
          bgcolor: theme.palette.mode === "dark" ? "background.default" : alpha(theme.palette.grey[100], 0.7),
          borderBottom: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Stepper activeStep={activeStep}>
          {STEPS.map((label, idx) => (
            <Step key={label} completed={activeStep > idx}>
              <StepLabel
                slotProps={{
                  stepIcon: {
                    sx: {
                      "&.Mui-active": { color: "primary.main" },
                      "&.Mui-completed": { color: "success.main" },
                    },
                  },
                }}
              >
                <LibIuhTypography variant="body2" sx={{ fontWeight: activeStep === idx ? 700 : 500 }}>
                  {label}
                </LibIuhTypography>
              </StepLabel>
            </Step>
          ))}
        </Stepper>
      </LibIuhBox>

      {/* CONTENT AREA */}
      <LibIuhDialogContent sx={dialogContentPFlexSx}>
        {error && (
          <LibIuhAlert severity="error" sx={alertMbBorderRadiusSx} onClose={() => setError(null)}>
            {error}
          </LibIuhAlert>
        )}

        {/* ── STEP 0: CHỌN FILE ──────────────────────────────────────────────── */}
        {activeStep === 0 && (
          <Fade in timeout={300}>
            <LibIuhStack spacing={3}>
              {/* Dropzone */}
              <LibIuhBox
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                sx={{
                  border: "2px dashed",
                  borderColor: file ? "primary.main" : "divider",
                  borderRadius: 3.5,
                  p: { xs: 4, md: 5 },
                  textAlign: "center",
                  bgcolor: file
                    ? alpha(theme.palette.primary.main, 0.04)
                    : theme.palette.mode === "dark"
                    ? "background.paper"
                    : LIB_IUH_LEGACY_COLORS["#FAFBFC"],
                  cursor: "pointer",
                  transition: "all 0.25s ease",
                  "&:hover": {
                    borderColor: "primary.main",
                    bgcolor: alpha(theme.palette.primary.main, 0.06),
                    transform: "translateY(-1px)",
                  },
                }}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept=".xlsx,.xls"
                  style={inputDisplayStyle}
                />
                <LibIuhAvatar
                  sx={{
                    width: 64,
                    height: 64,
                    mx: "auto",
                    mb: 1.75,
                    bgcolor: file ? alpha(theme.palette.primary.main, 0.15) : alpha(theme.palette.grey[500], 0.1),
                    color: file ? "primary.main" : "text.secondary",
                  }}
                >
                  <CloudUploadIcon sx={cloudUploadIconFontSizeSx} />
                </LibIuhAvatar>

                {file ? (
                  <LibIuhBox>
                    <LibIuhTypography variant="h6" sx={typographyH6FontWeightMbSx}>
                      {file.name}
                    </LibIuhTypography>
                    <LibIuhTypography variant="body2" color="text.secondary">
                      Dung lượng: {(file.size / 1024).toFixed(1)} KB — Bấm vào đây nếu muốn chọn file khác
                    </LibIuhTypography>
                  </LibIuhBox>
                ) : (
                  <LibIuhBox>
                    <LibIuhTypography variant="h6" sx={typographyH6FontWeightMbSx}>
                      Kéo thả file Excel vào đây hoặc bấm để chọn file
                    </LibIuhTypography>
                    <LibIuhTypography variant="body2" color="text.secondary">
                      Hỗ trợ định dạng chuẩn <b>.xlsx, .xls</b> (Tối đa 2000 dòng, dung lượng file ≤ 5MB)
                    </LibIuhTypography>
                  </LibIuhBox>
                )}
              </LibIuhBox>

              {/* Action Downloads */}
              <LibIuhSpacedStack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                <LibIuhStack direction="row" spacing={1.5}>
                  <LibIuhButtonOutlinedBorderRadiusFontWeight
                    variant="outlined"
                    startIcon={<FileDownloadIcon />}
                    onClick={handleDownloadTemplate}
                  >
                    Tải file Excel mẫu (.xlsx)
                  </LibIuhButtonOutlinedBorderRadiusFontWeight>
                  <LibIuhButtonOutlinedBorderRadiusFontWeight
                    variant="text"
                    color="secondary"
                    startIcon={<InsertDriveFileOutlinedIcon />}
                    onClick={handleDownloadSample100}
                  >
                    Tải file test mẫu (100 độc giả)
                  </LibIuhButtonOutlinedBorderRadiusFontWeight>
                </LibIuhStack>

                {file && (
                  <LibIuhSemiboldChip
                    icon={<InsertDriveFileOutlinedIcon />}
                    label={`${file.name} (${(file.size / 1024).toFixed(1)} KB)`}
                    color="primary"
                    variant="outlined"
                    onDelete={() => setFile(null)}
                  />
                )}
              </LibIuhSpacedStack>

              {/* Supported Columns Guide */}
              <LibIuhPaper
                variant="outlined"
                sx={{
                  p: 2.5,
                  borderRadius: 1,
                  bgcolor: theme.palette.mode === "dark" ? "background.paper" : LIB_IUH_LEGACY_COLORS["#FCFCFD"],
                }}
              >
                <LibIuhTypography variant="subtitle2" sx={typographySubtitle2LayoutSx}>
                  <InfoOutlinedIcon fontSize="small" color="primary" /> Cấu trúc các cột trong file Excel:
                </LibIuhTypography>
                <LibIuhBox sx={boxDisplayFlexWrapSx}>
                  <LibIuhBoldChip size="small" label="Mã sinh viên *" color="primary" variant="filled" />
                  <LibIuhBoldChip size="small" label="Họ và tên *" color="primary" variant="filled" />
                  <LibIuhChip size="small" label="Lớp" variant="outlined" />
                  <LibIuhChip size="small" label="Khóa học / Niên khóa" variant="outlined" />
                  <LibIuhChip size="small" label="Email (Tùy chọn)" variant="outlined" />
                  <LibIuhChip size="small" label="Số điện thoại (10 số)" variant="outlined" />
                  <LibIuhChip size="small" label="CCCD/CMND" variant="outlined" />
                  <LibIuhChip size="small" label="Hạn thẻ (YYYY-MM-DD)" variant="outlined" />
                </LibIuhBox>
                <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionDisplayMtSx}>
                  * Cột có dấu sao bắt buộc phải có dữ liệu. Email để trống sẽ tự động cấp theo định dạng <code>[mssv]@library.local</code>.
                </LibIuhTypography>
              </LibIuhPaper>

              {/* Policy Alert */}
              <LibIuhAlert severity="info" sx={alertBorderRadiusSx}>
                <LibIuhTypography variant="subtitle2" sx={typographyH6FontWeightMbSx}>
                  Chính sách tài khoản sinh viên được tạo tự động:
                </LibIuhTypography>
                <LibIuhTypography variant="body2" sx={typographyBody2LineHeightSx}>
                  • <b>Mật khẩu mặc định:</b> Cấp mã mặc định <b>11111111</b>. Độc giả bắt buộc phải đổi mật khẩu ở lần đăng nhập đầu tiên.
                  <br />
                  • <b>Mã thẻ thư viện:</b> Tự động sinh tiền tố chuẩn <b>THV-[MSSV]</b> với trạng thái hoạt động ngay lập tức.
                </LibIuhTypography>
              </LibIuhAlert>
            </LibIuhStack>
          </Fade>
        )}

        {/* ── STEP 1: XEM TRƯỚC & THẨM ĐỊNH (REVIEW KHI IMPORT) ─────────────────── */}
        {activeStep === 1 && previewData && (
          <Fade in timeout={300}>
            <LibIuhStack spacing={2.5}>
              {/* 4 KPI METRIC CARDS */}
              <LibIuhBox
                sx={boxLayoutSx}
              >
                {/* Total */}
                <LibIuhCard
                  variant="outlined"
                  sx={{
                    p: 2,
                    borderRadius: 1,
                    bgcolor: theme.palette.mode === "dark" ? "background.paper" : LIB_IUH_LEGACY_COLORS["#F8FAFC"],
                  }}
                >
                  <LibIuhSemiboldText variant="caption" color="text.secondary">
                    TỔNG SỐ DÒNG
                  </LibIuhSemiboldText>
                  <LibIuhTypography variant="h5" sx={typographyH5FontWeightMtSx}>
                    {previewData.total_rows}
                  </LibIuhTypography>
                  <LibIuhTypography variant="caption" color="text.secondary">
                    Đã đọc từ file
                  </LibIuhTypography>
                </LibIuhCard>

                {/* New */}
                <LibIuhCard
                  variant="outlined"
                  onClick={() => setStatusFilter(statusFilter === "new" ? "all" : "new")}
                  sx={{
                    p: 2,
                    borderRadius: 1,
                    cursor: "pointer",
                    borderColor: statusFilter === "new" ? "success.main" : "divider",
                    bgcolor: alpha(theme.palette.success.main, 0.06),
                    transition: "all 0.2s",
                    "&:hover": { borderColor: "success.main" },
                  }}
                >
                  <LibIuhSpacedStack direction="row">
                    <LibIuhTypography variant="caption" sx={typographyCaptionColorFontWeightSx}>
                      BẢN GHI MỚI
                    </LibIuhTypography>
                    <CheckCircleRoundedIcon color="success" sx={checkCircleRoundedIconFontSizeSx} />
                  </LibIuhSpacedStack>
                  <LibIuhTypography variant="h5" sx={typographyH5FontWeightColorSx}>
                    {previewData.summary.new}
                  </LibIuhTypography>
                  <LibIuhTypography variant="caption" sx={typographyCaptionColorSx}>
                    Sẵn sàng tạo mới
                  </LibIuhTypography>
                </LibIuhCard>

                {/* Exists */}
                <LibIuhCard
                  variant="outlined"
                  onClick={() => setStatusFilter(statusFilter === "exists" ? "all" : "exists")}
                  sx={{
                    p: 2,
                    borderRadius: 1,
                    cursor: "pointer",
                    borderColor: statusFilter === "exists" ? "warning.main" : "divider",
                    bgcolor: alpha(theme.palette.warning.main, 0.08),
                    transition: "all 0.2s",
                    "&:hover": { borderColor: "warning.main" },
                  }}
                >
                  <LibIuhSpacedStack direction="row">
                    <LibIuhTypography variant="caption" sx={typographyCaptionColorFontWeightSx2}>
                      BẢN GHI ĐÃ CÓ
                    </LibIuhTypography>
                    <WarningAmberIcon color="warning" sx={checkCircleRoundedIconFontSizeSx} />
                  </LibIuhSpacedStack>
                  <LibIuhTypography variant="h5" sx={typographyH5FontWeightColorSx2}>
                    {previewData.summary.exists}
                  </LibIuhTypography>
                  <LibIuhTypography variant="caption" sx={typographyCaptionColorSx2}>
                    Đã có MSSV trong DB
                  </LibIuhTypography>
                </LibIuhCard>

                {/* Error */}
                <LibIuhCard
                  variant="outlined"
                  onClick={() => setStatusFilter(statusFilter === "error" ? "all" : "error")}
                  sx={{
                    p: 2,
                    borderRadius: 1,
                    cursor: "pointer",
                    borderColor: statusFilter === "error" ? "error.main" : "divider",
                    bgcolor: alpha(theme.palette.error.main, 0.06),
                    transition: "all 0.2s",
                    "&:hover": { borderColor: "error.main" },
                  }}
                >
                  <LibIuhSpacedStack direction="row">
                    <LibIuhTypography variant="caption" sx={typographyCaptionColorFontWeightSx3}>
                      BẢN GHI LỖI
                    </LibIuhTypography>
                    <ErrorOutlineIcon color="error" sx={checkCircleRoundedIconFontSizeSx} />
                  </LibIuhSpacedStack>
                  <LibIuhTypography variant="h5" sx={typographyH5FontWeightColorSx3}>
                    {previewData.summary.error}
                  </LibIuhTypography>
                  <LibIuhTypography variant="caption" sx={typographyCaptionColorSx3}>
                    Sẽ được tự động bỏ qua
                  </LibIuhTypography>
                </LibIuhCard>
              </LibIuhBox>

              {/* STRATEGY SELECTOR CARDS */}
              <LibIuhBox>
                <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightMbSx}>
                  Chiến lược xử lý khi sinh viên đã tồn tại:
                </LibIuhTypography>
                <LibIuhRadioGroup row value={mode} onChange={(e) => setMode(e.target.value as "skip" | "update")}>
                  <LibIuhBox sx={boxLayoutSx2}>
                    <LibIuhCard
                      variant="outlined"
                      sx={{
                        borderRadius: 1,
                        borderColor: mode === "skip" ? "primary.main" : "divider",
                        bgcolor: mode === "skip" ? alpha(theme.palette.primary.main, 0.04) : "background.paper",
                        transition: "all 0.2s",
                      }}
                    >
                      <CardActionArea onClick={() => setMode("skip")} sx={cardActionAreaPSx}>
                        <LibIuhStartAlignedStack direction="row" spacing={1.5}>
                          <LibIuhRadio checked={mode === "skip"} value="skip" sx={radioPMtSx} />
                          <LibIuhBox>
                            <LibIuhBoldText variant="subtitle2">
                              Bỏ qua (Giữ nguyên độc giả cũ)
                            </LibIuhBoldText>
                            <LibIuhTypography variant="caption" color="text.secondary">
                              Khuyên dùng: Chỉ thêm các độc giả mới, bảo toàn tuyệt đối mọi thông tin sinh viên đã có.
                            </LibIuhTypography>
                          </LibIuhBox>
                        </LibIuhStartAlignedStack>
                      </CardActionArea>
                    </LibIuhCard>

                    <LibIuhCard
                      variant="outlined"
                      sx={{
                        borderRadius: 1,
                        borderColor: mode === "update" ? "primary.main" : "divider",
                        bgcolor: mode === "update" ? alpha(theme.palette.primary.main, 0.04) : "background.paper",
                        transition: "all 0.2s",
                      }}
                    >
                      <CardActionArea onClick={() => setMode("update")} sx={cardActionAreaPSx}>
                        <LibIuhStartAlignedStack direction="row" spacing={1.5}>
                          <LibIuhRadio checked={mode === "update"} value="update" sx={radioPMtSx} />
                          <LibIuhBox>
                            <LibIuhBoldText variant="subtitle2">
                              Cập nhật (Lớp, Khóa học, SĐT, Email, Hạn thẻ)
                            </LibIuhBoldText>
                            <LibIuhTypography variant="caption" color="text.secondary">
                              Cập nhật thông tin lớp, khóa, hạn thẻ cho sinh viên đã có. Mật khẩu và mã thẻ được giữ nguyên.
                            </LibIuhTypography>
                          </LibIuhBox>
                        </LibIuhStartAlignedStack>
                      </CardActionArea>
                    </LibIuhCard>
                  </LibIuhBox>
                </LibIuhRadioGroup>
              </LibIuhBox>

              {/* SEARCH & FILTER CONTROLS */}
              <LibIuhSpacedStack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                <LibIuhWrappingStack direction="row" spacing={1}>
                  <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx}>
                    Lọc bảng:
                  </LibIuhTypography>
                  <LibIuhSemiboldChip
                    size="small"
                    label={`Tất cả (${previewData.preview.length})`}
                    color={statusFilter === "all" ? "primary" : "default"}
                    variant={statusFilter === "all" ? "filled" : "outlined"}
                    onClick={() => { setStatusFilter("all"); setPage(0); }}
                  />
                  <LibIuhSemiboldChip
                    size="small"
                    label={`Mới: ${previewData.summary.new}`}
                    color={statusFilter === "new" ? "success" : "default"}
                    variant={statusFilter === "new" ? "filled" : "outlined"}
                    onClick={() => { setStatusFilter("new"); setPage(0); }}
                  />
                  <LibIuhSemiboldChip
                    size="small"
                    label={`Đã có sẵn: ${previewData.summary.exists}`}
                    color={statusFilter === "exists" ? "warning" : "default"}
                    variant={statusFilter === "exists" ? "filled" : "outlined"}
                    onClick={() => { setStatusFilter("exists"); setPage(0); }}
                  />
                  <LibIuhSemiboldChip
                    size="small"
                    label={`Lỗi: ${previewData.summary.error}`}
                    color={statusFilter === "error" ? "error" : "default"}
                    variant={statusFilter === "error" ? "filled" : "outlined"}
                    onClick={() => { setStatusFilter("error"); setPage(0); }}
                  />
                </LibIuhWrappingStack>

                <LibIuhTextField
                  size="small"
                  placeholder="Tìm theo MSSV, Họ tên, Lớp..."
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setPage(0); }}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <LibIuhInputAdornment position="start">
                          <SearchIcon fontSize="small" sx={iconButtonColorSx} />
                        </LibIuhInputAdornment>
                      ),
                      endAdornment: searchQuery ? (
                        <LibIuhInputAdornment position="end">
                          <LibIuhIconButton size="small" onClick={() => setSearchQuery("")}>
                            <ClearIcon fontSize="small" />
                          </LibIuhIconButton>
                        </LibIuhInputAdornment>
                      ) : undefined,
                    },
                  }}
                  sx={textFieldWidthSx}
                />
              </LibIuhSpacedStack>

              {/* REVIEW DATA TABLE */}
              <LibIuhTableContainer
                component={LibIuhPaper}
                variant="outlined"
                sx={{
                  maxHeight: 380,
                  borderRadius: 1,
                  overflowY: "auto",
                  border: `1px solid ${theme.palette.divider}`,
                }}
              >
                <LibIuhTable size="small" stickyHeader>
                  <LibIuhTableHead>
                    <LibIuhTableRow>
                      <LibIuhTableCell width={65} align="center" sx={tableCellFontWeightBgcolorSx}>
                        Dòng
                      </LibIuhTableCell>
                      <LibIuhTableCell width={115} sx={tableCellFontWeightBgcolorSx}>
                        MSSV
                      </LibIuhTableCell>
                      <LibIuhTableCell width={180} sx={tableCellFontWeightBgcolorSx}>
                        Họ và tên
                      </LibIuhTableCell>
                      <LibIuhTableCell width={130} sx={tableCellFontWeightBgcolorSx}>
                        Lớp / Khóa
                      </LibIuhTableCell>
                      <LibIuhTableCell width={190} sx={tableCellFontWeightBgcolorSx}>
                        Email
                      </LibIuhTableCell>
                      <LibIuhTableCell width={115} sx={tableCellFontWeightBgcolorSx}>
                        SĐT
                      </LibIuhTableCell>
                      <LibIuhTableCell width={130} sx={tableCellFontWeightBgcolorSx}>
                        CCCD/CMND
                      </LibIuhTableCell>
                      <LibIuhTableCell width={110} sx={tableCellFontWeightBgcolorSx}>
                        Hạn thẻ
                      </LibIuhTableCell>
                      <LibIuhTableCell width={110} align="center" sx={tableCellFontWeightBgcolorSx}>
                        Trạng thái
                      </LibIuhTableCell>
                    </LibIuhTableRow>
                  </LibIuhTableHead>
                  <LibIuhTableBody>
                    {paginatedPreviewRows.length === 0 ? (
                      <LibIuhTableRow>
                        <LibIuhTableCell colSpan={9} align="center" sx={tableCellPyColorSx}>
                          <LibIuhTypography variant="body2">Không tìm thấy bản ghi nào khớp với điều kiện lọc</LibIuhTypography>
                        </LibIuhTableCell>
                      </LibIuhTableRow>
                    ) : (
                      paginatedPreviewRows.map((r, idx) => {
                        const isError = r.status === "error";
                        const isExists = r.status === "exists";
                        const hasPhoneErr = r.errors?.some((e) => e.includes("phone"));
                        const hasCodeErr = r.errors?.some((e) => e.includes("student_code") || e.includes("duplicate"));
                        const hasEmailErr = r.errors?.some((e) => e.includes("email"));

                        return (
                          <LibIuhTableRow
                            key={`${r.row}-${idx}`}
                            hover
                            sx={{
                              bgcolor: isError
                                ? alpha(theme.palette.error.main, 0.05)
                                : isExists
                                ? alpha(theme.palette.warning.main, 0.03)
                                : undefined,
                              transition: "background-color 0.15s",
                            }}
                          >
                            <LibIuhTableCell align="center" sx={tableCellColorFontWeightSx}>
                              {r.row}
                            </LibIuhTableCell>
                            <LibIuhTableCell
                              sx={{
                                fontWeight: 700,
                                color: hasCodeErr ? "error.main" : "text.primary",
                              }}
                            >
                              {r.student_code}
                            </LibIuhTableCell>
                            <LibIuhSemiboldTableCell>{r.full_name}</LibIuhSemiboldTableCell>
                            <LibIuhTableCell>
                              {r.class_name ? (
                                <LibIuhSemiboldText variant="body2">
                                  {r.class_name}
                                </LibIuhSemiboldText>
                              ) : null}
                              <LibIuhTypography variant="caption" color="text.secondary">
                                {r.course || "—"}
                              </LibIuhTypography>
                            </LibIuhTableCell>
                            <LibIuhTableCell
                              sx={{
                                color: hasEmailErr ? "error.main" : "text.primary",
                                wordBreak: "break-all",
                              }}
                            >
                              {r.email}
                              {!r.email.includes("@student.iuh.edu.vn") && r.email.includes("@library.local") && (
                                <LibIuhTypography variant="caption" sx={typographyCaptionColorDisplaySx}>
                                  (tự sinh)
                                </LibIuhTypography>
                              )}
                            </LibIuhTableCell>
                            <LibIuhTableCell sx={{ color: hasPhoneErr ? "error.main" : "inherit" }}>
                              {r.phone || "—"}
                            </LibIuhTableCell>
                            <LibIuhTableCell>{r.identity_number || "—"}</LibIuhTableCell>
                            <LibIuhTableCell>
                              <LibIuhTypography variant="body2">{r.membership_expiry}</LibIuhTypography>
                            </LibIuhTableCell>
                            <LibIuhTableCell align="center">
                              {isError ? (
                                <LibIuhTooltip
                                  title={
                                    <LibIuhBox sx={boxPSx}>
                                      <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightDisplaySx}>
                                        Lý do lỗi dòng {r.row}:
                                      </LibIuhTypography>
                                      {r.errors.map((e, ei) => (
                                        <LibIuhBlockText key={ei} variant="caption">
                                          • {ERROR_LABELS[e] || e}
                                        </LibIuhBlockText>
                                      ))}
                                    </LibIuhBox>
                                  }
                                  arrow
                                >
                                  <LibIuhChip
                                    size="small"
                                    icon={<ErrorOutlineIcon />}
                                    label="Lỗi"
                                    color="error"
                                    sx={chipFontWeightFontSizeSx}
                                  />
                                </LibIuhTooltip>
                              ) : isExists ? (
                                <LibIuhTooltip title="Độc giả đã có sẵn trong cơ sở dữ liệu" arrow>
                                  <LibIuhChip
                                    size="small"
                                    icon={<WarningAmberIcon />}
                                    label="Đã có"
                                    color="warning"
                                    sx={chipFontWeightFontSizeSx2}
                                  />
                                </LibIuhTooltip>
                              ) : (
                                <LibIuhChip
                                  size="small"
                                  icon={<CheckCircleRoundedIcon />}
                                  label="Mới"
                                  color="success"
                                  sx={chipFontWeightFontSizeSx2}
                                />
                              )}
                            </LibIuhTableCell>
                          </LibIuhTableRow>
                        );
                      })
                    )}
                  </LibIuhTableBody>
                </LibIuhTable>
              </LibIuhTableContainer>

              {/* TABLE PAGINATION */}
              <LibIuhBox sx={boxLayoutSx3}>
                <LibIuhTypography variant="caption" color="text.secondary">
                  Hiển thị {filteredPreviewRows.length} trên tổng {previewData.preview.length} dòng xem trước
                </LibIuhTypography>
                <LibIuhTablePagination
                  component="div"
                  count={filteredPreviewRows.length}
                  page={page}
                  onPageChange={(_, p) => setPage(p)}
                  rowsPerPage={rowsPerPage}
                  onRowsPerPageChange={(e) => {
                    setRowsPerPage(parseInt(e.target.value, 10));
                    setPage(0);
                  }}
                  rowsPerPageOptions={[10, 25, 50, 100]}
                  labelRowsPerPage="Số dòng/trang:"
                  labelDisplayedRows={({ from, to, count }) => `${from}–${to} trên ${count}`}
                  sx={tablePaginationBorderSx}
                />
              </LibIuhBox>

              {/* Notice helper */}
              {previewData.summary.error > 0 && (
                <LibIuhAlert severity="warning" sx={alertBorderRadiusSx2}>
                  Có <b>{previewData.summary.error}</b> dòng gặp lỗi định dạng hoặc trùng lặp. Các dòng này sẽ được{" "}
                  <b>tự động bỏ qua</b> khi thực hiện import để bảo đảm toàn vẹn dữ liệu hệ thống.
                </LibIuhAlert>
              )}
            </LibIuhStack>
          </Fade>
        )}

        {/* ── STEP 2: KẾT QUẢ IMPORT ─────────────────────────────────────────── */}
        {activeStep === 2 && result && (
          <Fade in timeout={300}>
            <LibIuhStack spacing={3}>
              {/* Hero Status Alert */}
              <LibIuhBox
                sx={{
                  p: 3,
                  borderRadius: 1,
                  textAlign: "center",
                  background:
                    result.errors.length === 0
                      ? alpha(theme.palette.success.main, 0.08)
                      : result.imported > 0
                      ? alpha(theme.palette.warning.main, 0.08)
                      : alpha(theme.palette.error.main, 0.08),
                  border: `1px solid ${
                    result.errors.length === 0
                      ? alpha(theme.palette.success.main, 0.3)
                      : result.imported > 0
                      ? alpha(theme.palette.warning.main, 0.3)
                      : alpha(theme.palette.error.main, 0.3)
                  }`,
                }}
              >
                <LibIuhAvatar
                  sx={{
                    width: 56,
                    height: 56,
                    mx: "auto",
                    mb: 1.5,
                    bgcolor:
                      result.errors.length === 0
                        ? "success.main"
                        : result.imported > 0
                        ? "warning.main"
                        : "error.main",
                    color: LIB_IUH_LEGACY_COLORS["#FFF"],
                  }}
                >
                  <CheckCircleRoundedIcon sx={cloudUploadIconFontSizeSx} />
                </LibIuhAvatar>
                <LibIuhBoldText variant="h6">
                  Hoàn tất quá trình import dữ liệu!
                </LibIuhBoldText>
                <LibIuhTypography variant="body2" color="text.secondary">
                  Dữ liệu đã được nạp và phân bổ tài khoản vào cơ sở dữ liệu thư viện thành công
                </LibIuhTypography>
              </LibIuhBox>

              {/* 4 Summary Result Cards */}
              <LibIuhBox
                sx={boxLayoutSx4}
              >
                <LibIuhCard variant="outlined" sx={cardOutlinedPTextAlignSx}>
                  <LibIuhSemiboldText variant="caption" color="text.secondary">
                    TỔNG DÒNG XỬ LÝ
                  </LibIuhSemiboldText>
                  <LibIuhTypography variant="h4" sx={typographyH4FontWeightMtSx}>
                    {result.total_rows}
                  </LibIuhTypography>
                </LibIuhCard>

                <LibIuhCard
                  variant="outlined"
                  sx={{
                    p: 2,
                    textAlign: "center",
                    borderRadius: 1,
                    bgcolor: alpha(theme.palette.success.main, 0.06),
                    borderColor: alpha(theme.palette.success.main, 0.3),
                  }}
                >
                  <LibIuhTypography variant="caption" sx={typographyCaptionColorFontWeightSx}>
                    THÊM MỚI THÀNH CÔNG
                  </LibIuhTypography>
                  <LibIuhTypography variant="h4" sx={typographyH4FontWeightColorSx}>
                    {result.imported}
                  </LibIuhTypography>
                </LibIuhCard>

                <LibIuhCard
                  variant="outlined"
                  sx={{
                    p: 2,
                    textAlign: "center",
                    borderRadius: 1,
                    bgcolor: alpha(theme.palette.primary.main, 0.06),
                    borderColor: alpha(theme.palette.primary.main, 0.3),
                  }}
                >
                  <LibIuhTypography variant="caption" sx={typographyCaptionColorFontWeightSx4}>
                    ĐÃ CẬP NHẬT
                  </LibIuhTypography>
                  <LibIuhTypography variant="h4" sx={typographyH4FontWeightColorSx2}>
                    {result.updated}
                  </LibIuhTypography>
                </LibIuhCard>

                <LibIuhCard
                  variant="outlined"
                  sx={{
                    p: 2,
                    textAlign: "center",
                    borderRadius: 1,
                    bgcolor: result.errors.length > 0 ? alpha(theme.palette.error.main, 0.06) : undefined,
                    borderColor: result.errors.length > 0 ? alpha(theme.palette.error.main, 0.3) : undefined,
                  }}
                >
                  <LibIuhTypography
                    variant="caption"
                    sx={{ color: result.errors.length > 0 ? "error.dark" : "text.secondary", fontWeight: 700 }}
                  >
                    BỎ QUA / LỖI
                  </LibIuhTypography>
                  <LibIuhTypography
                    variant="h4"
                    sx={{
                      fontWeight: 700,
                      color: result.errors.length > 0 ? "error.main" : "text.primary",
                      mt: 0.5,
                    }}
                  >
                    {result.skipped + result.errors.length}
                  </LibIuhTypography>
                </LibIuhCard>
              </LibIuhBox>

              {/* Errors Breakdown Table (if any) */}
              {result.errors.length > 0 && (
                <LibIuhStack spacing={1.5}>
                  <LibIuhSpacedStack direction="row">
                    <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightColorSx}>
                      Chi tiết các dòng không thể nạp ({result.errors.length} dòng):
                    </LibIuhTypography>
                    <LibIuhButton
                      size="small"
                      variant="outlined"
                      color="inherit"
                      startIcon={copiedErrors ? <CheckIcon /> : <ContentCopyIcon />}
                      onClick={handleCopyErrors}
                      sx={buttonOutlinedTextTransformBorderRadiusSx}
                    >
                      {copiedErrors ? "Đã chép vào clipboard" : "Sao chép danh sách lỗi"}
                    </LibIuhButton>
                  </LibIuhSpacedStack>

                  <LibIuhTableContainer
                    component={LibIuhPaper}
                    variant="outlined"
                    sx={{ maxHeight: 220, borderRadius: 2, border: `1px solid ${theme.palette.divider}` }}
                  >
                    <LibIuhTable size="small">
                      <LibIuhTableHead>
                        <LibIuhTableRow>
                          <LibIuhBoldTableCell width={80} align="center">
                            Dòng Excel
                          </LibIuhBoldTableCell>
                          <LibIuhBoldTableCell width={140}>
                            Mã Sinh Viên
                          </LibIuhBoldTableCell>
                          <LibIuhBoldTableCell>Nguyên nhân lỗi</LibIuhBoldTableCell>
                        </LibIuhTableRow>
                      </LibIuhTableHead>
                      <LibIuhTableBody>
                        {result.errors.map((err, idx) => (
                          <LibIuhTableRow key={idx} hover>
                            <LibIuhSemiboldTableCell align="center">
                              {err.row}
                            </LibIuhSemiboldTableCell>
                            <LibIuhTableCell sx={tableCellFontWeightColorSx}>
                              {err.student_code || "—"}
                            </LibIuhTableCell>
                            <LibIuhTableCell sx={tableCellColorSx}>
                              {ERROR_LABELS[err.code] || err.message}
                            </LibIuhTableCell>
                          </LibIuhTableRow>
                        ))}
                      </LibIuhTableBody>
                    </LibIuhTable>
                  </LibIuhTableContainer>
                </LibIuhStack>
              )}
            </LibIuhStack>
          </Fade>
        )}
      </LibIuhDialogContent>

      {/* DIALOG FOOTER ACTIONS */}
      <LibIuhDialogActions
        sx={{
          px: 3,
          py: 2,
          bgcolor: theme.palette.mode === "dark" ? "background.default" : alpha(theme.palette.grey[50], 0.8),
          borderTop: `1px solid ${theme.palette.divider}`,
        }}
      >
        {activeStep === 0 && (
          <>
            <LibIuhButton onClick={handleClose} color="inherit" sx={buttonFontWeightPxSx}>
              Hủy
            </LibIuhButton>
            <LibIuhButtonContainedBorderRadiusPx
              variant="contained"
              disabled={!file || loading}
              onClick={handleProceedToPreview}
              endIcon={loading ? <LibIuhCircularProgress size={18} color="inherit" /> : <ArrowForwardIcon />}
            >
              {loading ? "Đang đọc file..." : "Xem trước dữ liệu"}
            </LibIuhButtonContainedBorderRadiusPx>
          </>
        )}

        {activeStep === 1 && (
          <>
            <LibIuhButton
              startIcon={<ArrowBackIcon />}
              onClick={() => setActiveStep(0)}
              disabled={loading}
              color="inherit"
              sx={buttonFontWeightPxSx}
            >
              Chọn lại file
            </LibIuhButton>
            <LibIuhButtonContainedBorderRadiusPx
              variant="contained"
              disabled={loading || !previewData || previewData.summary.new + previewData.summary.exists === 0}
              onClick={handleExecuteImport}
              endIcon={loading ? <LibIuhCircularProgress size={18} color="inherit" /> : <CheckCircleRoundedIcon />}
            >
              {loading
                ? "Đang xử lý import..."
                : `Xác nhận Import (${mode === "update" ? "Tạo mới & Cập nhật" : "Chỉ tạo mới"})`}
            </LibIuhButtonContainedBorderRadiusPx>
          </>
        )}

        {activeStep === 2 && (
          <LibIuhButton
            variant="contained"
            onClick={handleClose}
            sx={buttonContainedBorderRadiusPxSx2}
          >
            Đóng
          </LibIuhButton>
        )}
      </LibIuhDialogActions>
    </LibIuhDialog>
  );
}
