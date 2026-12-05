"use client";
import type { TaskResult } from "@/interface/Itasks";
import type { PatronPublic } from "@/interface/Ipatrons";
import LibIuhPageBody from "@/shared/LibIuhPageBody";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhCheckbox, LibIuhChip, LibIuhCircularProgress, LibIuhDivider, LibIuhFormControlLabel, LibIuhIconButton, LibIuhLinearProgress, LibIuhPaper, LibIuhStack, LibIuhTab, LibIuhTabs, LibIuhTextField, LibIuhTooltip, LibIuhTypography, LibIuhSemiboldText, LibIuhBoldText, LibIuhStartAlignedStack, LibIuhCenteredStack, LibIuhFlexibleBox, LibIuhJustifiedStack, LibIuhBlockText } from "@/shared/primitives";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTaskSSE } from "@/lib/hooks/useTaskSSE";
import { useSearchParams, useRouter } from "next/navigation";
import { alpha, useTheme } from "@mui/material";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import ErrorOutlineOutlinedIcon from "@mui/icons-material/ErrorOutlineOutlined";
import FaceIcon from "@mui/icons-material/FaceOutlined";
import RestartAltOutlinedIcon from "@mui/icons-material/RestartAltOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import VideocamIcon from "@mui/icons-material/VideocamOutlined";
import PersonSearchOutlinedIcon from "@mui/icons-material/PersonSearchOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import CheckIcon from "@mui/icons-material/Check";
import LibIuhCameraCapture from "@/shared/LibIuhCameraCapture";
import LibIuhJobPoll from "@/shared/LibIuhJobPoll";
import { useAuth } from "@/lib/auth-context";
import api, { getErrorMessage } from "@/lib/api-client";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import { staggerSx } from "@/lib/useStaggeredAnimation";
import { getAlertSeverity } from "@/lib/alert-utils";
import { useToast } from "@/lib/toast-context";
import { styled } from "@mui/material/styles";

const boxLayoutSx7 = {
  position: "relative",
  borderRadius: 1,
  overflow: "hidden",
  bgcolor: LIB_IUH_LEGACY_COLORS["#0A0E17"],
  aspectRatio: "4 / 3",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
} as const;
const stackPositionInsetSx2 = { position: "absolute", inset: 0, bgcolor: "rgba(0,0,0,0.7)", color: LIB_IUH_LEGACY_COLORS["#FFF"], alignItems: "center", justifyContent: "center" } as const;
const circularProgressColorSx = { color: LIB_IUH_COLORS.warning } as const;
const typographyBody2TextAlignColorSx = { textAlign: "center", color: LIB_IUH_LEGACY_COLORS["#FFF"] } as const;
const stackPositionInsetSx3 = {
  position: "absolute",
  inset: 0,
  bgcolor: "rgba(10, 14, 23, 0.75)",
  backdropFilter: "blur(4px)",
  alignItems: "center",
  justifyContent: "center",
  color: LIB_IUH_LEGACY_COLORS["#FFF"],
} as const;
const buttonContainedBorderRadiusFontWeightSx = {
  borderRadius: 2,
  fontWeight: 700,
  bgcolor: LIB_IUH_COLORS.primary,
  "&:hover": { bgcolor: LIB_IUH_LEGACY_COLORS["#6B0000"] },
} as const;
const LibIuhButtonContainedBorderRadiusFontWeight = styled(LibIuhButton)(({ theme }) => theme.unstable_sx(buttonContainedBorderRadiusFontWeightSx)) as typeof LibIuhButton;
const avatarWidthHeightSx2 = {
  width: 56,
  height: 56,
  bgcolor: "rgba(48, 79, 254, 0.1)",
  color: LIB_IUH_COLORS.primary,
  fontWeight: 700,
  fontSize: "1.25rem",
} as const;
const shieldOutlinedIconColorFontSizeSx = { color: LIB_IUH_COLORS.text, fontSize: 24, mt: 0.25 } as const;
const chipBgcolorColorSx = { bgcolor: "rgba(16, 185, 129, 0.1)", color: LIB_IUH_LEGACY_COLORS["#10B981"], fontWeight: 700 } as const;
const chipBgcolorColorSx2 = { bgcolor: "rgba(212, 175, 55, 0.1)", color: LIB_IUH_COLORS.warning, fontWeight: 700 } as const;
const avatarWidthHeightSx3 = { width: 44, height: 44, bgcolor: LIB_IUH_COLORS.primary, fontWeight: 700 } as const;
const lockOutlinedIconFontSizeColorSx = { fontSize: 18, color: LIB_IUH_COLORS.text, mt: 0.25 } as const;
const buttonContainedBorderRadiusFontWeightSx2 = {
  borderRadius: 1,
  fontWeight: 700,
  py: 1.5,
  bgcolor: LIB_IUH_COLORS.primary,
  "&:hover": { bgcolor: LIB_IUH_LEGACY_COLORS["#6B0000"] },
  boxShadow: "0 4px 14px rgba(48, 79, 254, 0.3)",
} as const;
const lightbulbOutlinedIconColorFontSizeSx = { color: LIB_IUH_COLORS.warning, fontSize: 18 } as const;
const boxWidthHeightSx2 = { width: 6, height: 6, borderRadius: "50%", bgcolor: LIB_IUH_COLORS.warning } as const;

