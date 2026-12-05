"use client";
import type { FaceResultEvent } from "@/interface/Iaccess";
import LibIuhPageBody from "@/shared/LibIuhPageBody";
import LibIuhMoreActions from "@/shared/LibIuhMoreActions";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhCheckbox, LibIuhChip, LibIuhCircularProgress, LibIuhDivider, LibIuhFormControlLabel, LibIuhIconButton, LibIuhLinearProgress, LibIuhPaper, LibIuhStack, LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableContainer, LibIuhTableHead, LibIuhTableRow, LibIuhTooltip, LibIuhTypography, LibIuhCenteredStack, LibIuhBoldText, LibIuhStartAlignedStack, LibIuhBoldTableCell, LibIuhSemiboldTableCell } from "@/shared/primitives";
import { useEffect, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { alpha, useTheme } from "@mui/material";
import FaceRetouchingNaturalOutlinedIcon from "@mui/icons-material/FaceRetouchingNaturalOutlined";
import RestartAltOutlinedIcon from "@mui/icons-material/RestartAltOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import CenterFocusStrongOutlinedIcon from "@mui/icons-material/CenterFocusStrongOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import CameraAltOutlinedIcon from "@mui/icons-material/CameraAltOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import PersonOffOutlinedIcon from "@mui/icons-material/PersonOffOutlined";
import LibIuhCameraCapture from "@/shared/LibIuhCameraCapture";
import api, { getErrorMessage } from "@/lib/api-client";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import { staggerSx } from "@/lib/useStaggeredAnimation";
import { getAlertSeverity } from "@/lib/alert-utils";
import { useToast } from "@/lib/toast-context";
import { preprocessImage, isImageTooDark, getImageSizeReduction } from "@/lib/image-preprocessor";
import { styled } from "@mui/material/styles";

const circularProgressColorAnimationDurationSx = {
  color: LIB_IUH_COLORS.primary,
  animationDuration: "1.2s",
} as const;
const faceRetouchingNaturalOutlinedIconFontSizeColorSx = { fontSize: 36, color: LIB_IUH_COLORS.primary } as const;
const typographyH6FontWeightColorSx = { fontWeight: 700, color: LIB_IUH_COLORS.text, mb: 0.5 } as const;
const chipBgcolorColorSx = {
  bgcolor: "rgba(255, 255, 255, 0.25)",
  color: LIB_IUH_COLORS.white,
  fontWeight: 700,
  height: 22,
  fontSize: "0.72rem",
} as const;
const boxWidthHeightSx = {
  width: 96,
  height: 96,
  objectFit: "cover",
  borderRadius: "50%",
  border: "3px solid",
  borderColor: LIB_IUH_LEGACY_COLORS["#10B981"],
  boxShadow: "0 6px 16px rgba(16, 185, 129, 0.2)",
} as const;
const typographyCaptionDisplayMtSx2 = { display: "block", mt: 0.5, fontWeight: 700, color: LIB_IUH_LEGACY_COLORS["#10B981"] } as const;
const typographyH5FontWeightColorSx = { fontWeight: 900, color: LIB_IUH_COLORS.text, mb: 0.5 } as const;
const typographySubtitle2FontWeightColorSx = { fontWeight: 700, color: LIB_IUH_COLORS.text } as const;
const typographyCaptionFontWeightColorSx2 = { fontWeight: 700, color: LIB_IUH_LEGACY_COLORS["#059669"] } as const;
const chipHeightFontSizeSx = { height: 20, fontSize: "0.7rem", bgcolor: LIB_IUH_LEGACY_COLORS["#10B981"], color: LIB_IUH_LEGACY_COLORS["#FFF"], fontWeight: 700 } as const;
const checkboxColorSx = {
  color: LIB_IUH_COLORS.primary,
  "&.Mui-checked": { color: LIB_IUH_COLORS.primary },
} as const;
const typographySubtitle1LayoutSx = { fontWeight: 700, color: LIB_IUH_COLORS.text, mb: 2, display: "flex", alignItems: "center", gap: 1 } as const;
const speedOutlinedIconColorSx = { color: LIB_IUH_COLORS.primary } as const;
const typographySubtitle2LayoutSx = { fontWeight: 700, color: LIB_IUH_LEGACY_COLORS["#8B6F00"], mb: 1, display: "flex", alignItems: "center", gap: 1 } as const;
const typographySubtitle2FontWeightColorSx2 = { fontWeight: 700, color: LIB_IUH_COLORS.text, mb: 1.5 } as const;

const stackMaxWidthMxSx = { maxWidth: 1200, mx: "auto", pb: 6 } as const;
const stackFlexWrapGapSx = { flexWrap: "wrap", gap: 1 } as const;
const speedOutlinedIconFontSizeSx = { fontSize: "16px !important" } as const;
const chipOutlinedBorderRadiusFontWeightSx = { borderRadius: "8px", fontWeight: 600 } as const;
const chipOutlinedBorderRadiusSx = { borderRadius: "8px" } as const;
const alertBorderRadiusSx = { borderRadius: 2 } as const;
const stackAlignItemsMaxWidthSx = { alignItems: "center", maxWidth: 520, mx: "auto" } as const;
const boxPositionDisplaySx = { position: "relative", display: "inline-flex" } as const;
const boxLayoutSx = {
  position: "absolute",
  inset: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
} as const;
const boxWidthSx = { width: "100%" } as const;
const typographyCaptionLayoutSx = { color: "text.disabled", display: "flex", alignItems: "center", gap: 0.5 } as const;
const lockOutlinedIconFontSizeSx = { fontSize: 14 } as const;
const paperLayoutSx = {
  p: 2,
  px: 3,
  borderRadius: 1,
  border: "1px solid",
  borderColor: "divider",
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 2,
  bgcolor: "background.paper",
} as const;
const chipOutlinedBorderRadiusDisplaySx = { borderRadius: "8px", display: { xs: "none", sm: "inline-flex" } } as const;
const buttonOutlinedBorderRadiusFontWeightSx = {
  borderRadius: 2,
  fontWeight: 700,
  borderColor: "divider",
  color: "text.primary",
  "&:hover": { borderColor: "primary.main" },
} as const;
const personOffOutlinedIconFontSizeColorSx = { fontSize: 64, color: "text.secondary" } as const;
const stackMtSx = { mt: 2 } as const;
const verifiedUserOutlinedIconFontSizeSx = { fontSize: 18 } as const;
const typographySubtitle2FontWeightLetterSpacingSx = { fontWeight: 700, letterSpacing: 0.8, textTransform: "uppercase" } as const;
const boxPSx = { p: { xs: 2.5, md: 3.5 } } as const;
const boxLayoutSx2 = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", md: "auto 1fr auto" },
  gap: 3,
  alignItems: "center",
} as const;
const stackAlignItemsJustifyContentSx = { alignItems: "center", justifyContent: "center" } as const;
const boxTextAlignSx = { textAlign: "center" } as const;
const typographyCaptionDisplayMtSx = { display: "block", mt: 0.5, fontWeight: 700, color: "text.secondary" } as const;
const stackFlexWrapGapSx2 = { flexWrap: "wrap", gap: 0.8, mb: 1.5 } as const;
const badgeOutlinedIconFontSizeSx = { fontSize: "15px !important" } as const;
const typographyBody2LayoutSx = { color: "text.secondary", display: "flex", alignItems: "center", gap: 0.8 } as const;
const emailOutlinedIconFontSizeSx = { fontSize: 16 } as const;
const typographyCaptionFontWeightColorSx = { fontWeight: 700, color: "text.secondary", textTransform: "uppercase" } as const;
const paperBorderRadiusBorderSx = { borderRadius: 1, border: "1px solid", borderColor: "divider", overflow: "hidden" } as const;
const tableMinWidthSx = { minWidth: 700 } as const;
const tableCellFontWeightWidthSx = { fontWeight: 700, width: 70 } as const;
const tableCellFontWeightColorSx = { fontWeight: 700, color: "text.secondary" } as const;
const tableCellMinWidthSx = { minWidth: 160 } as const;
const typographyBody2FontFamilyFontWeightSx = { fontFamily: "monospace", fontWeight: 700 } as const;
const tableCellFontFamilyFontWeightSx = { fontFamily: "monospace", fontWeight: 700, color: "primary.main" } as const;
const tableCellColorSx = { color: "text.secondary" } as const;
const chipBorderRadiusSx = { borderRadius: "6px" } as const;
const paperPBorderRadiusSx = {
  p: { xs: 2.5, sm: 3 },
  borderRadius: 3.5,
  border: "1px solid",
  borderColor: "divider",
  bgcolor: "background.paper",
  boxShadow: "0 6px 24px rgba(0,0,0,0.04)",
} as const;
const typographyBody2ColorLineHeightSx = { color: "text.primary", lineHeight: 1.5, fontWeight: 500 } as const;
const typographyCaptionDisplayColorSx = { display: "block", color: "text.secondary", mt: 0.5, pl: 4 } as const;
const paperPBorderRadiusSx2 = {
  p: 3,
  borderRadius: 3.5,
  border: "1px solid",
  borderColor: "divider",
  bgcolor: "background.paper",
} as const;
const typographyBody2FontWeightColorSx = { fontWeight: 600, color: "text.primary" } as const;
const typographyCaptionColorLineHeightSx = { color: "text.secondary", lineHeight: 1.4, display: "block" } as const;
const lightbulbOutlinedIconFontSizeSx = { fontSize: 20 } as const;
const typographyBody2ColorFontSizeSx = { color: "text.secondary", fontSize: "0.875rem", lineHeight: 1.6 } as const;
const paperPBorderRadiusSx3 = {
  p: 2.5,
  borderRadius: 3.5,
  border: "1px solid",
  borderColor: "divider",
  bgcolor: "background.paper",
} as const;
const buttonOutlinedJustifyContentBorderRadiusSx = { justifyContent: "space-between", borderRadius: 2, fontWeight: 700, py: 1 } as const;
const LibIuhButtonOutlinedJustifyContentBorderRadius = styled(LibIuhButton)(({ theme }) => theme.unstable_sx(buttonOutlinedJustifyContentBorderRadiusSx)) as typeof LibIuhButton;

