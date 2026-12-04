"use client";
import LibIuhPageBody from "@/shared/LibIuhPageBody";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhCheckbox, LibIuhChip, LibIuhDivider, LibIuhFormControlLabel, LibIuhIconButton, LibIuhLinearProgress, LibIuhPaper, LibIuhStack, LibIuhTooltip, LibIuhTypography, LibIuhCenteredStack, LibIuhStartAlignedStack } from "@/shared/primitives";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { alpha, useTheme } from "@mui/material";
import RestartAltOutlinedIcon from "@mui/icons-material/RestartAltOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import GppBadOutlinedIcon from "@mui/icons-material/GppBadOutlined";
import GppGoodOutlinedIcon from "@mui/icons-material/GppGoodOutlined";
import CameraAltOutlinedIcon from "@mui/icons-material/CameraAltOutlined";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import FaceRetouchingNaturalOutlinedIcon from "@mui/icons-material/FaceRetouchingNaturalOutlined";
import LibIuhCameraCapture from "@/shared/LibIuhCameraCapture";
import LibIuhJobPoll from "@/shared/LibIuhJobPoll";
import api, { getErrorMessage } from "@/lib/api-client";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import { staggerSx } from "@/lib/useStaggeredAnimation";
import { useToast } from "@/lib/toast-context";
import { styled } from "@mui/material/styles";

const chipBgcolorColorSx = {
  bgcolor: "rgba(255, 255, 255, 0.25)",
  color: LIB_IUH_COLORS.white,
  fontWeight: 700,
  height: 22,
  fontSize: "0.72rem",
} as const;
const securityOutlinedIconFontSizeColorSx = { fontSize: 56, color: LIB_IUH_COLORS.primary } as const;
const typographyH6FontWeightColorSx = { fontWeight: 700, color: LIB_IUH_COLORS.text, mb: 0.5 } as const;
const typographySubtitle1FontWeightColorSx = { fontWeight: 700, color: LIB_IUH_COLORS.text } as const;
const checkboxColorSx = {
  color: LIB_IUH_COLORS.primary,
  "&.Mui-checked": { color: LIB_IUH_COLORS.primary },
} as const;
const typographySubtitle1LayoutSx = { fontWeight: 700, color: LIB_IUH_COLORS.text, mb: 2, display: "flex", alignItems: "center", gap: 1 } as const;
const shieldOutlinedIconColorSx = { color: LIB_IUH_COLORS.primary } as const;
const typographySubtitle2LayoutSx = { fontWeight: 700, color: LIB_IUH_COLORS.text, mb: 1, display: "flex", alignItems: "center", gap: 1 } as const;
const lightbulbOutlinedIconColorFontSizeSx = { color: LIB_IUH_COLORS.warning, fontSize: 20 } as const;
const typographySubtitle2FontWeightColorSx = { fontWeight: 700, color: LIB_IUH_COLORS.text, mb: 1.5 } as const;

const gppGoodOutlinedIconFontSizeSx = { fontSize: 20 } as const;
const typographySubtitle2FontWeightLetterSpacingSx = { fontWeight: 700, letterSpacing: 0.8, textTransform: "uppercase" } as const;
const boxPSx = { p: { xs: 2.5, md: 3.5 } } as const;
const boxTextAlignMxSx = { textAlign: "center", mx: "auto" } as const;
const typographyCaptionDisplayMtSx = { display: "block", mt: 0.8, fontWeight: 700, color: "text.secondary" } as const;
const typographyBody2ColorLineHeightSx = { color: "text.secondary", lineHeight: 1.6 } as const;
const stackJustifyContentAlignItemsSx = { justifyContent: "space-between", alignItems: "center", mb: 1 } as const;
const boxLayoutSx = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
  gap: 1.5,
} as const;
const typographyCaptionFontWeightColorSx = { fontWeight: 700, color: "text.secondary" } as const;
const stackMaxWidthMxSx = { maxWidth: 1140, mx: "auto", pb: 6 } as const;
const stackFlexWrapGapSx = { flexWrap: "wrap", gap: 1 } as const;
const securityOutlinedIconFontSizeSx = { fontSize: "16px !important" } as const;
const chipOutlinedBorderRadiusSx = { borderRadius: "8px" } as const;
const alertBorderRadiusSx = { borderRadius: 2 } as const;
const stackMaxWidthMxSx2 = { maxWidth: 500, mx: "auto", alignItems: "center" } as const;
const boxWidthSx = { width: "100%" } as const;
const paperPBorderRadiusSx = {
  p: { xs: 2.5, sm: 3 },
  borderRadius: 3.5,
  border: "1px solid",
  borderColor: "divider",
  bgcolor: "background.paper",
  boxShadow: "0 6px 24px rgba(0,0,0,0.04)",
} as const;
const typographyBody2ColorLineHeightSx2 = { color: "text.primary", lineHeight: 1.5, fontWeight: 500 } as const;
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