const stackMaxWidthMxSx = { maxWidth: 1040, mx: "auto" } as const;
const alertBorderRadiusSx = { borderRadius: 2.5 } as const;
const boxLayoutSx = { display: "grid", gridTemplateColumns: { xs: "1fr", md: "7fr 5fr" }, gap: 3 } as const;
const stackAlignItemsPySx = { alignItems: "center", py: 8, textAlign: "center" } as const;
const boxLayoutSx2 = {
  width: 72,
  height: 72,
  borderRadius: "50%",
  bgcolor: "rgba(16, 185, 129, 0.12)",
  color: "success.main",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
} as const;
const checkCircleOutlineOutlinedIconFontSizeSx = { fontSize: 44 } as const;
const typographyH5FontWeightColorSx = { fontWeight: 700, color: "success.main" } as const;
const typographyBody2MtSx = { mt: 0.5 } as const;
const circularProgressColorMtSx = { color: "success.main", mt: 1 } as const;
const stackPositionInsetSx = { position: "absolute", inset: 0, bgcolor: "rgba(0,0,0,0.85)", color: "error.main", alignItems: "center", justifyContent: "center", p: 3 } as const;
const videocamIconFontSizeSx = { fontSize: 48 } as const;
const boxLayoutSx3 = { position: "absolute", inset: 0, pointerEvents: "none", display: "flex", alignItems: "center", justifyContent: "center" } as const;
const boxPositionTopSx = { position: "absolute", top: 16, left: 16, width: 20, height: 20, borderTop: "3px solid #D4AF37", borderLeft: "3px solid #D4AF37" } as const;
const boxPositionTopSx2 = { position: "absolute", top: 16, right: 16, width: 20, height: 20, borderTop: "3px solid #D4AF37", borderRight: "3px solid #D4AF37" } as const;
const boxPositionBottomSx = { position: "absolute", bottom: 16, left: 16, width: 20, height: 20, borderBottom: "3px solid #D4AF37", borderLeft: "3px solid #D4AF37" } as const;
const boxPositionBottomSx2 = { position: "absolute", bottom: 16, right: 16, width: 20, height: 20, borderBottom: "3px solid #D4AF37", borderRight: "3px solid #D4AF37" } as const;
const boxWidthHeightSx = {
  width: "50%",
  height: "70%",
  borderRadius: "50%",
  border: "2px dashed rgba(212, 175, 55, 0.8)",
  boxShadow: "0 0 20px rgba(212, 175, 55, 0.2)",
} as const;
const typographyCaptionColorSx = { color: "rgba(255,255,255,0.7)" } as const;
const stackMtSx = { mt: 2 } as const;
const paperOutlinedBorderRadiusPSx = {
  borderRadius: 1,
  p: 2.5,
  bgcolor: "background.paper",
  borderColor: "divider",
} as const;
const LibIuhPaperOutlinedBorderRadiusP = styled(LibIuhPaper)(({ theme }) => theme.unstable_sx(paperOutlinedBorderRadiusPSx)) as typeof LibIuhPaper;
const typographyOverlineFontWeightColorSx = { fontWeight: 700, color: "text.secondary", letterSpacing: "0.08em" } as const;
const stackAlignItemsMtSx = { alignItems: "center", mt: 1.5, mb: 2 } as const;
const dividerMySx = { my: 1.5 } as const;
const chipHeightFontSizeSx = { height: 20, fontSize: "0.68rem", fontWeight: 700 } as const;
const typographyCaptionFontWeightColorSx = { fontWeight: 700, color: "primary.main" } as const;
const typographySubtitle2FontWeightColorSx = { fontWeight: 700, color: "text.primary" } as const;
const typographyCaptionDisplayMtSx = { display: "block", mt: 0.5, lineHeight: 1.5 } as const;
const stackMaxWidthMxSx2 = { maxWidth: 1120, mx: "auto" } as const;
const checkCircleOutlineOutlinedIconFontSizeSx2 = { fontSize: 16 } as const;
const boxLayoutSx4 = { display: "grid", gridTemplateColumns: { xs: "1fr", md: "7fr 5fr" }, gap: 3, alignItems: "center" } as const;
const checkCircleOutlineOutlinedIconFontSizeSx3 = { fontSize: 36 } as const;
const stackJustifyContentMbSx = { justifyContent: "space-between", mb: 1, alignItems: "center" } as const;
const typographyCaptionFontWeightColorSx2 = { fontWeight: 700, color: "text.secondary" } as const;
const linearProgressDeterminateHeightBorderRadiusSx = { height: 10, borderRadius: 5 } as const;
const typographyCaptionDisplayMtSx2 = { display: "block", mt: 0.75, fontSize: "0.7rem" } as const;
const alertBorderRadiusSx2 = { borderRadius: 2 } as const;
const stackPtSx = { pt: 1 } as const;
const avatarWidthHeightSx = { width: 48, height: 48, bgcolor: "primary.main", fontWeight: 700 } as const;
const stackFontSizeSx = { fontSize: "0.75rem" } as const;
const chipHeightFontSizeSx2 = { height: 18, fontSize: "0.62rem", fontWeight: 700 } as const;
const boxLayoutSx5 = { display: "grid", gridTemplateColumns: { xs: "1fr", md: "5fr 7fr" }, gap: 3 } as const;
const paperOutlinedBorderRadiusPSx2 = { borderRadius: 1, p: 2.5, bgcolor: "background.paper" } as const;
const typographySubtitle2FontWeightMbSx = { fontWeight: 700, mb: 1.5 } as const;
const tabsMinHeightMbSx = {
  minHeight: 38,
  mb: 2,
  "& .MuiTab-root": { minHeight: 38, py: 0.5, fontSize: "0.78rem", fontWeight: 700, textTransform: "none" },
} as const;
const buttonContainedBorderRadiusMinWidthSx = { borderRadius: 2, minWidth: 80, fontWeight: 700 } as const;
const chipHeightFontSizeSx3 = { height: 20, fontSize: "0.65rem", fontWeight: 700 } as const;
const buttonOutlinedAlignSelfBorderRadiusSx = { alignSelf: "flex-start", borderRadius: 2, fontSize: "0.72rem", fontWeight: 700 } as const;
const typographySubtitle2FontWeightMbSx2 = { fontWeight: 700, mb: 1 } as const;
const typographyCaptionLineHeightSx = { lineHeight: 1.45 } as const;
const typographyBody2FontWeightFontSizeSx = { fontWeight: 600, fontSize: "0.82rem" } as const;
const stackAlignItemsMbSx = { alignItems: "center", mb: 1 } as const;
const boxLayoutSx6 = { display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 1 } as const;