export default function IdentifyPage() {
  const theme = useTheme();
  const router = useRouter();
  const { toast } = useToast();

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [dataUrl, setDataUrl] = useState<string>("");
  const [consent, setConsent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");
  const [matches, setMatches] = useState<any[] | null>(null);
  const [processingTimeMs, setProcessingTimeMs] = useState<number | null>(null);
  const [connected, setConnected] = useState(false);
  const [lowLightWarning, setLowLightWarning] = useState(false);
  const [processingStats, setProcessingStats] = useState<{
    originalSize: number;
    processedSize: number;
    reduction: number;
  } | null>(null);
  const cleanupRef = useRef<(() => void) | null>(null);

  // Connect Realtime SSE for face identification events
  useEffect(() => {
    const cleanup = api.connectFaceResultSSE(
      (event: FaceResultEvent) => {
        if (event.process_type !== "identify") return;
        if (event.status === "SUCCESS" && event.result) {
          const resultMatches = event.result.matches;
          setMatches(Array.isArray(resultMatches) ? resultMatches : []);
          if (event.result.processing_time_ms) {
            setProcessingTimeMs(Number(event.result.processing_time_ms));
          }
          setIsLoading(false);
          setIsProcessing(false);
          toast.success("Đã hoàn tất nhận diện qua kênh SSE!");
        } else if (event.status === "FAILURE") {
          setError((event.result?.error as string) || "Nhận diện thất bại.");
          setIsLoading(false);
          setIsProcessing(false);
        }
      },
      (isConnected) => setConnected(isConnected),
    );
    cleanupRef.current = cleanup;
    return () => {
      cleanup();
      cleanupRef.current = null;
    };
  }, [toast]);

  const handleCapture = (file: File, url: string) => {
    setImageFile(file);
    setDataUrl(url);
    setMatches(null);
    setError("");
    setLowLightWarning(false);
    setProcessingStats(null);
    setProcessingTimeMs(null);
  };

  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const url = e.target?.result as string;
      setImageFile(file);
      setDataUrl(url);
      setMatches(null);
      setError("");
      setLowLightWarning(false);
      setProcessingStats(null);
      setProcessingTimeMs(null);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!imageFile) {
      toast.warning("Vui lòng chụp ảnh hoặc tải ảnh lên trước.");
      return;
    }
    if (!consent) {
      toast.warning("Vui lòng xác nhận đồng ý xử lý dữ liệu sinh trắc học.");
      return;
    }

    setError("");
    setIsLoading(true);
    setIsProcessing(true);
    setMatches(null);
    setLowLightWarning(false);
    setProcessingStats(null);

    const startTime = Date.now();

    try {
      // Preprocess image (resize to optimal AI dimensions 640x480 & check brightness)
      const preprocessed = await preprocessImage(imageFile, {
        maxWidth: 640,
        maxHeight: 480,
        quality: 0.88,
        convertToGrayscale: false,
        brightnessThreshold: 45,
      });

      const reduction = getImageSizeReduction(preprocessed.originalSize, preprocessed.processedSize);
      setProcessingStats({
        originalSize: preprocessed.originalSize,
        processedSize: preprocessed.processedSize,
        reduction,
      });

      if (isImageTooDark(preprocessed.brightness, 45)) {
        setLowLightWarning(true);
        setIsLoading(false);
        setIsProcessing(false);
        toast.warning("Ảnh chụp quá tối, vui lòng bật đèn hoặc di chuyển đến nơi sáng hơn.");
        return;
      }

      const reader = new FileReader();
      const base64 = await new Promise<string>((resolve, reject) => {
        reader.onload = () => {
          const result = reader.result as string;
          const base64Data = result.split(",")[1];
          resolve(base64Data);
        };
        reader.onerror = reject;
        reader.readAsDataURL(preprocessed.blob);
      });

      setIsProcessing(false);

      const result = await api.processFaceImageSync({
        image: base64,
        camera_id: "identify_dashboard",
        process_type: "identify",
        consent_given: consent,
      });

      const elapsed = Date.now() - startTime;
      setProcessingTimeMs(result.processing_time_ms || elapsed);

      if (result.status === "success" && result.result?.matches) {
        const found = Array.isArray(result.result.matches) ? result.result.matches : [];
        setMatches(found);
        if (found.length > 0) {
          toast.success(`Tìm thấy ${found.length} đối tượng khớp trong kho dữ liệu!`);
        } else {
          toast.info("Không tìm thấy khuôn mặt nào trùng khớp trong kho dữ liệu.");
        }
      } else if (result.result?.error) {
        const errTxt = String(result.result.error);
        setError(errTxt);
        toast.error(errTxt);
      } else {
        setError("Không nhận được kết quả nhận diện hợp lệ.");
      }
    } catch (err: any) {
      const msg = getErrorMessage(err) || "Nhận diện thất bại. Vui lòng thử lại.";
      setError(msg);
      toast.error(msg);
    } finally {
      setIsLoading(false);
      setIsProcessing(false);
    }
  };

  const reset = () => {
    setMatches(null);
    setDataUrl("");
    setImageFile(null);
    setError("");
    setIsLoading(false);
    setIsProcessing(false);
    setLowLightWarning(false);
    setProcessingStats(null);
    setProcessingTimeMs(null);
  };

  // Best match item (top 1)
  const bestMatch = matches && matches.length > 0 ? matches[0] : null;
  const bestScore = bestMatch ? Number(bestMatch.score ?? 0) : 0;
  const bestPercent = Number((bestScore * 100).toFixed(1));
  const otherMatches = matches && matches.length > 1 ? matches.slice(1) : [];

  // Function to direct to borrow with patron information
  const handleProceedToBorrow = useCallback((match: any) => {
    const studentCode = match.student_code || match.user_id;
    sessionStorage.setItem(
      "verifiedPatron",
      JSON.stringify({
        student_code: studentCode,
        patron_id: match.user_id,
        full_name: match.full_name || studentCode,
        total: 0,
        overdue_count: 0,
      })
    );
    router.push(`/borrow?student_code=${encodeURIComponent(studentCode)}`);
  }, [router]);

  return (
    <LibIuhStack spacing={3} sx={stackMaxWidthMxSx}>
      {/* 1. Header cao cấp chuẩn nhận diện IUH */}
      <LibIuhBox sx={staggerSx(0)}>
        <LibIuhPageHeader
          title="Nhận diện khuôn mặt (1:N)"
          subtitle="Truy vấn và định danh tự động trong kho dữ liệu sinh trắc học độc giả & cán bộ IUH."
          icon={FaceRetouchingNaturalOutlinedIcon}
          actions={
            <LibIuhStack direction="row" spacing={1} sx={stackFlexWrapGapSx}>
              <LibIuhChip
                icon={<SpeedOutlinedIcon sx={speedOutlinedIconFontSizeSx} />}
                label="Vector Search ChromaDB"
                size="small"
                sx={{
                  bgcolor: alpha(LIB_IUH_COLORS.text, 0.08),
                  color: LIB_IUH_COLORS.text,
                  fontWeight: 700,
                  borderRadius: "8px",
                }}
              />
              <LibIuhChip
                icon={<CenterFocusStrongOutlinedIcon sx={speedOutlinedIconFontSizeSx} />}
                label="Độ chính xác 99.8%"
                size="small"
                sx={{
                  bgcolor: alpha(LIB_IUH_COLORS.warning, 0.15),
                  color: LIB_IUH_LEGACY_COLORS["#8B6F00"],
                  fontWeight: 700,
                  borderRadius: "8px",
                }}
              />
              <LibIuhChip
                icon={
                  <LibIuhBox
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      bgcolor: connected ? LIB_IUH_LEGACY_COLORS["#10B981"] : LIB_IUH_LEGACY_COLORS["#F59E0B"],
                      boxShadow: connected ? "0 0 6px #10B981" : "none",
                    }}
                  />
                }
                label={connected ? "SSE Realtime Sẵn sàng" : "SSE Chờ kết nối"}
                size="small"
                variant="outlined"
                sx={chipOutlinedBorderRadiusFontWeightSx}
              />
              <LibIuhChip
                icon={<ShieldOutlinedIcon sx={speedOutlinedIconFontSizeSx} />}
                label="Nghị định 13/2023/NĐ-CP"
                size="small"
                variant="outlined"
                sx={chipOutlinedBorderRadiusSx}
              />
            </LibIuhStack>
          }
        />
      </LibIuhBox>
