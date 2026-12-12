"use client";
import type { AIRagDocument } from "@/interface/Iai";
import LibIuhFilterTabs from "@/shared/LibIuhFilterTabs";
import LibIuhPageBody from "@/shared/LibIuhPageBody";
import LibIuhMoreActions from "@/shared/LibIuhMoreActions";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhBox, LibIuhButton, LibIuhChip, LibIuhCircularProgress, LibIuhDialog, LibIuhDialogTitle, LibIuhDialogContent, LibIuhDialogContentText, LibIuhDialogActions, LibIuhFormControlLabel, LibIuhIconButton, LibIuhInputAdornment, LibIuhLinearProgress, LibIuhPaper, LibIuhRadio, LibIuhRadioGroup, LibIuhStack, LibIuhTab, LibIuhTabs, LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableContainer, LibIuhTableHead, LibIuhTableRow, LibIuhTextField, LibIuhTooltip, LibIuhTypography, LibIuhCenteredStack, LibIuhSemiboldText, LibIuhBoldText, LibIuhBlockText } from "@/shared/primitives";
import { useEffect, useState, useCallback, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import { alpha, useTheme } from "@mui/material";

import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import { useToast } from "@/lib/toast-context";
import { useAuth } from "@/lib/auth-context";
import { usePermission } from "@/lib/permission-context";
import api from "@/lib/api-client";

// Icons
import AutoStoriesOutlinedIcon from "@mui/icons-material/AutoStoriesOutlined";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import UploadFileOutlinedIcon from "@mui/icons-material/UploadFileOutlined";
import EditNoteOutlinedIcon from "@mui/icons-material/EditNoteOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import PictureAsPdfOutlinedIcon from "@mui/icons-material/PictureAsPdfOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import RefreshOutlinedIcon from "@mui/icons-material/RefreshOutlined";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import MemoryOutlinedIcon from "@mui/icons-material/MemoryOutlined";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import { styled } from "@mui/material/styles";

const pictureAsPdfOutlinedIconColorFontSizeSx = { color: LIB_IUH_LEGACY_COLORS["#DC2626"], fontSize: 26 } as const;
const descriptionOutlinedIconColorFontSizeSx = { color: LIB_IUH_LEGACY_COLORS["#2563EB"], fontSize: 26 } as const;
const articleOutlinedIconColorFontSizeSx = { color: LIB_IUH_LEGACY_COLORS["#D97706"], fontSize: 26 } as const;
const buttonContainedTextTransformBorderRadiusSx = {
  textTransform: "none",
  borderRadius: 2,
  bgcolor: LIB_IUH_COLORS.text,
  "&:hover": { bgcolor: LIB_IUH_COLORS.textSecondary },
} as const;
const typographyH4FontWeightColorSx = { fontWeight: 700, color: LIB_IUH_COLORS.text } as const;
const typographyH4FontWeightColorSx2 = { fontWeight: 700, color: LIB_IUH_COLORS.primary } as const;
const buttonContainedTextTransformBorderRadiusSx2 = {
  textTransform: "none",
  borderRadius: 2,
  py: 1,
  px: 3,
  fontWeight: 700,
  bgcolor: LIB_IUH_COLORS.primary,
  "&:hover": { bgcolor: LIB_IUH_COLORS.primaryDark },
} as const;
const LibIuhButtonContainedTextTransformBorderRadius2 = styled(LibIuhButton)(({ theme }) => theme.unstable_sx(buttonContainedTextTransformBorderRadiusSx2)) as typeof LibIuhButton;

const boxMaxWidthMxSx = { maxWidth: 1400, mx: "auto", pb: 5 } as const;
const buttonOutlinedTextTransformBorderRadiusSx = { textTransform: "none", borderRadius: 2 } as const;
const boxLayoutSx = { display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: 2.5, mb: 3 } as const;
const dashboardCardPSx = { p: 2.5 } as const;
const autoStoriesOutlinedIconFontSizeSx = { fontSize: 28 } as const;
const stackMtSx = { mt: 0.5 } as const;
const publicOutlinedIconFontSizeSx = { fontSize: "14px !important" } as const;
const typographyCaptionDisplayMtSx = { display: "block", mt: 0.5 } as const;
const dashboardCardMbSx = { mb: 3 } as const;
const boxBorderBottomBorderColorSx = { borderBottom: 1, borderColor: "divider", mb: 3 } as const;
const tabTextTransformFontWeightSx = { textTransform: "none", fontWeight: 700 } as const;
const cloudUploadOutlinedIconFontSizeSx = { fontSize: 32 } as const;
const typographySubtitle1FontWeightMbSx = { fontWeight: 700, mb: 0.5 } as const;
const boxMtPtSx = { mt: 3, pt: 2, borderTop: 1, borderColor: "divider" } as const;
const stackAlignItemsJustifyContentSx = { alignItems: { sm: "center" }, justifyContent: "space-between" } as const;
const typographyCaptionFontWeightDisplaySx = { fontWeight: 700, display: "block", mb: 0.5 } as const;
const boxPtBorderTopSx = { pt: 1, borderTop: 1, borderColor: "divider" } as const;
const textFieldWidthSx = { width: 220 } as const;
const searchOutlinedIconFontSizeColorSx = { fontSize: 18, color: "text.secondary" } as const;
const linearProgressMbSx = { mb: 2 } as const;
const tableCellFontWeightWidthSx = { fontWeight: 700, width: "35%" } as const;
const tableCellFontWeightWidthSx2 = { fontWeight: 700, width: "20%" } as const;
const tableCellFontWeightWidthSx3 = { fontWeight: 700, width: "15%" } as const;
const typographyBody2FontWeightWordBreakSx = { fontWeight: 700, wordBreak: "break-word" } as const;
const dialogTitleFontWeightColorSx = { fontWeight: 700, color: "error.main" } as const;
const alertMtSx = { mt: 2 } as const;
const dialogActionsPxPbSx = { px: 3, pb: 2.5 } as const;

export default function KnowledgeBasePage() {
  const theme = useTheme();
  const router = useRouter();
  const { user } = useAuth();
  const { can, canAccessPage } = usePermission();
  const { toast } = useToast();
  const canUploadRag = user?.role === "admin" || (canAccessPage("/knowledge-base") && can("settings", "update"));
  const canDeleteRag = user?.role === "admin" || (canAccessPage("/knowledge-base") && can("settings", "delete"));

  const [documents, setDocuments] = useState<AIRagDocument[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadTab, setUploadTab] = useState<0 | 1>(0); // 0: File upload, 1: Direct text

  // File Upload State
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Direct Text State
  const [docTitle, setDocTitle] = useState("");
  const [docContent, setDocContent] = useState("");

  // Common Audience State
  const [audience, setAudience] = useState<"public" | "staff_only">("public");

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState("");
  const [audienceFilter, setAudienceFilter] = useState<"all" | "public" | "staff_only">("all");

  // Delete Dialog State
  const [deleteTarget, setDeleteTarget] = useState<AIRagDocument | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Fetch Documents List
  const fetchDocuments = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.getRagDocuments();
      setDocuments(data || []);
    } catch (err: any) {
      toast.error(err?.response?.data?.error || err?.message || "Không thể tải danh sách tài liệu RAG");
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  // Handle Drag & Drop
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (file: File) => {
    const validExts = [".pdf", ".docx", ".doc", ".txt", ".md"];
    const ext = "." + file.name.split(".").pop()?.toLowerCase();
    if (!validExts.includes(ext)) {
      toast.warning("Chỉ chấp nhận các định dạng tệp: PDF, DOCX, DOC, TXT, MD");
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      toast.warning("Dung lượng tệp vượt quá 20MB. Vui lòng chọn tệp nhỏ hơn.");
      return;
    }
    setSelectedFile(file);
  };

  // Submit Upload File
  const handleUploadFile = async () => {
    if (!selectedFile) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("audience", audience);

      const res = await api.uploadRagDocument(formData);
      toast.success(`Đã nạp "${selectedFile.name}" vào ChromaDB (${res.data?.chunksCount || 0} chunks)!`);

      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      await fetchDocuments();
    } catch (err: any) {
      toast.error(err?.response?.data?.error || err?.message || "Tải lên tệp thất bại");
    } finally {
      setUploading(false);
    }
  };

  // Submit Direct Text
  const handleUploadText = async () => {
    const trimmedTitle = docTitle.trim();
    const trimmedContent = docContent.trim();

    if (!trimmedTitle) {
      toast.warning("Vui lòng nhập tên tài liệu / tiêu đề");
      return;
    }
    if (!trimmedContent) {
      toast.warning("Vui lòng nhập nội dung văn bản tri thức");
      return;
    }

    setUploading(true);
    try {
      const res = await api.uploadRagText(trimmedTitle, trimmedContent, audience);
      toast.success(`Đã lưu văn bản "${trimmedTitle}" vào ChromaDB (${res.data?.chunksCount || 0} chunks)!`);

      setDocTitle("");
      setDocContent("");
      await fetchDocuments();
    } catch (err: any) {
      toast.error(err?.response?.data?.error || err?.message || "Nạp văn bản thất bại");
    } finally {
      setUploading(false);
    }
  };

  // Handle Delete Document
  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api.deleteRagDocument(deleteTarget.source);
      toast.success(`Đã xóa tài liệu "${deleteTarget.source}" khỏi hệ thống tri thức.`);
      setDocuments((prev) => prev.filter((d) => d.source !== deleteTarget.source));
      setDeleteTarget(null);
    } catch (err: any) {
      toast.error(err?.response?.data?.error || err?.message || "Xóa tài liệu thất bại");
    } finally {
      setDeleting(false);
    }
  };

  // Metrics
  const totalChunks = useMemo(() => {
    return documents.reduce((acc, curr) => acc + (curr.chunksCount || 0), 0);
  }, [documents]);

  const publicDocsCount = useMemo(() => {
    return documents.filter((d) => d.audience === "public").length;
  }, [documents]);

  const staffDocsCount = useMemo(() => {
    return documents.filter((d) => d.audience === "staff_only").length;
  }, [documents]);

  // Filtered Documents
  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) => {
      const matchesSearch =
        doc.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (doc.docTitle && doc.docTitle.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesAudience =
        audienceFilter === "all" || doc.audience === audienceFilter;

      return matchesSearch && matchesAudience;
    });
  }, [documents, searchQuery, audienceFilter]);

  const renderFileIcon = (source: string) => {
    const s = source.toLowerCase();
    if (s.endsWith(".pdf")) {
      return <PictureAsPdfOutlinedIcon sx={pictureAsPdfOutlinedIconColorFontSizeSx} />;
    }
    if (s.endsWith(".docx") || s.endsWith(".doc")) {
      return <DescriptionOutlinedIcon sx={descriptionOutlinedIconColorFontSizeSx} />;
    }
    return <ArticleOutlinedIcon sx={articleOutlinedIconColorFontSizeSx} />;
  };

  return (
    <LibIuhBox sx={boxMaxWidthMxSx}>
      {/* Header */}
      <LibIuhPageHeader
        title="Kho tri thức AI (RAG)"
        subtitle="Nạp tài liệu văn bản, phân đoạn và vector hóa vào ChromaDB để AI trả lời độc giả và thủ thư chính xác theo quy định"
        icon={AutoStoriesOutlinedIcon}
        actions={
          <LibIuhStack direction="row" spacing={1.5}>
            <LibIuhButton
              variant="outlined"
              startIcon={<RefreshOutlinedIcon />}
              onClick={fetchDocuments}
              disabled={loading}
              sx={buttonOutlinedTextTransformBorderRadiusSx}
            >
              Làm mới
            </LibIuhButton>
            <LibIuhButton
              variant="contained"
              startIcon={<SmartToyOutlinedIcon />}
              onClick={() => router.push("/ai-assistant")}
              sx={buttonContainedTextTransformBorderRadiusSx}
            >
              Trợ lý AI Chat
            </LibIuhButton>
          </LibIuhStack>
        }
      />
<LibIuhPageBody>

      {/* KPI Cards */}
      <LibIuhBox sx={boxLayoutSx}>
        <LibIuhDashboardCard sx={dashboardCardPSx}>
          <LibIuhCenteredStack direction="row" spacing={2}>
            <LibIuhBox
              sx={{
                width: 52,
                height: 52,
                borderRadius: 1,
                bgcolor: alpha(LIB_IUH_COLORS.text, 0.08),
                color: LIB_IUH_COLORS.text,
                display: "grid",
                placeItems: "center",
              }}
            >
              <AutoStoriesOutlinedIcon sx={autoStoriesOutlinedIconFontSizeSx} />
            </LibIuhBox>
            <LibIuhBox>
              <LibIuhSemiboldText variant="caption" color="text.secondary">
                TỔNG SỐ TÀI LIỆU
              </LibIuhSemiboldText>
              <LibIuhTypography variant="h4" sx={typographyH4FontWeightColorSx}>
                {documents.length}
              </LibIuhTypography>
              <LibIuhTypography variant="caption" color="text.secondary">
                Tài liệu tri thức đang hoạt động
              </LibIuhTypography>
            </LibIuhBox>
          </LibIuhCenteredStack>
        </LibIuhDashboardCard>

        <LibIuhDashboardCard sx={dashboardCardPSx}>
          <LibIuhCenteredStack direction="row" spacing={2}>
            <LibIuhBox
              sx={{
                width: 52,
                height: 52,
                borderRadius: 1,
                bgcolor: alpha(LIB_IUH_COLORS.primary, 0.08),
                color: LIB_IUH_COLORS.primary,
                display: "grid",
                placeItems: "center",
              }}
            >
              <MemoryOutlinedIcon sx={autoStoriesOutlinedIconFontSizeSx} />
            </LibIuhBox>
            <LibIuhBox>
              <LibIuhSemiboldText variant="caption" color="text.secondary">
                TỔNG SỐ VECTOR CHUNKS
              </LibIuhSemiboldText>
              <LibIuhTypography variant="h4" sx={typographyH4FontWeightColorSx2}>
                {totalChunks}
              </LibIuhTypography>
              <LibIuhTypography variant="caption" color="text.secondary">
                Đoạn nhúng ngữ nghĩa trong ChromaDB
              </LibIuhTypography>
            </LibIuhBox>
          </LibIuhCenteredStack>
        </LibIuhDashboardCard>

        <LibIuhDashboardCard sx={dashboardCardPSx}>
          <LibIuhCenteredStack direction="row" spacing={2}>
            <LibIuhBox
              sx={{
                width: 52,
                height: 52,
                borderRadius: 1,
                bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#059669"], 0.08),
                color: LIB_IUH_LEGACY_COLORS["#059669"],
                display: "grid",
                placeItems: "center",
              }}
            >
              <PublicOutlinedIcon sx={autoStoriesOutlinedIconFontSizeSx} />
            </LibIuhBox>
            <LibIuhBox>
              <LibIuhSemiboldText variant="caption" color="text.secondary">
                PHÂN BỔ TRUY CẬP
              </LibIuhSemiboldText>
              <LibIuhStack direction="row" spacing={1} sx={stackMtSx}>
                <LibIuhChip
                  size="small"
                  icon={<PublicOutlinedIcon sx={publicOutlinedIconFontSizeSx} />}
                  label={`${publicDocsCount} Công khai`}
                  sx={{
                    bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#059669"], 0.12),
                    color: LIB_IUH_LEGACY_COLORS["#059669"],
                    fontWeight: 700,
                  }}
                />
                <LibIuhChip
                  size="small"
                  icon={<ShieldOutlinedIcon sx={publicOutlinedIconFontSizeSx} />}
                  label={`${staffDocsCount} Nội bộ`}
                  sx={{
                    bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#D97706"], 0.12),
                    color: LIB_IUH_LEGACY_COLORS["#D97706"],
                    fontWeight: 700,
                  }}
                />
              </LibIuhStack>
              <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionDisplayMtSx}>
                Bảo vệ dữ liệu nghiệp vụ
              </LibIuhTypography>
            </LibIuhBox>
          </LibIuhCenteredStack>
        </LibIuhDashboardCard>
      </LibIuhBox>

      {/* Upload Section */}
      {canUploadRag && (
        <LibIuhDashboardCard
          title="Nạp Tài Liệu Tri Thức Mới"
          subtitle="Hệ thống tự động trích xuất nội dung, phân đoạn (chunking 700 ký tự) và tạo vector embedding qua NVIDIA NIM"
          sx={dashboardCardMbSx}
        >
          {/* Tabs */}
          <LibIuhBox sx={boxBorderBottomBorderColorSx}>
            <LibIuhTabs
              value={uploadTab}
              onChange={(_, val) => setUploadTab(val)}
              textColor="primary"
              indicatorColor="primary"
            >
              <LibIuhTab
                icon={<UploadFileOutlinedIcon />}
                iconPosition="start"
                label="Tải lên tệp tin (PDF, DOCX, TXT)"
                sx={tabTextTransformFontWeightSx}
              />
              <LibIuhTab
                icon={<EditNoteOutlinedIcon />}
                iconPosition="start"
                label="Nhập / Dán văn bản trực tiếp"
                sx={tabTextTransformFontWeightSx}
              />
            </LibIuhTabs>
          </LibIuhBox>

          {/* Tab 0: File Upload */}
          {uploadTab === 0 && (
            <LibIuhBox>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx,.doc,.txt,.md"
                hidden
                onChange={handleFileChange}
              />

              {!selectedFile ? (
                <LibIuhPaper
                  variant="outlined"
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  sx={{
                    p: 4,
                    textAlign: "center",
                    cursor: "pointer",
                    borderRadius: 1,
                    borderStyle: "dashed",
                    borderWidth: 2,
                    borderColor: isDragOver ? "primary.main" : "divider",
                    bgcolor: isDragOver ? alpha(theme.palette.primary.main, 0.04) : "transparent",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      borderColor: "primary.main",
                      bgcolor: alpha(theme.palette.primary.main, 0.02),
                    },
                  }}
                >
                  <LibIuhBox
                    sx={{
                      width: 56,
                      height: 56,
                      borderRadius: "50%",
                      bgcolor: alpha(theme.palette.primary.main, 0.1),
                      color: "primary.main",
                      display: "grid",
                      placeItems: "center",
                      mx: "auto",
                      mb: 1.5,
                    }}
                  >
                    <CloudUploadOutlinedIcon sx={cloudUploadOutlinedIconFontSizeSx} />
                  </LibIuhBox>
                  <LibIuhTypography variant="subtitle1" sx={typographySubtitle1FontWeightMbSx}>
                    Kéo thả file vào đây hoặc nhấn để chọn từ máy tính
                  </LibIuhTypography>
                  <LibIuhTypography variant="body2" color="text.secondary">
                    Hỗ trợ định dạng PDF, Word (DOCX/DOC), TXT, Markdown (Tối đa 20MB)
                  </LibIuhTypography>
                </LibIuhPaper>
              ) : (
                <LibIuhPaper
                  variant="outlined"
                  sx={{
                    p: 2.5,
                    borderRadius: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    bgcolor: alpha(theme.palette.success.main, 0.04),
                    borderColor: alpha(theme.palette.success.main, 0.3),
                  }}
                >
                  <LibIuhCenteredStack direction="row" spacing={2}>
                    {renderFileIcon(selectedFile.name)}
                    <LibIuhBox>
                      <LibIuhBoldText variant="subtitle2">
                        {selectedFile.name}
                      </LibIuhBoldText>
                      <LibIuhTypography variant="caption" color="text.secondary">
                        Kích thước: {(selectedFile.size / 1024).toFixed(1)} KB • Định dạng:{" "}
                        {selectedFile.name.split(".").pop()?.toUpperCase()}
                      </LibIuhTypography>
                    </LibIuhBox>
                  </LibIuhCenteredStack>
                  <LibIuhIconButton
                    size="small"
                    onClick={() => {
                      setSelectedFile(null);
                      if (fileInputRef.current) fileInputRef.current.value = "";
                    }}
                  >
                    <CloseOutlinedIcon fontSize="small" />
                  </LibIuhIconButton>
                </LibIuhPaper>
              )}

              {/* Audience & Action Row */}
              <LibIuhBox sx={boxMtPtSx}>
                <LibIuhStack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                  sx={stackAlignItemsJustifyContentSx}
                >
                  <LibIuhBox>
                    <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontWeightDisplaySx}>
                      PHẠM VI TRUY CẬP (AUDIENCE):
                    </LibIuhTypography>
                    <LibIuhRadioGroup
                      row
                      value={audience}
                      onChange={(e) => setAudience(e.target.value as "public" | "staff_only")}
                    >
                      <LibIuhFormControlLabel
                        value="public"
                        control={<LibIuhRadio size="small" color="success" />}
                        label={
                          <LibIuhTypography variant="body2">
                            <strong>🌐 Công khai</strong> (Độc giả, sinh viên và nhân viên)
                          </LibIuhTypography>
                        }
                      />
                      <LibIuhFormControlLabel
                        value="staff_only"
                        control={<LibIuhRadio size="small" color="warning" />}
                        label={
                          <LibIuhTypography variant="body2">
                            <strong>🔒 Nội bộ</strong> (Chỉ Thủ thư & Admin)
                          </LibIuhTypography>
                        }
                      />
                    </LibIuhRadioGroup>
                  </LibIuhBox>

                  <LibIuhButtonContainedTextTransformBorderRadius2
                    variant="contained"
                    startIcon={uploading ? <LibIuhCircularProgress size={18} color="inherit" /> : <CloudUploadOutlinedIcon />}
                    onClick={handleUploadFile}
                    disabled={!selectedFile || uploading}
                  >
                    {uploading ? "Đang xử lý & Vector hóa..." : "Nạp vào Knowledge Base"}
                  </LibIuhButtonContainedTextTransformBorderRadius2>
                </LibIuhStack>
              </LibIuhBox>
            </LibIuhBox>
          )}

          {/* Tab 1: Direct Text */}
          {uploadTab === 1 && (
            <LibIuhBox>
              <LibIuhStack spacing={2.5}>
                <LibIuhTextField
                  fullWidth
                  size="small"
                  label="Tên tài liệu / Tiêu đề"
                  placeholder="VD: Quy_dinh_muon_tra_sach_2026.txt"
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                />

                <LibIuhTextField
                  fullWidth
                  multiline
                  minRows={6}
                  maxRows={14}
                  label="Nội dung tri thức văn bản"
                  placeholder="Dán hoặc soạn thảo các quy định, thông báo, hướng dẫn sử dụng thư viện, chính sách mượn trả tại đây..."
                  value={docContent}
                  onChange={(e) => setDocContent(e.target.value)}
                />

                {/* Audience & Action Row */}
                <LibIuhBox sx={boxPtBorderTopSx}>
                  <LibIuhStack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={2}
                    sx={stackAlignItemsJustifyContentSx}
                  >
                    <LibIuhBox>
                      <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontWeightDisplaySx}>
                        PHẠM VI TRUY CẬP (AUDIENCE):
                      </LibIuhTypography>
                      <LibIuhRadioGroup
                        row
                        value={audience}
                        onChange={(e) => setAudience(e.target.value as "public" | "staff_only")}
                      >
                        <LibIuhFormControlLabel
                          value="public"
                          control={<LibIuhRadio size="small" color="success" />}
                          label={
                            <LibIuhTypography variant="body2">
                              <strong>🌐 Công khai</strong> (Độc giả, sinh viên và nhân viên)
                            </LibIuhTypography>
                          }
                        />
                        <LibIuhFormControlLabel
                          value="staff_only"
                          control={<LibIuhRadio size="small" color="warning" />}
                          label={
                            <LibIuhTypography variant="body2">
                              <strong>🔒 Nội bộ</strong> (Chỉ Thủ thư & Admin)
                            </LibIuhTypography>
                          }
                        />
                      </LibIuhRadioGroup>
                    </LibIuhBox>

                    <LibIuhButtonContainedTextTransformBorderRadius2
                      variant="contained"
                      startIcon={uploading ? <LibIuhCircularProgress size={18} color="inherit" /> : <CheckCircleOutlineOutlinedIcon />}
                      onClick={handleUploadText}
                      disabled={!docTitle.trim() || !docContent.trim() || uploading}
                    >
                      {uploading ? "Đang phân đoạn & nạp..." : "Lưu vào Knowledge Base"}
                    </LibIuhButtonContainedTextTransformBorderRadius2>
                  </LibIuhStack>
                </LibIuhBox>
              </LibIuhStack>
            </LibIuhBox>
          )}
        </LibIuhDashboardCard>
      )}

      {/* Documents Table Section */}
      <LibIuhDashboardCard
        title="Danh Sách Tri Thức Trong Hệ Thống"
        subtitle={`Hiển thị ${filteredDocuments.length} / ${documents.length} tài liệu đã vector hóa`}
        actions={
          <LibIuhCenteredStack direction="row" spacing={1.5}>
            {/* Search Input */}
            <LibIuhTextField
              size="small"
              placeholder="Tìm tài liệu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <LibIuhInputAdornment position="start">
                      <SearchOutlinedIcon sx={searchOutlinedIconFontSizeColorSx} />
                    </LibIuhInputAdornment>
                  ),
                },
              }}
              sx={textFieldWidthSx}
            />
          </LibIuhCenteredStack>
        }
      >
        {loading && <LibIuhLinearProgress sx={linearProgressMbSx} />}

        <LibIuhFilterTabs
          value={audienceFilter}
          onChange={setAudienceFilter}
          label="Lọc quyền xem tài liệu"
          options={[
            { value: "all", label: "Tất cả", count: documents.length },
            { value: "public", label: "Công khai", count: documents.filter((doc) => doc.audience === "public").length },
            { value: "staff_only", label: "Nội bộ", count: documents.filter((doc) => doc.audience === "staff_only").length },
          ]}
        />

        {filteredDocuments.length === 0 && !loading ? (
          <LibIuhEmptyState
            title="Chưa có tài liệu tri thức nào"
            description={
              searchQuery
                ? "Không tìm thấy tài liệu phù hợp với từ khóa tìm kiếm"
                : "Hãy nạp tài liệu văn bản hoặc tệp PDF/Word đầu tiên để AI có thể hỗ trợ độc giả"
            }
          />
        ) : (
          <LibIuhTableContainer>
            <LibIuhTable size="medium">
              <LibIuhTableHead sx={{ bgcolor: alpha(theme.palette.text.primary, 0.02) }}>
                <LibIuhTableRow>
                  <LibIuhTableCell sx={tableCellFontWeightWidthSx}>Tên tài liệu / Nguồn</LibIuhTableCell>
                  <LibIuhTableCell sx={tableCellFontWeightWidthSx2}>Phạm vi truy cập</LibIuhTableCell>
                  <LibIuhTableCell sx={tableCellFontWeightWidthSx3}>Số Chunks</LibIuhTableCell>
                  <LibIuhTableCell sx={tableCellFontWeightWidthSx3}>Dung lượng</LibIuhTableCell>
                  <LibIuhTableCell align="right" sx={tableCellFontWeightWidthSx3}>
                    Thao tác
                  </LibIuhTableCell>
                </LibIuhTableRow>
              </LibIuhTableHead>
              <LibIuhTableBody>
                {filteredDocuments.map((doc) => {
                  const isPublic = doc.audience === "public";
                  return (
                    <LibIuhTableRow key={doc.source} hover>
                      <LibIuhTableCell>
                        <LibIuhCenteredStack direction="row" spacing={1.5}>
                          {renderFileIcon(doc.source)}
                          <LibIuhBox>
                            <LibIuhTypography
                              variant="body2"
                              sx={typographyBody2FontWeightWordBreakSx}
                            >
                              {doc.docTitle || doc.source}
                            </LibIuhTypography>
                            {doc.docTitle && doc.docTitle !== doc.source && (
                              <LibIuhBlockText variant="caption" color="text.secondary">
                                {doc.source}
                              </LibIuhBlockText>
                            )}
                          </LibIuhBox>
                        </LibIuhCenteredStack>
                      </LibIuhTableCell>

                      <LibIuhTableCell>
                        <LibIuhChip
                          size="small"
                          icon={
                            isPublic ? (
                              <PublicOutlinedIcon sx={publicOutlinedIconFontSizeSx} />
                            ) : (
                              <ShieldOutlinedIcon sx={publicOutlinedIconFontSizeSx} />
                            )
                          }
                          label={isPublic ? "🌐 Công khai" : "🔒 Nội bộ Staff"}
                          sx={{
                            fontWeight: 700,
                            bgcolor: isPublic ? alpha(LIB_IUH_LEGACY_COLORS["#059669"], 0.1) : alpha(LIB_IUH_LEGACY_COLORS["#D97706"], 0.1),
                            color: isPublic ? LIB_IUH_LEGACY_COLORS["#059669"] : LIB_IUH_LEGACY_COLORS["#D97706"],
                            border: `1px solid ${isPublic ? alpha(LIB_IUH_LEGACY_COLORS["#059669"], 0.2) : alpha(LIB_IUH_LEGACY_COLORS["#D97706"], 0.2)}`,
                          }}
                        />
                      </LibIuhTableCell>

                      <LibIuhTableCell>
                        <LibIuhSemiboldText variant="body2">
                          {doc.chunksCount} đoạn
                        </LibIuhSemiboldText>
                      </LibIuhTableCell>

                      <LibIuhTableCell>
                        <LibIuhTypography variant="caption" color="text.secondary">
                          {doc.fileSize || "—"}
                        </LibIuhTypography>
                      </LibIuhTableCell>

                      <LibIuhTableCell align="right">
                        <LibIuhMoreActions actions={[{ key: "delete", label: "Xóa tài liệu", disabled: !canDeleteRag, danger: true, icon: <DeleteOutlineOutlinedIcon />, onClick: () => setDeleteTarget(doc) }]} />
                      </LibIuhTableCell>
                    </LibIuhTableRow>
                  );
                })}
              </LibIuhTableBody>
            </LibIuhTable>
          </LibIuhTableContainer>
        )}
      </LibIuhDashboardCard>

      {/* Delete Confirmation Dialog */}
      <LibIuhDialog
        open={Boolean(deleteTarget)}
        onClose={() => !deleting && setDeleteTarget(null)}
        maxWidth="xs"
        fullWidth
      >
        <LibIuhDialogTitle sx={dialogTitleFontWeightColorSx}>
          Xác nhận xóa tài liệu tri thức
        </LibIuhDialogTitle>
        <LibIuhDialogContent>
          <LibIuhDialogContentText>
            Bạn có chắc chắn muốn xóa tài liệu <strong>&quot;{deleteTarget?.source}&quot;</strong>?
          </LibIuhDialogContentText>
          <LibIuhAlert severity="warning" sx={alertMtSx}>
            Hệ thống sẽ xóa toàn bộ {deleteTarget?.chunksCount || 0} vector chunks liên quan trong ChromaDB. Trợ lý AI sẽ không còn nhớ kiến thức từ tệp này nữa.
          </LibIuhAlert>
        </LibIuhDialogContent>
        <LibIuhDialogActions sx={dialogActionsPxPbSx}>
          <LibIuhButton
            onClick={() => setDeleteTarget(null)}
            disabled={deleting}
          >
            Hủy
          </LibIuhButton>
          <LibIuhButton
            variant="contained"
            color="error"
            onClick={confirmDelete}
            disabled={deleting}
            startIcon={deleting ? <LibIuhCircularProgress size={16} color="inherit" /> : <DeleteOutlineOutlinedIcon />}
          >
            {deleting ? "Đang xóa..." : "Xóa vĩnh viễn"}
          </LibIuhButton>
        </LibIuhDialogActions>
      </LibIuhDialog>
    </LibIuhPageBody>
</LibIuhBox>
  );
}