function decodeJwt(token: string): { sub: string } | null {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => `%${(`00${c.charCodeAt(0).toString(16)}`).slice(-2)}`)
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

/** Luồng xác minh tức thời khi mượn sách có mã sinh viên (?student_code=...) */
function BorrowVerifyFlow({ studentCode, onDone }: { studentCode: string; onDone: () => void }) {
  const router = useRouter();
  const theme = useTheme();
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [patronData, setPatronData] = useState<any | null>(null);
  const { state: sseState, start: startSSE, reset: resetSSE } = useTaskSSE(30000);

  // Load patron info
  useEffect(() => {
    (async () => {
      try {
        const res = await api.lookupPatron(studentCode);
        if (res.exists && res.patron) {
          setPatronData(res.patron);
        }
      } catch {
        // silent fail
      }
    })();
  }, [studentCode]);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraReady(false);
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
          audio: false,
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => setCameraReady(true);
        }
      } catch (err: any) {
        if (err.name === "NotAllowedError") setCameraError("Không có quyền truy cập camera.");
        else if (err.name === "NotFoundError") setCameraError("Không tìm thấy camera.");
        else setCameraError("Không thể khởi động camera.");
      }
    })();
    return () => stopCamera();
  }, [stopCamera]);

  useEffect(() => {
    return () => resetSSE();
  }, [resetSSE]);

  useEffect(() => {
    if (sseState.status === "SUCCESS" && sseState.result) {
      if (sseState.result.verified) {
        (async () => {
          try {
            const data = await api.getActiveBorrowsByStudentCode(studentCode);
            stopCamera();
            sessionStorage.setItem("verifiedPatron", JSON.stringify({
              student_code: studentCode,
              patron_id: data.patron.id,
              full_name: data.patron.full_name || data.patron.student_code,
              total: data.total,
              overdue_count: data.overdue_count,
            }));
            setSuccess(true);
            toast.success("Xác thực khuôn mặt thành công!");
            setTimeout(() => router.push("/borrow"), 1200);
          } catch (err: any) {
            const status = err?.response?.status || err?.status;
            const errMsg = status === 403 ? "Độc giả chưa ở trong thư viện hoặc thẻ đã bị khóa." : (getErrorMessage(err) || "Không thể kiểm tra thông tin độc giả");
            setError(errMsg);
            toast.error(errMsg);
            setVerifying(false);
          }
        })();
        return;
      }
      setError("Khuôn mặt không khớp với hồ sơ của bạn đọc này.");
      toast.error("Khuôn mặt không khớp với hồ sơ.");
      setVerifying(false);
      return;
    }
    if (sseState.status === "FAILURE" || sseState.status === "ERROR" || sseState.status === "TIMEOUT") {
      const errMsg = sseState.error || "Xác minh thất bại. Vui lòng thử lại.";
      setError(errMsg);
      toast.error(errMsg);
      setVerifying(false);
      return;
    }
  }, [sseState, studentCode, stopCamera, router, toast]);

  const handleVerify = useCallback(async () => {
    if (!videoRef.current) return;
    setVerifying(true);
    setError("");

    try {
      const video = videoRef.current;
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) { setError("Lỗi xử lý canvas"); setVerifying(false); return; }
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((b) => { if (b) resolve(b); else reject(new Error("toBlob failed")); }, "image/jpeg", 0.9);
      });
      const file = new File([blob], "capture.jpg", { type: "image/jpeg" });

      const lookupResult = await api.lookupPatron(studentCode);
      if (!lookupResult.exists || !lookupResult.patron) { setError("Không tìm thấy độc giả"); setVerifying(false); return; }
      if (lookupResult.is_expired) { setError("Thẻ độc giả đã hết hạn"); setVerifying(false); return; }
      if (lookupResult.is_locked) { setError("Thẻ độc giả đã bị khóa"); setVerifying(false); return; }

      const verifyResult = await api.verifyFace(file, lookupResult.patron.id, true);
      startSSE(verifyResult.job_id);
    } catch (err) {
      setError(getErrorMessage(err) || "Lỗi kết nối xác minh");
      setVerifying(false);
    }
  }, [studentCode, setError, setVerifying, startSSE]);

  return (
    <LibIuhStack spacing={3} sx={stackMaxWidthMxSx}>
      <LibIuhPageHeader
        title="Xác thực khuôn mặt bạn đọc"
        subtitle={`Quy trình mượn sách · Đối chiếu khuôn mặt sinh viên: ${studentCode}`}
        icon={VerifiedUserOutlinedIcon}
        gradient={`linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_COLORS.textSecondary} 50%, ${LIB_IUH_COLORS.primary} 100%)`}
        backHref="/borrow"
      />
<LibIuhPageBody>

      {error ? (
        <LibIuhAlert severity={getAlertSeverity(error)} sx={alertBorderRadiusSx} onClose={() => setError("")}>
          {error}
        </LibIuhAlert>
      ) : null}

      <LibIuhBox sx={boxLayoutSx}>
        {/* Left: Camera Feed with Biometric HUD */}
        <LibIuhPaper
          variant="outlined"
          sx={{
            borderRadius: 1,
            p: 2,
            bgcolor: "background.paper",
            boxShadow: (t) => t.palette.mode === "dark" ? "0 4px 20px rgba(0,0,0,0.3)" : "0 2px 12px rgba(0,0,0,0.05)",
          }}
        >
          {success ? (
            <LibIuhStack spacing={2.5} sx={stackAlignItemsPySx}>
              <LibIuhBox
                sx={boxLayoutSx2}
              >
                <CheckCircleOutlineOutlinedIcon sx={checkCircleOutlineOutlinedIconFontSizeSx} />
              </LibIuhBox>
              <LibIuhBox>
                <LibIuhTypography variant="h5" sx={typographyH5FontWeightColorSx}>
                  Xác thực danh tính thành công!
                </LibIuhTypography>
                <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2MtSx}>
                  Đã xác nhận đúng bạn đọc · Đang tự động chuyển sang phiếu mượn...
                </LibIuhTypography>
              </LibIuhBox>
              <LibIuhCircularProgress size={28} sx={circularProgressColorMtSx} />
            </LibIuhStack>
          ) : (
            <LibIuhBox
              sx={boxLayoutSx7}
            >
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="h-full w-full object-contain [transform:scaleX(-1)]"
              />

              {/* Loading / Error States */}
              {!cameraReady && !cameraError ? (
                <LibIuhStack sx={stackPositionInsetSx2} spacing={1.5}>
                  <LibIuhCircularProgress size={32} sx={circularProgressColorSx} />
                  <LibIuhSemiboldText variant="body2">Đang kết nối camera đối chiếu...</LibIuhSemiboldText>
                </LibIuhStack>
              ) : null}

              {cameraError ? (
                <LibIuhStack sx={stackPositionInsetSx} spacing={1.5}>
                  <VideocamIcon sx={videocamIconFontSizeSx} />
                  <LibIuhTypography variant="body2" sx={typographyBody2TextAlignColorSx}>{cameraError}</LibIuhTypography>
                  <LibIuhButton size="small" variant="outlined" color="inherit" onClick={() => { setCameraError(""); streamRef.current = null; }}>
                    Thử lại
                  </LibIuhButton>
                </LibIuhStack>
              ) : null}

              {/* Biometric HUD Overlay */}
              {cameraReady && !cameraError && !verifying ? (
                <LibIuhBox sx={boxLayoutSx3}>
                  <LibIuhBox sx={boxPositionTopSx} />
                  <LibIuhBox sx={boxPositionTopSx2} />
                  <LibIuhBox sx={boxPositionBottomSx} />
                  <LibIuhBox sx={boxPositionBottomSx2} />

                  <LibIuhBox
                    sx={boxWidthHeightSx}
                  />
                </LibIuhBox>
              ) : null}

              {/* Processing State */}
              {verifying ? (
                <LibIuhStack
                  sx={stackPositionInsetSx3}
                  spacing={2}
                >
                  <LibIuhCircularProgress size={44} sx={circularProgressColorSx} />
                  <LibIuhBoldText variant="subtitle1">Đang phân tích khuôn mặt...</LibIuhBoldText>
                  <LibIuhTypography variant="caption" sx={typographyCaptionColorSx}>Đang đối sánh vector 512D với hồ sơ</LibIuhTypography>
                </LibIuhStack>
              ) : null}
            </LibIuhBox>
          )}

          {!success ? (
            <LibIuhStack direction="row" spacing={1.5} sx={stackMtSx}>
              <LibIuhButton variant="outlined" onClick={() => router.push("/borrow")} disabled={verifying}>
                Quay lại
              </LibIuhButton>
              <LibIuhButtonContainedBorderRadiusFontWeight
                variant="contained"
                fullWidth
                startIcon={<FaceIcon />}
                onClick={handleVerify}
                disabled={verifying || !cameraReady || !!cameraError}
              >
                {verifying ? "Đang xác thực..." : "Xác nhận nhận diện ngay"}
              </LibIuhButtonContainedBorderRadiusFontWeight>
            </LibIuhStack>
          ) : null}
        </LibIuhPaper>

        {/* Right: Patron Info Card */}
        <LibIuhStack spacing={2.5}>
          <LibIuhPaperOutlinedBorderRadiusP
            variant="outlined"
          >
            <LibIuhTypography variant="overline" sx={typographyOverlineFontWeightColorSx}>
              THÔNG TIN BẠN ĐỌC ĐỐI CHIẾU
            </LibIuhTypography>

            <LibIuhStack direction="row" spacing={2} sx={stackAlignItemsMtSx}>
              <LibIuhAvatar
                src={patronData?.avatar_url || undefined}
                sx={avatarWidthHeightSx2}
              >
                {patronData?.full_name?.slice(0, 1) || studentCode.slice(0, 1)}
              </LibIuhAvatar>
              <LibIuhBox>
                <LibIuhBoldText variant="subtitle1" noWrap>
                  {patronData?.full_name || "Đang tải tên..."}
                </LibIuhBoldText>
                <LibIuhTypography variant="body2" color="text.secondary">
                  MSSV: <strong>{studentCode}</strong>
                </LibIuhTypography>
              </LibIuhBox>
            </LibIuhStack>

            <LibIuhDivider sx={dividerMySx} />

            <LibIuhStack spacing={1}>
              <LibIuhJustifiedStack direction="row">
                <LibIuhTypography variant="caption" color="text.secondary">Lớp / Đơn vị:</LibIuhTypography>
                <LibIuhBoldText variant="caption">{patronData?.class_name || "Chưa cập nhật"}</LibIuhBoldText>
              </LibIuhJustifiedStack>
              <LibIuhJustifiedStack direction="row">
                <LibIuhTypography variant="caption" color="text.secondary">Trạng thái thẻ:</LibIuhTypography>
                <LibIuhChip
                  size="small"
                  label={patronData?.status === "active" ? "Thẻ đang hoạt động" : "Bình thường"}
                  color="success"
                  sx={chipHeightFontSizeSx}
                />
              </LibIuhJustifiedStack>
              <LibIuhJustifiedStack direction="row">
                <LibIuhTypography variant="caption" color="text.secondary">Quy trình:</LibIuhTypography>
                <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx}>Mượn tài liệu thư viện</LibIuhTypography>
              </LibIuhJustifiedStack>
            </LibIuhStack>
          </LibIuhPaperOutlinedBorderRadiusP>

          {/* AI Security Notice */}
          <LibIuhPaper
            variant="outlined"
            sx={{
              borderRadius: 1,
              p: 2,
              bgcolor: (t) => t.palette.mode === "dark" ? "rgba(10, 37, 64, 0.3)" : "rgba(10, 37, 64, 0.03)",
              borderColor: "rgba(10, 37, 64, 0.15)",
            }}
          >
            <LibIuhStartAlignedStack direction="row" spacing={1.5}>
              <ShieldOutlinedIcon sx={shieldOutlinedIconColorFontSizeSx} />
              <LibIuhBox>
                <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightColorSx}>
                  Bảo mật sinh trắc học
                </LibIuhTypography>
                <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionDisplayMtSx}>
                  Hệ thống xác thực 1:1 kiểm tra khuôn mặt của bạn đọc với mẫu vector đã đăng ký nhằm đảm bảo chính chủ trước khi xuất phiếu mượn sách.
                </LibIuhTypography>
              </LibIuhBox>
            </LibIuhStartAlignedStack>
          </LibIuhPaper>
        </LibIuhStack>
      </LibIuhBox>
    </LibIuhPageBody>