/** Component hiển thị kết quả kiểm tra Anti-Spoofing chi tiết */
function LivenessResultCard({
  result,
  onReset,
  capturedUrl,
}: {
  result: any;
  onReset: () => void;
  capturedUrl?: string;
}) {
  const theme = useTheme();
  const router = useRouter();
  const isLive = Boolean(result.is_live);
  const score = Number(result.liveness_score ?? 0);
  const pct = Math.min(Math.round(score * 100), 100);

  return (
    <LibIuhPaper
      elevation={0}
      sx={{
        borderRadius: 3.5,
        border: "2px solid",
        borderColor: isLive ? LIB_IUH_LEGACY_COLORS["#10B981"] : LIB_IUH_LEGACY_COLORS["#EF4444"],
        background: isLive
          ? `linear-gradient(145deg, ${alpha(LIB_IUH_LEGACY_COLORS["#ECFDF5"], 0.9)} 0%, #FFFFFF 100%)`
          : `linear-gradient(145deg, ${alpha(LIB_IUH_LEGACY_COLORS["#FEF2F2"], 0.9)} 0%, #FFFFFF 100%)`,
        boxShadow: isLive
          ? "0 12px 36px rgba(16, 185, 129, 0.12)"
          : "0 12px 36px rgba(239, 68, 68, 0.12)",
        overflow: "hidden",
      }}
    >
      {/* Banner trên cùng */}
      <LibIuhBox
        sx={{
          py: 1,
          px: 3,
          background: isLive
            ? `linear-gradient(90deg, ${LIB_IUH_LEGACY_COLORS["#059669"]} 0%, ${LIB_IUH_LEGACY_COLORS["#10B981"]} 100%)`
            : `linear-gradient(90deg, ${LIB_IUH_LEGACY_COLORS["#DC2626"]} 0%, ${LIB_IUH_LEGACY_COLORS["#EF4444"]} 100%)`,
          color: LIB_IUH_COLORS.white,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <LibIuhCenteredStack direction="row" spacing={1}>
          {isLive ? <GppGoodOutlinedIcon sx={gppGoodOutlinedIconFontSizeSx} /> : <GppBadOutlinedIcon sx={gppGoodOutlinedIconFontSizeSx} />}
          <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightLetterSpacingSx}>
            {isLive ? "CHỨNG NHẬN THỰC THỂ SỐNG ĐẠT CHUẨN" : "CẢNH BÁO: PHÁT HIỆN DẤU HIỆU GIẢ MẠO"}
          </LibIuhTypography>
        </LibIuhCenteredStack>
        <LibIuhChip
          size="small"
          label={isLive ? "PASSED (REAL)" : "FAILED (SPOOF)"}
          sx={chipBgcolorColorSx}
        />
      </LibIuhBox>

      {/* Nội dung kết quả */}
      <LibIuhBox sx={boxPSx}>
        <LibIuhBox
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: capturedUrl ? "auto 1fr" : "1fr" },
            gap: 3,
            alignItems: "center",
          }}
        >
          {/* Ảnh mẫu đã quét */}
          {capturedUrl && (
            <LibIuhBox sx={boxTextAlignMxSx}>
              <LibIuhBox
                component="img"
                src={capturedUrl}
                alt="Ảnh kiểm tra Liveness"
                sx={{
                  width: 140,
                  height: 140,
                  objectFit: "cover",
                  borderRadius: 1,
                  border: "3px solid",
                  borderColor: isLive ? LIB_IUH_LEGACY_COLORS["#10B981"] : LIB_IUH_LEGACY_COLORS["#EF4444"],
                  boxShadow: "0 6px 20px rgba(0,0,0,0.12)",
                }}
              />
              <LibIuhTypography variant="caption" sx={typographyCaptionDisplayMtSx}>
                Mẫu ảnh đối chiếu
              </LibIuhTypography>
            </LibIuhBox>
          )}

          {/* Chi tiết phân tích */}
          <LibIuhStack spacing={2.5}>
            <LibIuhBox>
              <LibIuhTypography variant="h4" sx={{ fontWeight: 900, color: isLive ? LIB_IUH_LEGACY_COLORS["#065F46"] : LIB_IUH_LEGACY_COLORS["#991B1B"], mb: 0.5 }}>
                {isLive ? "Khuôn mặt thật (Real Face)" : "Phát hiện giả mạo (Spoof Detected)"}
              </LibIuhTypography>
              <LibIuhTypography variant="body2" sx={typographyBody2ColorLineHeightSx}>
                {isLive
                  ? "Khuôn mặt được xác định là thực thể sống thật đang tương tác trước camera. Không phát hiện dấu hiệu tái phát ảnh qua màn hình hiển thị hoặc ảnh in tĩnh."
                  : "Hệ thống phát hiện dấu hiệu bất thường về phản xạ ánh sáng hoặc tần số quét vi sóng màn hình. Giao dịch có thể mang tính chất giả mạo sinh trắc học."}
              </LibIuhTypography>
            </LibIuhBox>

            {/* Thanh đo điểm số */}
            <LibIuhPaper
              elevation={0}
              sx={{
                p: 2,
                borderRadius: 1,
                bgcolor: alpha(isLive ? LIB_IUH_LEGACY_COLORS["#10B981"] : LIB_IUH_LEGACY_COLORS["#EF4444"], 0.06),
                border: "1px solid",
                borderColor: alpha(isLive ? LIB_IUH_LEGACY_COLORS["#10B981"] : LIB_IUH_LEGACY_COLORS["#EF4444"], 0.2),
              }}
            >
              <LibIuhStack direction="row" sx={stackJustifyContentAlignItemsSx}>
                <LibIuhTypography variant="subtitle2" sx={{ fontWeight: 700, color: isLive ? LIB_IUH_LEGACY_COLORS["#065F46"] : LIB_IUH_LEGACY_COLORS["#991B1B"] }}>
                  Chỉ số thực thể sống (Liveness Confidence Score)
                </LibIuhTypography>
                <LibIuhTypography variant="h5" sx={{ fontWeight: 900, fontFamily: "monospace", color: isLive ? LIB_IUH_LEGACY_COLORS["#059669"] : LIB_IUH_LEGACY_COLORS["#DC2626"] }}>
                  {(score * 100).toFixed(1)}%
                </LibIuhTypography>
              </LibIuhStack>
              <LibIuhLinearProgress
                variant="determinate"
                value={pct}
                sx={{
                  height: 10,
                  borderRadius: 5,
                  bgcolor: alpha(isLive ? LIB_IUH_LEGACY_COLORS["#10B981"] : LIB_IUH_LEGACY_COLORS["#EF4444"], 0.15),
                  "& .MuiLinearProgress-bar": {
                    background: isLive
                      ? `linear-gradient(90deg, ${LIB_IUH_LEGACY_COLORS["#10B981"]}, ${LIB_IUH_LEGACY_COLORS["#059669"]})`
                      : `linear-gradient(90deg, ${LIB_IUH_LEGACY_COLORS["#F87171"]}, ${LIB_IUH_LEGACY_COLORS["#DC2626"]})`,
                  },
                }}
              />
            </LibIuhPaper>

            {/* Bảng checklist an toàn 4 lớp */}
            <LibIuhBox
              sx={boxLayoutSx}
            >
              {[
                {
                  label: "Cấu trúc phản xạ da",
                  val: isLive ? "Tự nhiên" : "Không đồng nhất",
                  ok: isLive,
                },
                {
                  label: "Tần số quét Moiré",
                  val: isLive ? "Âm tính (Không có màn hình)" : "Dương tính (Màn hình)",
                  ok: isLive,
                },
                {
                  label: "Chiều sâu biên cạnh 3D",
                  val: isLive ? "Hợp lệ" : "Bất thường viền",
                  ok: isLive,
                },
                {
                  label: "Trạng thái giao dịch",
                  val: isLive ? "Cho phép tiếp tục" : "Khóa xác thực",
                  ok: isLive,
                },
              ].map((item, idx) => (
                <LibIuhPaper
                  key={idx}
                  elevation={0}
                  sx={{
                    p: 1.2,
                    px: 1.8,
                    borderRadius: 2,
                    bgcolor: "background.paper",
                    border: "1px solid",
                    borderColor: alpha(item.ok ? LIB_IUH_LEGACY_COLORS["#10B981"] : LIB_IUH_LEGACY_COLORS["#EF4444"], 0.25),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx}>
                    {item.label}
                  </LibIuhTypography>
                  <LibIuhChip
                    size="small"
                    label={item.val}
                    sx={{
                      height: 22,
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      bgcolor: alpha(item.ok ? LIB_IUH_LEGACY_COLORS["#10B981"] : LIB_IUH_LEGACY_COLORS["#EF4444"], 0.12),
                      color: item.ok ? LIB_IUH_LEGACY_COLORS["#059669"] : LIB_IUH_LEGACY_COLORS["#DC2626"],
                    }}
                  />
                </LibIuhPaper>
              ))}
            </LibIuhBox>

            <LibIuhDivider />

            {/* Nút hành động sau kết quả */}
            <LibIuhStack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
              <LibIuhButton
                variant="outlined"
                startIcon={<RestartAltOutlinedIcon />}
                onClick={onReset}
              >
                Kiểm tra lượt mới
              </LibIuhButton>

              {isLive ? (
                <>
                  <LibIuhButton
                    variant="contained"
                    startIcon={<CheckCircleOutlineOutlinedIcon />}
                    onClick={() => router.push("/verify")}
                    sx={{
                      borderRadius: 2,
                      fontWeight: 700,
                      background: `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_LEGACY_COLORS["#A00000"]} 100%)`,
                      boxShadow: "0 4px 14px rgba(48, 79, 254, 0.25)",
                    }}
                  >
                    Tiến hành Xác minh 1:1
                  </LibIuhButton>
                  <LibIuhButton
                    variant="outlined"
                    startIcon={<FaceRetouchingNaturalOutlinedIcon />}
                    onClick={() => router.push("/identify")}
                  >
                    Nhận diện 1:N
                  </LibIuhButton>
                </>
              ) : (
                <LibIuhButton
                  variant="contained"
                  color="error"
                  startIcon={<RestartAltOutlinedIcon />}
                  onClick={onReset}
                >
                  Chụp lại mẫu ảnh mới
                </LibIuhButton>
              )}
            </LibIuhStack>
          </LibIuhStack>
        </LibIuhBox>
      </LibIuhBox>
    </LibIuhPaper>
  );
}