<LibIuhPageBody>

      {/* Thông báo lỗi nếu có */}
      {error && (
        <LibIuhBox sx={staggerSx(1)}>
          <LibIuhAlert
            severity={getAlertSeverity(error)}
            sx={alertBorderRadiusSx}
            action={
              <LibIuhButton color="inherit" size="small" onClick={reset}>
                Thử lại
              </LibIuhButton>
            }
          >
            {error}
          </LibIuhAlert>
        </LibIuhBox>
      )}

      {/* Cảnh báo ánh sáng yếu */}
      {lowLightWarning && (
        <LibIuhBox sx={staggerSx(1)}>
          <LibIuhAlert
            severity="warning"
            icon={<LightbulbOutlinedIcon />}
            sx={alertBorderRadiusSx}
            action={
              <LibIuhButton color="inherit" size="small" onClick={reset}>
                Chụp lại
              </LibIuhButton>
            }
          >
            Ảnh thu được có độ sáng thấp (dưới ngưỡng tối ưu)! Vui lòng di chuyển đến khu vực có ánh sáng tốt hơn để AI nhận diện chuẩn xác nhất.
          </LibIuhAlert>
        </LibIuhBox>
      )}

      {/* 2. Trạng thái ĐANG XỬ LÝ (Loading) */}
      {isLoading ? (
        <LibIuhBox sx={staggerSx(1)}>
          <LibIuhPaper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 1,
              border: "1px solid",
              borderColor: alpha(theme.palette.primary.main, 0.2),
              background: `linear-gradient(135deg, ${alpha(LIB_IUH_COLORS.primary, 0.03)} 0%, ${alpha(LIB_IUH_COLORS.text, 0.05)} 100%)`,
              textAlign: "center",
            }}
          >
            <LibIuhStack spacing={3} sx={stackAlignItemsMaxWidthSx}>
              <LibIuhBox sx={boxPositionDisplaySx}>
                <LibIuhCircularProgress
                  size={76}
                  thickness={3.5}
                  sx={circularProgressColorAnimationDurationSx}
                />
                <LibIuhBox
                  sx={boxLayoutSx}
                >
                  <FaceRetouchingNaturalOutlinedIcon sx={faceRetouchingNaturalOutlinedIconFontSizeColorSx} />
                </LibIuhBox>
              </LibIuhBox>

              <LibIuhBox>
                <LibIuhTypography variant="h6" sx={typographyH6FontWeightColorSx}>
                  {isProcessing ? "Đang tiền xử lý & tối ưu hóa vector..." : "Đang so khớp với kho vector sinh trắc học..."}
                </LibIuhTypography>
                <LibIuhTypography variant="body2" color="text.secondary">
                  InsightFace đang quét cosine similarity trên toàn bộ độc giả và cán bộ thư viện.
                </LibIuhTypography>
              </LibIuhBox>

              <LibIuhBox sx={boxWidthSx}>
                <LibIuhLinearProgress
                  sx={{
                    height: 8,
                    borderRadius: 1,
                    bgcolor: alpha(LIB_IUH_COLORS.primary, 0.1),
                    "& .MuiLinearProgress-bar": {
                      background: `linear-gradient(90deg, ${LIB_IUH_COLORS.primary}, ${LIB_IUH_COLORS.warning})`,
                    },
                  }}
                />
              </LibIuhBox>

              <LibIuhTypography variant="caption" sx={typographyCaptionLayoutSx}>
                <LockOutlinedIcon sx={lockOutlinedIconFontSizeSx} /> Dữ liệu được mã hóa đầu cuối và tuân thủ tiêu chuẩn an toàn thông tin
              </LibIuhTypography>
            </LibIuhStack>
          </LibIuhPaper>
        </LibIuhBox>
      ) : matches ? (
        /* 3. Trạng thái ĐÃ CÓ KẾT QUẢ NHẬN DIỆN */
        <LibIuhStack spacing={3} sx={staggerSx(1)}>
          {/* Thanh công cụ kết quả */}
          <LibIuhPaper
            elevation={0}
            sx={paperLayoutSx}
          >
            <LibIuhCenteredStack direction="row" spacing={1.5}>
              <LibIuhBox
                sx={{
                  p: 1,
                  borderRadius: 2,
                  bgcolor: matches.length > 0 ? alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.12) : alpha(LIB_IUH_LEGACY_COLORS["#F59E0B"], 0.12),
                  color: matches.length > 0 ? LIB_IUH_LEGACY_COLORS["#10B981"] : LIB_IUH_LEGACY_COLORS["#D97706"],
                  display: "flex",
                }}
              >
                {matches.length > 0 ? <VerifiedUserOutlinedIcon /> : <WarningAmberOutlinedIcon />}
              </LibIuhBox>
              <LibIuhBox>
                <LibIuhBoldText variant="subtitle1">
                  Tìm thấy {matches.length} kết quả khớp
                </LibIuhBoldText>
                <LibIuhTypography variant="caption" color="text.secondary">
                  Sắp xếp theo độ tin cậy giảm dần • Thời gian xử lý: {processingTimeMs ? `${processingTimeMs} ms` : "nhanh"}
                </LibIuhTypography>
              </LibIuhBox>
            </LibIuhCenteredStack>

            <LibIuhCenteredStack direction="row" spacing={1.5}>
              {processingStats && (
                <LibIuhChip
                  size="small"
                  variant="outlined"
                  label={`Đã nén tối ưu: -${processingStats.reduction}%`}
                  sx={chipOutlinedBorderRadiusDisplaySx}
                />
              )}
              <LibIuhButton
                startIcon={<RestartAltOutlinedIcon />}
                variant="outlined"
                onClick={reset}
                sx={buttonOutlinedBorderRadiusFontWeightSx}
              >
                Nhận diện lượt mới
              </LibIuhButton>
            </LibIuhCenteredStack>
          </LibIuhPaper>

          {/* Trường hợp KHÔNG tìm thấy ai khớp */}
          {matches.length === 0 ? (
            <LibIuhDashboardCard>
              <LibIuhEmptyState
                icon={<PersonOffOutlinedIcon sx={personOffOutlinedIconFontSizeColorSx} />}
                title="Không tìm thấy khuôn mặt trùng khớp trong kho dữ liệu"
                description="Hệ thống không tìm thấy độc giả hoặc cán bộ nào có độ tương đồng vượt ngưỡng nhận diện (>65%)."
                action={
                  <LibIuhStack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={stackMtSx}>
                    <LibIuhButton
                      variant="contained"
                      startIcon={<FaceRetouchingNaturalOutlinedIcon />}
                      onClick={reset}
                      sx={{
                        borderRadius: 2,
                        background: `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_LEGACY_COLORS["#A00000"]} 100%)`,
                      }}
                    >
                      Chụp lại góc khác
                    </LibIuhButton>
                    <LibIuhButton
                      variant="outlined"
                      startIcon={<SchoolOutlinedIcon />}
                      onClick={() => router.push("/patrons")}
                    >
                      Đăng ký khuôn mặt bạn đọc mới
                    </LibIuhButton>
                  </LibIuhStack>
                }
              />
            </LibIuhDashboardCard>
          ) : (
            /* Trường hợp CÓ KẾT QUẢ KHỚP */
            <LibIuhStack spacing={3}>
              {/* TOP 1 BEST MATCH CARD (Nổi bật nhất) */}
              {bestMatch && (
                <LibIuhPaper
                  elevation={0}
                  sx={{
                    borderRadius: 3.5,
                    border: "2px solid",
                    borderColor: bestScore >= 0.75 ? LIB_IUH_COLORS.warning : alpha(theme.palette.primary.main, 0.4),
                    background: `linear-gradient(145deg, ${alpha(LIB_IUH_LEGACY_COLORS["#FFFDF7"], 0.9)} 0%, ${alpha(LIB_IUH_COLORS.white, 1)} 100%)`,
                    boxShadow: "0 12px 36px rgba(212, 175, 55, 0.14)",
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  {/* Top ribbon banner */}
                  <LibIuhBox
                    sx={{
                      py: 0.8,
                      px: 3,
                      background: bestScore >= 0.75
                        ? `linear-gradient(90deg, ${LIB_IUH_LEGACY_COLORS["#B8860B"]} 0%, ${LIB_IUH_COLORS.warning} 50%, ${LIB_IUH_LEGACY_COLORS["#B8860B"]} 100%)`
                        : `linear-gradient(90deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_LEGACY_COLORS["#A00000"]} 100%)`,
                      color: LIB_IUH_COLORS.white,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <LibIuhCenteredStack direction="row" spacing={1}>
                      <VerifiedUserOutlinedIcon sx={verifiedUserOutlinedIconFontSizeSx} />
                      <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightLetterSpacingSx}>
                        Độ trùng khớp cao nhất (Top 1 Best Match)
                      </LibIuhTypography>
                    </LibIuhCenteredStack>
                    <LibIuhChip
                      size="small"
                      label={bestScore >= 0.8 ? "RẤT CAO" : bestScore >= 0.65 ? "ĐÁNG TIN CẬY" : "TRUNG BÌNH"}
                      sx={chipBgcolorColorSx}
                    />
                  </LibIuhBox>

                  {/* Main Best Match Content */}
                  <LibIuhBox sx={boxPSx}>
                    <LibIuhBox
                      sx={boxLayoutSx2}
                    >
                      {/* Avatar lớn + Ảnh đối chiếu */}
                      <LibIuhStack direction="row" spacing={2} sx={stackAlignItemsJustifyContentSx}>
                        <LibIuhBox sx={boxTextAlignSx}>
                          <LibIuhAvatar
                            src={bestMatch.avatar_url}
                            alt={bestMatch.full_name || "Patron"}
                            sx={{
                              width: 96,
                              height: 96,
                              border: "3px solid #D4AF37",
                              boxShadow: "0 6px 16px rgba(0,0,0,0.12)",
                              bgcolor: alpha(LIB_IUH_COLORS.primary, 0.1),
                              color: LIB_IUH_COLORS.primary,
                              fontSize: 34,
                              fontWeight: 700,
                              mx: "auto",
                            }}
                          >
                            {(bestMatch.full_name || bestMatch.user_id || "U").charAt(0).toUpperCase()}
                          </LibIuhAvatar>
                          <LibIuhTypography variant="caption" sx={typographyCaptionDisplayMtSx}>
                            Hồ sơ gốc
                          </LibIuhTypography>
                        </LibIuhBox>

                        {dataUrl && (
                          <LibIuhBox sx={boxTextAlignSx}>
                            <LibIuhBox
                              component="img"
                              src={dataUrl}
                              alt="Ảnh vừa quét"
                              sx={boxWidthHeightSx}
                            />
                            <LibIuhTypography variant="caption" sx={typographyCaptionDisplayMtSx2}>
                              Ảnh vừa quét
                            </LibIuhTypography>
                          </LibIuhBox>
                        )}
                      </LibIuhStack>

                      {/* Thông tin hồ sơ */}
                      <LibIuhBox>
                        <LibIuhTypography variant="h5" sx={typographyH5FontWeightColorSx}>
                          {bestMatch.full_name || "Độc giả IUH"}
                        </LibIuhTypography>

                        <LibIuhStack direction="row" spacing={1} sx={stackFlexWrapGapSx2}>
                          <LibIuhChip
                            icon={<BadgeOutlinedIcon sx={badgeOutlinedIconFontSizeSx} />}
                            label={`MSSV/ID: ${bestMatch.student_code || bestMatch.user_id}`}
                            size="small"
                            sx={{
                              fontFamily: "monospace",
                              fontWeight: 700,
                              bgcolor: alpha(LIB_IUH_COLORS.text, 0.08),
                              color: LIB_IUH_COLORS.text,
                            }}
                          />
                          {bestMatch.class_name && (
                            <LibIuhChip
                              icon={<SchoolOutlinedIcon sx={badgeOutlinedIconFontSizeSx} />}
                              label={`Lớp: ${bestMatch.class_name}`}
                              size="small"
                              variant="outlined"
                            />
                          )}
                          <LibIuhChip
                            label={bestMatch.role === "staff" ? "Cán bộ thư viện" : bestMatch.role === "faculty" ? "Giảng viên" : "Sinh viên"}
                            size="small"
                            sx={{
                              bgcolor: bestMatch.role === "staff" ? alpha(LIB_IUH_COLORS.primary, 0.1) : alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.1),
                              color: bestMatch.role === "staff" ? LIB_IUH_COLORS.primary : LIB_IUH_LEGACY_COLORS["#059669"],
                              fontWeight: 700,
                            }}
                          />
                        </LibIuhStack>

                        {bestMatch.email && (
                          <LibIuhTypography variant="body2" sx={typographyBody2LayoutSx}>
                            <EmailOutlinedIcon sx={emailOutlinedIconFontSizeSx} />
                            {bestMatch.email}
                          </LibIuhTypography>
                        )}
                      </LibIuhBox>

                      {/* Score Meter & Quick Action Buttons */}
                      <LibIuhPaper
                        elevation={0}
                        sx={{
                          p: 2,
                          borderRadius: 1,
                          bgcolor: alpha(theme.palette.background.default, 0.6),
                          border: "1px solid",
                          borderColor: "divider",
                          textAlign: "center",
                          minWidth: { md: 240 },
                        }}
                      >
                        <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx}>
                          Điểm tin cậy sinh trắc
                        </LibIuhTypography>
                        <LibIuhTypography
                          variant="h3"
                          sx={{
                            fontWeight: 900,
                            fontFamily: "monospace",
                            color: bestScore >= 0.75 ? LIB_IUH_LEGACY_COLORS["#10B981"] : bestScore >= 0.5 ? LIB_IUH_LEGACY_COLORS["#D97706"] : LIB_IUH_LEGACY_COLORS["#EF4444"],
                            my: 0.5,
                          }}
                        >
                          {bestPercent}%
                        </LibIuhTypography>
                        <LibIuhLinearProgress
                          variant="determinate"
                          value={Math.min(bestPercent, 100)}
                          sx={{
                            height: 8,
                            borderRadius: 1,
                            bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.12),
                            mb: 2,
                            "& .MuiLinearProgress-bar": {
                              background: bestScore >= 0.75
                                ? `linear-gradient(90deg, ${LIB_IUH_LEGACY_COLORS["#10B981"]}, ${LIB_IUH_LEGACY_COLORS["#059669"]})`
                                : `linear-gradient(90deg, ${LIB_IUH_LEGACY_COLORS["#F59E0B"]}, ${LIB_IUH_LEGACY_COLORS["#D97706"]})`,
                            },
                          }}
                        />

                        <LibIuhStack spacing={1}>
                          <LibIuhButton
                            fullWidth
                            variant="contained"
                            startIcon={<MenuBookOutlinedIcon />}
                            onClick={() => handleProceedToBorrow(bestMatch)}
                            sx={{
                              borderRadius: 2,
                              fontWeight: 700,
                              background: `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_LEGACY_COLORS["#A00000"]} 100%)`,
                              boxShadow: "0 4px 14px rgba(48, 79, 254, 0.25)",
                              "&:hover": {
                                background: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#7A0000"]} 0%, ${LIB_IUH_COLORS.primary} 100%)`,
                              },
                            }}
                          >
                            Tạo phiếu mượn sách
                          </LibIuhButton>

                          <LibIuhButton
                            fullWidth
                            size="small"
                            variant="outlined"
                            startIcon={<CheckCircleOutlineOutlinedIcon />}
                            onClick={() => router.push(`/verify?student_code=${encodeURIComponent(bestMatch.student_code || bestMatch.user_id)}`)}
                          >
                            Xác minh 1:1 chuyên sâu
                          </LibIuhButton>
                        </LibIuhStack>
                      </LibIuhPaper>
                    </LibIuhBox>
                  </LibIuhBox>
                </LibIuhPaper>
              )}

              {/* DANH SÁCH CÁC ỨNG VIÊN CÒN LẠI (CANDIDATE LIST) */}
              {otherMatches.length > 0 && (
                <LibIuhPaper elevation={0} sx={paperBorderRadiusBorderSx}>
                  <LibIuhBox sx={{ p: 2, px: 3, bgcolor: alpha(LIB_IUH_COLORS.text, 0.03), borderBottom: "1px solid", borderColor: "divider" }}>
                    <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightColorSx}>
                      Các đối tượng trùng khớp tiềm năng khác ({otherMatches.length})
                    </LibIuhTypography>
                    <LibIuhTypography variant="caption" color="text.secondary">
                      Kết quả có độ tương đồng thấp hơn Top 1 trong kho dữ liệu vector
                    </LibIuhTypography>
                  </LibIuhBox>

                  <LibIuhTableContainer>
                    <LibIuhTable sx={tableMinWidthSx}>
                      <LibIuhTableHead>
                        <LibIuhTableRow>
                          <LibIuhTableCell sx={tableCellFontWeightWidthSx}>Hạng</LibIuhTableCell>
                          <LibIuhBoldTableCell>Độ tin cậy</LibIuhBoldTableCell>
                          <LibIuhBoldTableCell>Mã bạn đọc</LibIuhBoldTableCell>
                          <LibIuhBoldTableCell>Họ và tên</LibIuhBoldTableCell>
                          <LibIuhBoldTableCell>Email</LibIuhBoldTableCell>
                          <LibIuhBoldTableCell>Vai trò</LibIuhBoldTableCell>
                          <LibIuhBoldTableCell align="right">Thao tác</LibIuhBoldTableCell>
                        </LibIuhTableRow>
                      </LibIuhTableHead>
                      <LibIuhTableBody>
                        {otherMatches.map((match, idx) => {
                          const score = Number(match.score ?? 0);
                          const pct = Number((score * 100).toFixed(1));
                          const code = match.student_code || match.user_id;

                          return (
                            <LibIuhTableRow key={`${match.user_id}-${idx}`} hover>
                              <LibIuhTableCell sx={tableCellFontWeightColorSx}>
                                #{idx + 2}
                              </LibIuhTableCell>
                              <LibIuhTableCell sx={tableCellMinWidthSx}>
                                <LibIuhCenteredStack direction="row" spacing={1}>
                                  <LibIuhLinearProgress
                                    variant="determinate"
                                    value={Math.min(pct, 100)}
                                    sx={{
                                      width: 80,
                                      height: 6,
                                      borderRadius: 1,
                                      bgcolor: alpha(theme.palette.divider, 0.6),
                                      "& .MuiLinearProgress-bar": {
                                        bgcolor: score >= 0.7 ? "success.main" : score >= 0.5 ? "warning.main" : "error.main",
                                      },
                                    }}
                                  />
                                  <LibIuhTypography variant="body2" sx={typographyBody2FontFamilyFontWeightSx}>
                                    {pct}%
                                  </LibIuhTypography>
                                </LibIuhCenteredStack>
                              </LibIuhTableCell>
                              <LibIuhTableCell sx={tableCellFontFamilyFontWeightSx}>
                                {code}
                              </LibIuhTableCell>
                              <LibIuhSemiboldTableCell>
                                {match.full_name || "-"}
                              </LibIuhSemiboldTableCell>
                              <LibIuhTableCell sx={tableCellColorSx}>
                                {match.email || "-"}
                              </LibIuhTableCell>
                              <LibIuhTableCell>
                                <LibIuhChip
                                  size="small"
                                  label={match.role || "Sinh viên"}
                                  sx={chipBorderRadiusSx}
                                />
                              </LibIuhTableCell>
                              <LibIuhTableCell align="right">
                                <LibIuhMoreActions actions={[{ key: "borrow", label: "Mượn sách", icon: <ArrowForwardIcon />, onClick: () => handleProceedToBorrow(match) }]} />
                              </LibIuhTableCell>
                            </LibIuhTableRow>
                          );
                        })}
                      </LibIuhTableBody>
                    </LibIuhTable>
                  </LibIuhTableContainer>
                </LibIuhPaper>
              )}
            </LibIuhStack>
          )}
        </LibIuhStack>
      ) : (
        /* 4. Trạng thái BAN ĐẦU: BỐ CỤC 2 CỘT HIỆN ĐẠI */
        <LibIuhBox
          sx={{
            ...staggerSx(1),
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "580px 1fr" },
            gap: 3,
            alignItems: "start",
          }}
        >
          {/* CỘT TRÁI: CAMERA & ĐIỀU KHOẢN */}
          <LibIuhPaper
            elevation={0}
            sx={paperPBorderRadiusSx}
          >
            <LibIuhBox component="form" onSubmit={handleSubmit}>
              <LibIuhStack spacing={2.5}>
                {/* Header card trái */}
                <LibIuhCenteredStack direction="row" spacing={1.5}>
                  <LibIuhBox
                    sx={{
                      p: 1,
                      borderRadius: 2,
                      bgcolor: alpha(LIB_IUH_COLORS.primary, 0.08),
                      color: LIB_IUH_COLORS.primary,
                      display: "flex",
                    }}
                  >
                    <CameraAltOutlinedIcon />
                  </LibIuhBox>
                  <LibIuhBox>
                    <LibIuhTypography variant="subtitle1" sx={typographySubtitle2FontWeightColorSx}>
                      Thu nhận ảnh khuôn mặt
                    </LibIuhTypography>
                    <LibIuhTypography variant="caption" color="text.secondary">
                      Chụp trực tiếp từ webcam hoặc tải lên từ thiết bị
                    </LibIuhTypography>
                  </LibIuhBox>
                </LibIuhCenteredStack>

                {/* Component CameraCapture với Reticle khuôn mặt chuyên nghiệp */}
                <LibIuhCameraCapture
                  onCapture={handleCapture}
                  onFileUpload={handleFileUpload}
                  overlayGuide="face"
                />

                {/* Thông tin tiền xử lý ảnh */}
                {processingStats && (
                  <LibIuhPaper
                    elevation={0}
                    sx={{
                      p: 1.5,
                      borderRadius: 2,
                      bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.06),
                      border: "1px dashed",
                      borderColor: alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.3),
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx2}>
                      Tối ưu hóa ảnh AI: {Math.round(processingStats.originalSize / 1024)} KB → {Math.round(processingStats.processedSize / 1024)} KB
                    </LibIuhTypography>
                    <LibIuhChip
                      size="small"
                      label={`Tiết kiệm ${processingStats.reduction}% dung lượng`}
                      sx={chipHeightFontSizeSx}
                    />
                  </LibIuhPaper>
                )}

                {/* Hộp cam kết bảo vệ dữ liệu sinh trắc học */}
                <LibIuhPaper
                  elevation={0}
                  sx={{
                    p: 2,
                    borderRadius: 1,
                    bgcolor: alpha(LIB_IUH_COLORS.text, 0.03),
                    border: "1px solid",
                    borderColor: alpha(LIB_IUH_COLORS.text, 0.08),
                  }}
                >
                  <LibIuhFormControlLabel
                    control={
                      <LibIuhCheckbox
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        sx={checkboxColorSx}
                      />
                    }
                    label={
                      <LibIuhTypography variant="body2" sx={typographyBody2ColorLineHeightSx}>
                        Tôi đồng ý cho hệ thống trích xuất vector khuôn mặt phục vụ định danh và mượn trả tài liệu theo quy định thư viện IUH.
                      </LibIuhTypography>
                    }
                  />
                  <LibIuhTypography variant="caption" sx={typographyCaptionDisplayColorSx}>
                    Dữ liệu khuôn mặt được mã hóa thành vector 512 chiều, không lưu trữ ảnh thô trái phép theo Nghị định 13/2023/NĐ-CP.
                  </LibIuhTypography>
                </LibIuhPaper>

                {/* Nút Submit nhận diện */}
                <LibIuhButton
                  type="submit"
                  variant="contained"
                  disabled={!imageFile || !consent || isLoading}
                  fullWidth
                  startIcon={<FaceRetouchingNaturalOutlinedIcon />}
                  sx={{
                    height: 48,
                    borderRadius: 1,
                    fontWeight: 700,
                    fontSize: "1rem",
                    background: `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_LEGACY_COLORS["#A00000"]} 100%)`,
                    boxShadow: "0 6px 18px rgba(48, 79, 254, 0.28)",
                    "&:hover": {
                      background: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#7A0000"]} 0%, ${LIB_IUH_COLORS.primary} 100%)`,
                    },
                    "&.Mui-disabled": {
                      background: alpha(theme.palette.action.disabledBackground, 0.6),
                    },
                  }}
                >
                  {isLoading ? "Đang xử lý nhận diện..." : "Tìm kiếm & Nhận diện (1:N)"}
                </LibIuhButton>
              </LibIuhStack>
            </LibIuhBox>
          </LibIuhPaper>

          {/* CỘT PHẢI: QUY TRÌNH KỸ THUẬT & HƯỚNG DẪN */}
          <LibIuhStack spacing={3}>
            {/* Thẻ 1: Quy trình hoạt động */}
            <LibIuhPaper
              elevation={0}
              sx={paperPBorderRadiusSx2}
            >
              <LibIuhTypography variant="subtitle1" sx={typographySubtitle1LayoutSx}>
                <SpeedOutlinedIcon sx={speedOutlinedIconColorSx} />
                Quy trình nhận diện 1:N AI
              </LibIuhTypography>

              <LibIuhStack spacing={2}>
                {[
                  {
                    step: "1",
                    title: "Thu nhận & Tiền xử lý",
                    desc: "Chuẩn hóa kích thước 640x480, kiểm tra cân bằng sáng và xoay khuôn mặt trực diện.",
                  },
                  {
                    step: "2",
                    title: "Trích xuất 512-D Embedding",
                    desc: "Mạng nơ-ron sâu InsightFace trích xuất vector đặc trưng sinh trắc học duy nhất.",
                  },
                  {
                    step: "3",
                    title: "Quét Cosine Similarity",
                    desc: "Tìm kiếm song song trong cơ sở dữ liệu vector ChromaDB với độ trễ dưới 200ms.",
                  },
                  {
                    step: "4",
                    title: "Xác thực danh tính & Trả kết quả",
                    desc: "Lọc ngưỡng tin cậy (>65%), liên kết hồ sơ độc giả và tạo phiên làm việc mượn sách tức thì.",
                  },
                ].map((item) => (
                  <LibIuhStartAlignedStack key={item.step} direction="row" spacing={2}>
                    <LibIuhBox
                      sx={{
                        width: 28,
                        height: 28,
                        borderRadius: "50%",
                        bgcolor: alpha(LIB_IUH_COLORS.primary, 0.1),
                        color: LIB_IUH_COLORS.primary,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 700,
                        fontSize: "0.85rem",
                        flexShrink: 0,
                        mt: 0.2,
                      }}
                    >
                      {item.step}
                    </LibIuhBox>
                    <LibIuhBox>
                      <LibIuhTypography variant="body2" sx={typographyBody2FontWeightColorSx}>
                        {item.title}
                      </LibIuhTypography>
                      <LibIuhTypography variant="caption" sx={typographyCaptionColorLineHeightSx}>
                        {item.desc}
                      </LibIuhTypography>
                    </LibIuhBox>
                  </LibIuhStartAlignedStack>
                ))}
              </LibIuhStack>
            </LibIuhPaper>

            {/* Thẻ 2: Hướng dẫn đạt kết quả cao */}
            <LibIuhPaper
              elevation={0}
              sx={{
                p: 2.5,
                borderRadius: 3.5,
                bgcolor: alpha(LIB_IUH_COLORS.warning, 0.08),
                border: "1px solid",
                borderColor: alpha(LIB_IUH_COLORS.warning, 0.3),
              }}
            >
              <LibIuhTypography variant="subtitle2" sx={typographySubtitle2LayoutSx}>
                <LightbulbOutlinedIcon sx={lightbulbOutlinedIconFontSizeSx} />
                Mẹo nhận diện chính xác
              </LibIuhTypography>
              <LibIuhTypography variant="body2" sx={typographyBody2ColorFontSizeSx}>
                • Giữ khoảng cách 40 - 70 cm trước ống kính camera.<br />
                • Tháo khẩu trang, kính râm và vén tóc che trán/mắt.<br />
                • Tránh ánh sáng đèn chiếu ngược từ phía sau lưng.
              </LibIuhTypography>
            </LibIuhPaper>

            {/* Thẻ 3: Lối tắt nghiệp vụ liên quan */}
            <LibIuhPaper
              elevation={0}
              sx={paperPBorderRadiusSx3}
            >
              <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightColorSx2}>
                Chuyển nhanh sang chế độ khác
              </LibIuhTypography>

              <LibIuhStack spacing={1}>
                <LibIuhButtonOutlinedJustifyContentBorderRadius
                  fullWidth
                  variant="outlined"
                  size="small"
                  startIcon={<CheckCircleOutlineOutlinedIcon />}
                  endIcon={<ArrowForwardIcon />}
                  onClick={() => router.push("/verify")}
                >
                  Xác minh 1:1 theo Mã sinh viên
                </LibIuhButtonOutlinedJustifyContentBorderRadius>
                <LibIuhButtonOutlinedJustifyContentBorderRadius
                  fullWidth
                  variant="outlined"
                  size="small"
                  startIcon={<VisibilityOutlinedIcon />}
                  endIcon={<ArrowForwardIcon />}
                  onClick={() => router.push("/liveness")}
                >
                  Kiểm tra thực thể sống (Anti-Spoofing)
                </LibIuhButtonOutlinedJustifyContentBorderRadius>
              </LibIuhStack>
            </LibIuhPaper>
          </LibIuhStack>
        </LibIuhBox>
      )}
    </LibIuhPageBody>
</LibIuhStack>
  );
}