</LibIuhStack>
  );
}

export default function VerifyPage() {
  const { toast } = useToast();
  const router = useRouter();
  const theme = useTheme();
  const searchParams = useSearchParams();
  const studentCodeParam = searchParams.get("student_code") || "";
  const { accessToken, user } = useAuth();

  const [tabMode, setTabMode] = useState<"patron" | "userid">("patron");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [targetUserId, setTargetUserId] = useState("");
  const [studentCodeInput, setStudentCodeInput] = useState("");
  const [lookedUpPatron, setLookedUpPatron] = useState<PatronPublic | null>(null);
  const [lookingUp, setLookingUp] = useState(false);
  const [consent, setConsent] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [jobId, setJobId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [result, setResult] = useState<TaskResult | null>(null);

  // Auto fill user ID if token exists
  useEffect(() => {
    if (accessToken) {
      const payload = decodeJwt(accessToken);
      if (payload?.sub && !targetUserId) {
        setTargetUserId(payload.sub);
      }
    }
  }, [accessToken, targetUserId]);

  // Quick lookup patron by student code
  const handleLookupPatron = async (codeToLookup?: string) => {
    const code = codeToLookup || studentCodeInput.trim();
    if (!code) return;
    setLookingUp(true);
    setError("");
    try {
      const res = await api.lookupPatron(code);
      if (res.exists && res.patron) {
        setLookedUpPatron(res.patron);
        setTargetUserId(res.patron.id);
        toast.success(`Đã tìm thấy bạn đọc: ${res.patron.full_name}`);
      } else {
        setLookedUpPatron(null);
        setError("Không tìm thấy bạn đọc với mã số này");
        toast.error("Không tìm thấy bạn đọc");
      }
    } catch (err) {
      setLookedUpPatron(null);
      const msg = getErrorMessage(err) || "Không thể tìm kiếm bạn đọc";
      setError(msg);
      toast.error(msg);
    } finally {
      setLookingUp(false);
    }
  };

  const handleCapture = (file: File) => {
    setImageFile(file);
    setResult(null);
    setError("");
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!imageFile || !targetUserId) {
      setError("Vui lòng chọn ảnh khuôn mặt và chỉ định người dùng cần xác minh.");
      return;
    }
    setError("");
    setIsLoading(true);
    setJobId(null);
    try {
      const res = await api.verifyFace(imageFile, targetUserId, consent);
      setJobId(res.job_id);
    } catch (err: any) {
      setError(getErrorMessage(err) || "Gửi yêu cầu xác thực thất bại.");
      setIsLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setImageFile(null);
    setJobId(null);
    setError("");
    setIsLoading(false);
  };

  // If student_code is present in URL, render the specialized BorrowVerifyFlow
  if (studentCodeParam) {
    return <BorrowVerifyFlow studentCode={studentCodeParam} onDone={() => {}} />;
  }

  const confidenceScore = result?.score != null ? Number(result.score) : null;
  const confidencePercent = confidenceScore != null ? (confidenceScore * 100).toFixed(1) : null;

  return (
    <LibIuhStack spacing={3} sx={stackMaxWidthMxSx2}>
      {/* Header */}
      <LibIuhBox sx={staggerSx(0)}>
        <LibIuhPageHeader
          title="Xác thực khuôn mặt 1:1"
          subtitle="So khớp ảnh chân dung trực tiếp với mẫu vector khuôn mặt của một bạn đọc hoặc nhân sự cụ thể."
          icon={VerifiedUserOutlinedIcon}
          gradient={`linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_COLORS.textSecondary} 40%, ${LIB_IUH_COLORS.primary} 100%)`}
          actions={
            <LibIuhStack direction="row" spacing={1}>
              <LibIuhChip
                icon={<CheckCircleOutlineOutlinedIcon sx={checkCircleOutlineOutlinedIconFontSizeSx2} />}
                label="Độ chính xác 99.8%"
                size="small"
                sx={chipBgcolorColorSx}
              />
              <LibIuhChip
                icon={<ShieldOutlinedIcon sx={checkCircleOutlineOutlinedIconFontSizeSx2} />}
                label="Anti-Spoofing AI"
                size="small"
                sx={chipBgcolorColorSx2}
              />
            </LibIuhStack>
          }
        />
      </LibIuhBox>
<LibIuhPageBody>

      {error ? (
        <LibIuhBox sx={staggerSx(1)}>
          <LibIuhAlert severity={getAlertSeverity(error)} sx={alertBorderRadiusSx} onClose={() => setError("")}>
            {error}
          </LibIuhAlert>
        </LibIuhBox>
      ) : null}

      {/* Main Content Area */}
      {jobId ? (
        <LibIuhBox sx={staggerSx(1)}>
          <LibIuhPaper
            variant="outlined"
            sx={{
              p: 4,
              borderRadius: 3.5,
              bgcolor: "background.paper",
              textAlign: "center",
              boxShadow: (t) => t.palette.mode === "dark" ? "0 4px 20px rgba(0,0,0,0.3)" : "0 2px 12px rgba(0,0,0,0.05)",
            }}
          >
            <LibIuhJobPoll
              jobId={jobId}
              onComplete={(value) => {
                setResult(value);
                setIsLoading(false);
                setJobId(null);
                if (value?.verified) {
                  toast.success("Xác thực khuôn mặt thành công!");
                } else {
                  toast.error("Khuôn mặt không khớp với hồ sơ!");
                }
              }}
              onError={(message) => {
                setError(message);
                setIsLoading(false);
                setJobId(null);
                toast.error(message);
              }}
            />
          </LibIuhPaper>
        </LibIuhBox>
      ) : result ? (
        /* Detailed Result Card */
        <LibIuhBox sx={staggerSx(1)}>
          <LibIuhPaper
            variant="outlined"
            sx={{
              p: { xs: 2.5, sm: 3.5 },
              borderRadius: 3.5,
              bgcolor: "background.paper",
              borderWidth: 2,
              borderColor: result.verified ? "success.main" : "error.main",
              boxShadow: result.verified
                ? "0 4px 24px rgba(16, 185, 129, 0.12)"
                : "0 4px 24px rgba(239, 68, 68, 0.12)",
            }}
          >
            <LibIuhBox sx={boxLayoutSx4}>
              {/* Left Result Badge */}
              <LibIuhStack spacing={2}>
                <LibIuhCenteredStack direction="row" spacing={2}>
                  <LibIuhBox
                    sx={{
                      width: 60,
                      height: 60,
                      borderRadius: "50%",
                      bgcolor: result.verified ? "rgba(16, 185, 129, 0.12)" : "rgba(239, 68, 68, 0.12)",
                      color: result.verified ? "success.main" : "error.main",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {result.verified ? (
                      <CheckCircleOutlineOutlinedIcon sx={checkCircleOutlineOutlinedIconFontSizeSx3} />
                    ) : (
                      <ErrorOutlineOutlinedIcon sx={checkCircleOutlineOutlinedIconFontSizeSx3} />
                    )}
                  </LibIuhBox>
                  <LibIuhBox>
                    <LibIuhTypography variant="h5" sx={{ fontWeight: 900, color: result.verified ? "success.main" : "error.main" }}>
                      {result.verified ? "XÁC THỰC THÀNH CÔNG (TRÙNG KHỚP)" : "XÁC THỰC THẤT BẠI (KHÔNG KHỚP)"}
                    </LibIuhTypography>
                    <LibIuhTypography variant="body2" color="text.secondary">
                      {result.verified
                        ? "Khuôn mặt chụp đối chiếu trùng khớp với hồ sơ lưu trữ trong cơ sở dữ liệu."
                        : "Đặc trưng sinh trắc học không trùng khớp với hồ sơ đích đã chỉ định."}
                    </LibIuhTypography>
                  </LibIuhBox>
                </LibIuhCenteredStack>

                {/* Confidence Score Bar */}
                {confidencePercent != null ? (
                  <LibIuhBox sx={{ mt: 1, p: 2, borderRadius: 1, bgcolor: (t) => t.palette.mode === "dark" ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)", border: 1, borderColor: "divider" }}>
                    <LibIuhStack direction="row" sx={stackJustifyContentMbSx}>
                      <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx2}>
                        ĐỘ TIN CẬY SINH TRẮC HỌC (CONFIDENCE SCORE)
                      </LibIuhTypography>
                      <LibIuhTypography variant="subtitle1" sx={{ fontWeight: 900, color: result.verified ? "success.main" : "error.main" }}>
                        {confidencePercent}%
                      </LibIuhTypography>
                    </LibIuhStack>
                    <LibIuhLinearProgress
                      variant="determinate"
                      value={Math.min(Number(confidencePercent), 100)}
                      color={result.verified ? "success" : "error"}
                      sx={linearProgressDeterminateHeightBorderRadiusSx}
                    />
                    <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionDisplayMtSx2}>
                      Ngưỡng chuẩn chấp thuận: <strong>≥ 75.0%</strong> · Thuật toán InsightFace ArcFace 512D
                    </LibIuhTypography>
                  </LibIuhBox>
                ) : null}

                {result.error ? (
                  <LibIuhAlert severity="error" sx={alertBorderRadiusSx2}>
                    {result.error}
                  </LibIuhAlert>
                ) : null}

                <LibIuhStack direction="row" spacing={1.5} sx={stackPtSx}>
                  <LibIuhButton
                    startIcon={<RestartAltOutlinedIcon />}
                    variant="outlined"
                    onClick={reset}
                  >
                    Xác thực lượt mới
                  </LibIuhButton>
                  {result.verified && lookedUpPatron?.student_code ? (
                    <LibIuhButtonContainedBorderRadiusFontWeight
                      variant="contained"
                      startIcon={<MenuBookOutlinedIcon />}
                      onClick={() => router.push(`/borrow?student_code=${lookedUpPatron.student_code}`)}
                    >
                      Tạo phiếu mượn sách
                    </LibIuhButtonContainedBorderRadiusFontWeight>
                  ) : null}
                </LibIuhStack>
              </LibIuhStack>

              {/* Right: Target Patron Details */}
              <LibIuhPaper
                variant="outlined"
                sx={{
                  p: 2.5,
                  borderRadius: 1,
                  bgcolor: (t) => t.palette.mode === "dark" ? "rgba(15, 23, 42, 0.4)" : "rgba(248, 250, 252, 0.8)",
                }}
              >
                <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx2}>
                  THÔNG TIN ĐỐI CHIẾU
                </LibIuhTypography>

                <LibIuhStack direction="row" spacing={1.5} sx={stackAlignItemsMtSx}>
                  <LibIuhAvatar
                    src={lookedUpPatron?.avatar_url || undefined}
                    sx={avatarWidthHeightSx}
                  >
                    {lookedUpPatron?.full_name?.slice(0, 1) || "U"}
                  </LibIuhAvatar>
                  <LibIuhBox>
                    <LibIuhBoldText variant="subtitle2" noWrap>
                      {lookedUpPatron?.full_name || "Người dùng ID: " + targetUserId.slice(0, 8) + "..."}
                    </LibIuhBoldText>
                    <LibIuhBlockText variant="caption" color="text.secondary" noWrap>
                      {lookedUpPatron?.student_code ? `MSSV: ${lookedUpPatron.student_code}` : `ID: ${targetUserId}`}
                    </LibIuhBlockText>
                  </LibIuhBox>
                </LibIuhStack>

                <LibIuhStack spacing={1} sx={stackFontSizeSx}>
                  <LibIuhJustifiedStack direction="row">
                    <LibIuhTypography variant="caption" color="text.secondary">Thời gian đối soát:</LibIuhTypography>
                    <LibIuhBoldText variant="caption">
                      {new Date().toLocaleTimeString("vi-VN")} - {new Date().toLocaleDateString("vi-VN")}
                    </LibIuhBoldText>
                  </LibIuhJustifiedStack>
                  <LibIuhJustifiedStack direction="row">
                    <LibIuhTypography variant="caption" color="text.secondary">Trạng thái bảo mật:</LibIuhTypography>
                    <LibIuhChip
                      size="small"
                      label={result.verified ? "Hợp lệ" : "Từ chối"}
                      color={result.verified ? "success" : "error"}
                      sx={chipHeightFontSizeSx2}
                    />
                  </LibIuhJustifiedStack>
                </LibIuhStack>
              </LibIuhPaper>
            </LibIuhBox>
          </LibIuhPaper>
        </LibIuhBox>
      ) : (
        /* Standalone Verification Form (2 Columns) */
        <LibIuhBox component="form" onSubmit={handleSubmit} sx={staggerSx(1)}>
          <LibIuhBox sx={boxLayoutSx5}>
            {/* Left Column: Target Selector & Consent */}
            <LibIuhStack spacing={2.5}>
              {/* Mode Selector Tabs */}
              <LibIuhPaper variant="outlined" sx={paperOutlinedBorderRadiusPSx2}>
                <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightMbSx}>
                  1. Chỉ định người dùng đối chiếu
                </LibIuhTypography>

                <LibIuhTabs
                  value={tabMode}
                  onChange={(_, val) => {
                    setTabMode(val);
                    setError("");
                  }}
                  sx={tabsMinHeightMbSx}
                >
                  <LibIuhTab label="Mã sinh viên" value="patron" />
                  <LibIuhTab label="User ID hệ thống" value="userid" />
                </LibIuhTabs>

                {tabMode === "patron" ? (
                  <LibIuhStack spacing={1.5}>
                    <LibIuhStack direction="row" spacing={1}>
                      <LibIuhTextField
                        placeholder="Nhập mã sinh viên (VD: 22664321)"
                        size="small"
                        fullWidth
                        value={studentCodeInput}
                        onChange={(e) => setStudentCodeInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleLookupPatron();
                          }
                        }}
                      />
                      <LibIuhButton
                        variant="contained"
                        size="small"
                        onClick={() => handleLookupPatron()}
                        disabled={lookingUp || !studentCodeInput.trim()}
                        sx={buttonContainedBorderRadiusMinWidthSx}
                      >
                        {lookingUp ? <LibIuhCircularProgress size={18} color="inherit" /> : "Tìm"}
                      </LibIuhButton>
                    </LibIuhStack>

                    {/* Patron Preview Card if Found */}
                    {lookedUpPatron ? (
                      <LibIuhBox
                        sx={{
                          p: 1.75,
                          borderRadius: 1,
                          bgcolor: (t) => t.palette.mode === "dark" ? "rgba(48, 79, 254, 0.12)" : "rgba(48, 79, 254, 0.04)",
                          border: "1px solid",
                          borderColor: "rgba(48, 79, 254, 0.2)",
                        }}
                      >
                        <LibIuhCenteredStack direction="row" spacing={1.5}>
                          <LibIuhAvatar
                            src={lookedUpPatron.avatar_url || undefined}
                            sx={avatarWidthHeightSx3}
                          >
                            {lookedUpPatron.full_name?.slice(0, 1)}
                          </LibIuhAvatar>
                          <LibIuhFlexibleBox>
                            <LibIuhBoldText variant="subtitle2" noWrap>
                              {lookedUpPatron.full_name}
                            </LibIuhBoldText>
                            <LibIuhBlockText variant="caption" color="text.secondary">
                              MSSV: {lookedUpPatron.student_code} · {lookedUpPatron.class_name || "Thư viện"}
                            </LibIuhBlockText>
                          </LibIuhFlexibleBox>
                          <LibIuhChip size="small" label="Đã chọn" color="success" sx={chipHeightFontSizeSx3} />
                        </LibIuhCenteredStack>
                      </LibIuhBox>
                    ) : null}
                  </LibIuhStack>
                ) : (
                  <LibIuhStack spacing={1.5}>
                    <LibIuhTextField
                      label="User ID"
                      value={targetUserId}
                      onChange={(e) => setTargetUserId(e.target.value)}
                      placeholder="Nhập UUID người dùng"
                      size="small"
                      required
                      fullWidth
                      slotProps={{ inputLabel: { shrink: true } }}
                    />
                    {user?.id ? (
                      <LibIuhButton
                        size="small"
                        variant="outlined"
                        onClick={() => {
                          setTargetUserId(user.id);
                          toast.info("Đã điền User ID của bạn.");
                        }}
                        sx={buttonOutlinedAlignSelfBorderRadiusSx}
                      >
                        Dùng User ID tài khoản hiện tại ({user.full_name || user.email})
                      </LibIuhButton>
                    ) : null}
                  </LibIuhStack>
                )}
              </LibIuhPaper>

              {/* Consent & Policy Card */}
              <LibIuhPaperOutlinedBorderRadiusP
                variant="outlined"
              >
                <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightMbSx2}>
                  2. Thỏa thuận dữ liệu sinh trắc học
                </LibIuhTypography>

                <LibIuhBox
                  sx={{
                    p: 1.5,
                    borderRadius: 2,
                    bgcolor: (t) => t.palette.mode === "dark" ? "rgba(10, 37, 64, 0.4)" : "rgba(10, 37, 64, 0.04)",
                    border: "1px solid rgba(10, 37, 64, 0.15)",
                    mb: 1.5,
                  }}
                >
                  <LibIuhStartAlignedStack direction="row" spacing={1.25}>
                    <LockOutlinedIcon sx={lockOutlinedIconFontSizeColorSx} />
                    <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionLineHeightSx}>
                      Dữ liệu ảnh khuôn mặt chỉ được trích xuất vector 512D tạm thời trong RAM để đối soát và tuân thủ Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân.
                    </LibIuhTypography>
                  </LibIuhStartAlignedStack>
                </LibIuhBox>

                <LibIuhFormControlLabel
                  control={
                    <LibIuhCheckbox
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      color="primary"
                    />
                  }
                  label={
                    <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFontSizeSx}>
                      Tôi đồng ý cho hệ thống xử lý dữ liệu khuôn mặt để xác thực 1:1.
                    </LibIuhTypography>
                  }
                />
              </LibIuhPaperOutlinedBorderRadiusP>

              {/* Submit Button */}
              <LibIuhButton
                type="submit"
                variant="contained"
                size="large"
                disabled={!imageFile || !targetUserId || !consent || isLoading}
                startIcon={<VerifiedUserOutlinedIcon />}
                fullWidth
                sx={buttonContainedBorderRadiusFontWeightSx2}
              >
                {isLoading ? "Đang gửi yêu cầu xác thực..." : "Tiến hành xác thực khuôn mặt"}
              </LibIuhButton>
            </LibIuhStack>

            {/* Right Column: Camera Capture & Instructions */}
            <LibIuhPaperOutlinedBorderRadiusP
              variant="outlined"
            >
              <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightMbSx}>
                Chụp hoặc tải ảnh đối soát
              </LibIuhTypography>

              <LibIuhCameraCapture
                title="Chụp ảnh chân dung người cần xác thực"
                overlayGuide="face"
                onCapture={handleCapture}
                onClear={() => setImageFile(null)}
              />

              {/* AI capture tips */}
              <LibIuhBox
                sx={{
                  mt: 2.5,
                  p: 2,
                  borderRadius: 1,
                  bgcolor: (t) => t.palette.mode === "dark" ? "rgba(255, 255, 255, 0.02)" : "rgba(0, 0, 0, 0.02)",
                  border: "1px dashed",
                  borderColor: "divider",
                }}
              >
                <LibIuhStack direction="row" spacing={1.25} sx={stackAlignItemsMbSx}>
                  <LightbulbOutlinedIcon sx={lightbulbOutlinedIconColorFontSizeSx} />
                  <LibIuhTypography variant="caption" sx={typographySubtitle2FontWeightColorSx}>
                    HƯỚNG DẪN ĐẠT ĐỘ CHUẨN XÁC CAO NHẤT
                  </LibIuhTypography>
                </LibIuhStack>
                <LibIuhBox sx={boxLayoutSx6}>
                  {[
                    "Khoảng cách 40 – 60cm từ camera",
                    "Ánh sáng đều, không ngược sáng",
                    "Nhìn thẳng, mắt ngang tầm ống kính",
                    "Không đeo kính râm hoặc khẩu trang",
                  ].map((tip, idx) => (
                    <LibIuhCenteredStack direction="row" spacing={0.75} key={idx}>
                      <LibIuhBox sx={boxWidthHeightSx2} />
                      <LibIuhTypography variant="caption" color="text.secondary">
                        {tip}
                      </LibIuhTypography>
                    </LibIuhCenteredStack>
                  ))}
                </LibIuhBox>
              </LibIuhBox>
            </LibIuhPaperOutlinedBorderRadiusP>
          </LibIuhBox>
        </LibIuhBox>
      )}
    </LibIuhPageBody>
</LibIuhStack>
  );
}