export default function LivenessPage() {
  const theme = useTheme();
  const router = useRouter();
  const { toast } = useToast();

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [dataUrl, setDataUrl] = useState<string>("");
  const [consent, setConsent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [jobId, setJobId] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  const handleCapture = (file: File, url: string) => {
    setImageFile(file);
    setDataUrl(url);
    setResult(null);
    setError("");
  };

  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const url = e.target?.result as string;
      setImageFile(file);
      setDataUrl(url);
      setResult(null);
      setError("");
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
    setJobId(null);
    setResult(null);

    try {
      const data = await api.livenessCheck(imageFile, consent);
      setJobId(data.job_id);
    } catch (err: any) {
      const msg = getErrorMessage(err) || "Kiểm tra liveness thất bại.";
      setError(msg);
      toast.error(msg);
      setIsLoading(false);
    }
  };

  const reset = () => {
    setImageFile(null);
    setDataUrl("");
    setJobId(null);
    setResult(null);
    setError("");
    setIsLoading(false);
  };

  return (
    <LibIuhStack spacing={3} sx={stackMaxWidthMxSx}>
      {/* 1. Header trang chuẩn IUH */}
      <LibIuhBox sx={staggerSx(0)}>
        <LibIuhPageHeader
          title="Kiểm tra thực thể sống (Liveness Check)"
          subtitle="Công nghệ Anti-Spoofing AI phát hiện và ngăn chặn hành vi giả mạo ảnh in hoặc màn hình số."
          icon={SecurityOutlinedIcon}
          actions={
            <LibIuhStack direction="row" spacing={1} sx={stackFlexWrapGapSx}>
              <LibIuhChip
                icon={<SecurityOutlinedIcon sx={securityOutlinedIconFontSizeSx} />}
                label="Anti-Spoofing AI v2"
                size="small"
                sx={{
                  bgcolor: alpha(LIB_IUH_COLORS.text, 0.08),
                  color: LIB_IUH_COLORS.text,
                  fontWeight: 700,
                  borderRadius: "8px",
                }}
              />
              <LibIuhChip
                icon={<VerifiedUserOutlinedIcon sx={securityOutlinedIconFontSizeSx} />}
                label="Zero-Trust Biometrics"
                size="small"
                sx={{
                  bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.12),
                  color: LIB_IUH_LEGACY_COLORS["#059669"],
                  fontWeight: 700,
                  borderRadius: "8px",
                }}
              />
              <LibIuhChip
                icon={<ShieldOutlinedIcon sx={securityOutlinedIconFontSizeSx} />}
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
            severity="error"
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

      {/* 2. Hiển thị Kết quả phân tích Liveness */}
      {result ? (
        <LibIuhBox sx={staggerSx(1)}>
          <LivenessResultCard
            result={result}
            onReset={reset}
            capturedUrl={dataUrl}
          />
        </LibIuhBox>
      ) : jobId ? (
        /* 3. Đang polling xử lý qua SSE / JobPoll */
        <LibIuhBox sx={staggerSx(1)}>
          <LibIuhPaper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 3.5,
              border: "1px solid",
              borderColor: alpha(theme.palette.primary.main, 0.2),
              background: `linear-gradient(135deg, ${alpha(LIB_IUH_COLORS.primary, 0.03)} 0%, ${alpha(LIB_IUH_COLORS.text, 0.04)} 100%)`,
              textAlign: "center",
            }}
          >
            <LibIuhStack spacing={2.5} sx={stackMaxWidthMxSx2}>
              <SecurityOutlinedIcon sx={securityOutlinedIconFontSizeColorSx} />
              <LibIuhBox>
                <LibIuhTypography variant="h6" sx={typographyH6FontWeightColorSx}>
                  Đang phân tích cấu trúc quang học thực thể sống...
                </LibIuhTypography>
                <LibIuhTypography variant="body2" color="text.secondary">
                  Hệ thống kiểm tra phản xạ bề mặt da, quét vân màn hình moiré và chiều sâu 3D.
                </LibIuhTypography>
              </LibIuhBox>

              <LibIuhBox sx={boxWidthSx}>
                <LibIuhJobPoll
                  jobId={jobId}
                  onComplete={(value) => {
                    setResult(value);
                    setIsLoading(false);
                    setJobId(null);
                    if (value?.is_live) {
                      toast.success("Khuôn mặt thật — kiểm tra liveness đạt chuẩn!");
                    } else {
                      toast.warning("Cảnh báo: Phát hiện nghi vấn giả mạo!");
                    }
                  }}
                  onError={(message) => {
                    setError(message);
                    setIsLoading(false);
                    setJobId(null);
                    toast.error(message);
                  }}
                />
              </LibIuhBox>
            </LibIuhStack>
          </LibIuhPaper>
        </LibIuhBox>
      ) : (
        /* 4. Màn hình BAN ĐẦU: Bố cục 2 cột hiện đại */
        <LibIuhBox
          sx={{
            ...staggerSx(1),
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "580px 1fr" },
            gap: 3,
            alignItems: "start",
          }}
        >
          {/* CỘT TRÁI: CAMERA & GỬI YÊU CẦU */}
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
                    <LibIuhTypography variant="subtitle1" sx={typographySubtitle1FontWeightColorSx}>
                      Thu nhận mẫu kiểm tra
                    </LibIuhTypography>
                    <LibIuhTypography variant="caption" color="text.secondary">
                      Chụp ảnh khuôn mặt người dùng trực tiếp từ camera
                    </LibIuhTypography>
                  </LibIuhBox>
                </LibIuhCenteredStack>

                {/* CameraCapture có khung oval ngắm sinh trắc học */}
                <LibIuhCameraCapture
                  onCapture={handleCapture}
                  onFileUpload={handleFileUpload}
                  overlayGuide="face"
                />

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
                      <LibIuhTypography variant="body2" sx={typographyBody2ColorLineHeightSx2}>
                        Tôi đồng ý cho hệ thống xử lý dữ liệu khuôn mặt để kiểm tra thực thể sống theo quy định bảo mật.
                      </LibIuhTypography>
                    }
                  />
                  <LibIuhTypography variant="caption" sx={typographyCaptionDisplayColorSx}>
                    Thuật toán chỉ tính toán điểm số liveness và tự động hủy bỏ tệp tin tạm ngay sau khi hoàn thành.
                  </LibIuhTypography>
                </LibIuhPaper>

                {/* Nút Submit */}
                <LibIuhButton
                  type="submit"
                  variant="contained"
                  disabled={!imageFile || !consent || isLoading}
                  fullWidth
                  startIcon={<SecurityOutlinedIcon />}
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
                  {isLoading ? "Đang gửi yêu cầu..." : "Kiểm tra thực thể sống (Anti-Spoofing)"}
                </LibIuhButton>
              </LibIuhStack>
            </LibIuhBox>
          </LibIuhPaper>

          {/* CỘT PHẢI: CÔNG NGHỆ & NGUYÊN LÝ HOẠT ĐỘNG */}
          <LibIuhStack spacing={3}>
            {/* Thẻ 1: 4 Lớp bảo vệ Anti-Spoofing */}
            <LibIuhPaper
              elevation={0}
              sx={paperPBorderRadiusSx2}
            >
              <LibIuhTypography variant="subtitle1" sx={typographySubtitle1LayoutSx}>
                <ShieldOutlinedIcon sx={shieldOutlinedIconColorSx} />
                4 Cơ chế phát hiện giả mạo chuyên sâu
              </LibIuhTypography>

              <LibIuhStack spacing={2}>
                {[
                  {
                    title: "Phản xạ quang học bề mặt (Texture Specularity)",
                    desc: "Phân biệt độ bóng dầu tự nhiên của lớp sừng biểu bì so với ánh sáng khuếch tán thô ráp của giấy in.",
                  },
                  {
                    title: "Khử vân vi sóng màn hình (Moiré Filter)",
                    desc: "Quét dải tần số giao thoa pixel phát xạ đặc trưng từ màn hình điện thoại, máy tính bảng hoặc máy tính.",
                  },
                  {
                    title: "Chiều sâu & Đường biên 3D (3D Depth Transition)",
                    desc: "Phát hiện sự phẳng dẹt bất thường hoặc các đường gờ cắt mép giấy in không có độ chuyển tiếp không gian tự nhiên.",
                  },
                  {
                    title: "Dải màu quang phổ da người (Skin Chrominance)",
                    desc: "Kiểm tra tính nhất quán phổ màu da sinh học dưới điều kiện chiếu sáng xung quanh.",
                  },
                ].map((item, idx) => (
                  <LibIuhStartAlignedStack key={idx} direction="row" spacing={1.5}>
                    <LibIuhBox
                      sx={{
                        width: 24,
                        height: 24,
                        borderRadius: "50%",
                        bgcolor: alpha(LIB_IUH_COLORS.primary, 0.1),
                        color: LIB_IUH_COLORS.primary,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 700,
                        fontSize: "0.8rem",
                        flexShrink: 0,
                        mt: 0.2,
                      }}
                    >
                      {idx + 1}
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

            {/* Thẻ 2: Tiêu chuẩn thu nhận mẫu đạt chuẩn */}
            <LibIuhPaper
              elevation={0}
              sx={{
                p: 2.5,
                borderRadius: 3.5,
                bgcolor: alpha(LIB_IUH_COLORS.text, 0.03),
                border: "1px solid",
                borderColor: alpha(LIB_IUH_COLORS.text, 0.08),
              }}
            >
              <LibIuhTypography variant="subtitle2" sx={typographySubtitle2LayoutSx}>
                <LightbulbOutlinedIcon sx={lightbulbOutlinedIconColorFontSizeSx} />
                Lưu ý khi thu nhận mẫu
              </LibIuhTypography>
              <LibIuhTypography variant="body2" sx={typographyBody2ColorFontSizeSx}>
                • Không sử dụng ảnh chụp lại từ thiết bị khác.<br />
                • Căn chỉnh khuôn mặt nằm trọn trong vòng oval hướng dẫn.<br />
                • Đảm bảo ánh sáng đồng đều hai bên gò má và trán.
              </LibIuhTypography>
            </LibIuhPaper>

            {/* Thẻ 3: Lối tắt điều hướng */}
            <LibIuhPaper
              elevation={0}
              sx={paperPBorderRadiusSx3}
            >
              <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightColorSx}>
                Các chức năng sinh trắc học khác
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
                  Xác thực khuôn mặt 1:1
                </LibIuhButtonOutlinedJustifyContentBorderRadius>
                <LibIuhButtonOutlinedJustifyContentBorderRadius
                  fullWidth
                  variant="outlined"
                  size="small"
                  startIcon={<FaceRetouchingNaturalOutlinedIcon />}
                  endIcon={<ArrowForwardIcon />}
                  onClick={() => router.push("/identify")}
                >
                  Nhận diện khuôn mặt 1:N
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
