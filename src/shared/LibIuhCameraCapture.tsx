"use client";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhBox, LibIuhButton, LibIuhChip, LibIuhCircularProgress, LibIuhPaper, LibIuhStack, LibIuhTypography, LibIuhBoldText, LibIuhSemiboldText } from "@/shared/primitives";
import { useCallback, useEffect, useRef, useState } from "react";
import { alpha, useTheme } from "@mui/material";
import AddAPhotoOutlinedIcon from "@mui/icons-material/AddAPhotoOutlined";
import CameraswitchOutlinedIcon from "@mui/icons-material/CameraswitchOutlined";
import PhotoCameraOutlinedIcon from "@mui/icons-material/PhotoCameraOutlined";
import UploadFileOutlinedIcon from "@mui/icons-material/UploadFileOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import CloseIcon from "@mui/icons-material/Close";
import LibIuhCameraFallback from "@/shared/LibIuhCameraFallback";
import { styled } from "@mui/material/styles";

const boxLayoutSx3 = {
  position: "absolute",
  top: 12,
  left: 12,
  bgcolor: "rgba(16, 185, 129, 0.9)",
  backdropFilter: "blur(6px)",
  color: LIB_IUH_LEGACY_COLORS["#FFF"],
  px: 1.5,
  py: 0.5,
  borderRadius: 2,
  display: "flex",
  alignItems: "center",
  gap: 0.75,
  boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
} as const;
const circularProgressColorSx = { color: LIB_IUH_COLORS.warning } as const;
const boxPositionBottomSx3 = {
  position: "absolute",
  bottom: 16,
  bgcolor: "rgba(10, 14, 23, 0.75)",
  backdropFilter: "blur(6px)",
  border: "1px solid rgba(255, 255, 255, 0.15)",
  color: LIB_IUH_LEGACY_COLORS["#FFF"],
  px: 2,
  py: 0.5,
  borderRadius: 99,
} as const;
const boxLayoutSx4 = {
  width: 64,
  height: 64,
  borderRadius: "50%",
  bgcolor: "rgba(255, 255, 255, 0.06)",
  border: "1px dashed rgba(255, 255, 255, 0.2)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: LIB_IUH_COLORS.warning,
} as const;
const typographySubtitle2FontWeightColorSx = { fontWeight: 700, color: LIB_IUH_LEGACY_COLORS["#FFF"], mb: 0.5 } as const;
const buttonContainedBorderRadiusFontWeightSx2 = {
  borderRadius: 2,
  fontWeight: 700,
  py: 1,
  bgcolor: LIB_IUH_COLORS.primary,
  "&:hover": { bgcolor: LIB_IUH_LEGACY_COLORS["#6B0000"] },
} as const;

const stackWidthSx = { width: "100%" } as const;
const inputDisplayStyle = { display: "none" } as const;
const boxLayoutSx = { position: "relative", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" } as const;
const boxWidthHeightSx = { width: "100%", height: "100%", objectFit: "contain" } as const;
const checkCircleOutlineOutlinedIconFontSizeSx = { fontSize: 16 } as const;
const boxPositionWidthSx = { position: "relative", width: "100%", height: "100%" } as const;
const boxWidthHeightSx2 = { width: "100%", height: "100%", objectFit: "contain", transform: "scaleX(-1)" } as const;
const stackPositionInsetSx = {
  position: "absolute",
  inset: 0,
  bgcolor: "rgba(10, 14, 23, 0.8)",
  backdropFilter: "blur(4px)",
  color: "common.white",
  alignItems: "center",
  justifyContent: "center",
} as const;
const boxLayoutSx2 = {
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
} as const;
const boxPositionTopSx = { position: "absolute", top: 16, left: 16, width: 24, height: 24, borderTop: "3px solid #D4AF37", borderLeft: "3px solid #D4AF37", borderRadius: "2px 0 0 0" } as const;
const boxPositionTopSx2 = { position: "absolute", top: 16, right: 16, width: 24, height: 24, borderTop: "3px solid #D4AF37", borderRight: "3px solid #D4AF37", borderRadius: "0 2px 0 0" } as const;
const boxPositionBottomSx = { position: "absolute", bottom: 16, left: 16, width: 24, height: 24, borderBottom: "3px solid #D4AF37", borderLeft: "3px solid #D4AF37", borderRadius: "0 0 0 2px" } as const;
const boxPositionBottomSx2 = { position: "absolute", bottom: 16, right: 16, width: 24, height: 24, borderBottom: "3px solid #D4AF37", borderRight: "3px solid #D4AF37", borderRadius: "0 0 2px 0" } as const;
const boxWidthHeightSx3 = {
  width: { xs: "55%", sm: "44%" },
  height: { xs: "72%", sm: "68%" },
  borderRadius: "50%",
  border: "2px dashed rgba(212, 175, 55, 0.85)",
  boxShadow: "0 0 24px rgba(212, 175, 55, 0.25), inset 0 0 20px rgba(212, 175, 55, 0.1)",
  position: "relative",
  animation: "pulse 2.5s infinite ease-in-out",
  "@keyframes pulse": {
    "0%, 100%": { opacity: 0.85, transform: "scale(1)" },
    "50%": { opacity: 1, transform: "scale(1.02)" },
  },
} as const;
const typographyCaptionFontWeightLetterSpacingSx = { fontWeight: 600, letterSpacing: "0.02em" } as const;
const stackAlignItemsTextAlignSx = {
  alignItems: "center",
  textAlign: "center",
  color: "grey.300",
  p: 3,
} as const;
const photoCameraOutlinedIconFontSizeSx = { fontSize: 32 } as const;
const typographyCaptionColorMaxWidthSx = { color: "rgba(255, 255, 255, 0.6)", maxWidth: 300, display: "block" } as const;
const chipMaxWidthHeightSx = { maxWidth: 360, height: "auto", py: 0.5, "& .MuiChip-label": { whiteSpace: "normal" } } as const;
const buttonOutlinedBorderRadiusFontWeightSx = { borderRadius: 2, fontWeight: 700, minWidth: 150 } as const;
const buttonContainedBorderRadiusFontWeightSx = { borderRadius: 2, fontWeight: 700, py: 1 } as const;
const LibIuhButtonContainedBorderRadiusFontWeight = styled(LibIuhButton)(({ theme }) => theme.unstable_sx(buttonContainedBorderRadiusFontWeightSx)) as typeof LibIuhButton;
const buttonOutlinedBorderRadiusFontWeightSx2 = { borderRadius: 2, fontWeight: 700, minWidth: 100 } as const;

export interface CameraCaptureProps {
  onCapture: (file: File, dataUrl: string) => void;
  showManualFallback?: boolean;
  manualLabel?: string;
  manualPlaceholder?: string;
  onManualSubmit?: (value: string) => void;
  onFileUpload?: (file: File) => void;
  overlayGuide?: "face" | "none";
  onClear?: () => void;
  title?: string;
}

export default function LibIuhCameraCapture({
  onCapture,
  showManualFallback,
  manualLabel,
  manualPlaceholder,
  onManualSubmit,
  onFileUpload,
  overlayGuide = "face",
  onClear,
  title,
}: CameraCaptureProps) {
  const theme = useTheme();
  const [image, setImage] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string>("");
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [error, setError] = useState<string>("");
  const [cameraReady, setCameraReady] = useState(false);
  const [showFallback, setShowFallback] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const readyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const frameCaptureRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastFrameRef = useRef<string | null>(null);
  const hasCameraWorkedRef = useRef(false);

  const stopCamera = useCallback(() => {
    if (frameCaptureRef.current) {
      clearInterval(frameCaptureRef.current);
      frameCaptureRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsCameraOn(false);
    setCameraReady(false);
  }, []);

  const startCamera = useCallback(async () => {
    try {
      setError("");
      setShowFallback(false);
      setCameraReady(false);
      stopCamera();
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 640, min: 320 }, height: { ideal: 480, min: 240 } },
        audio: false,
      });
      streamRef.current = stream;
      setIsCameraOn(true);
    } catch (err: any) {
      if (err.name === "NotAllowedError") setError("Không có quyền truy cập camera. Hãy cấp quyền camera cho trình duyệt rồi thử lại.");
      else if (err.name === "NotFoundError") setError("Không tìm thấy camera trên thiết bị.");
      else setError("Không thể khởi động camera.");
      setIsCameraOn(false);
      setShowFallback(true);
    }
  }, [stopCamera]);

  useEffect(() => {
    if (!isCameraOn || !videoRef.current || !streamRef.current) return;
    const video = videoRef.current;
    const onReady = () => {
      setCameraReady(true);
      hasCameraWorkedRef.current = true;
    };
    video.onloadedmetadata = onReady;
    video.onplaying = onReady;
    video.onerror = () => {
      setError("Camera gặp lỗi khi phát hình.");
      setShowFallback(true);
    };
    video.srcObject = streamRef.current;
    if (video.readyState >= 2) {
      onReady();
      hasCameraWorkedRef.current = true;
    }
    readyTimeoutRef.current = setTimeout(() => {
      setCameraReady(true);
      hasCameraWorkedRef.current = true;
    }, 3000);
    return () => {
      if (readyTimeoutRef.current) clearTimeout(readyTimeoutRef.current);
      video.srcObject = null;
    };
  }, [isCameraOn]);

  useEffect(() => {
    if (!isCameraOn || !cameraReady || !videoRef.current) return;
    frameCaptureRef.current = setInterval(() => {
      const video = videoRef.current;
      if (!video || video.videoWidth === 0 || !streamRef.current) return;
      try {
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(video, 0, 0);
        lastFrameRef.current = canvas.toDataURL("image/jpeg", 0.3);
      } catch {
        lastFrameRef.current = null;
      }
    }, 2000);
    return () => {
      if (frameCaptureRef.current) clearInterval(frameCaptureRef.current);
    };
  }, [isCameraOn, cameraReady]);

  const capturePhoto = () => {
    if (!videoRef.current || !cameraReady || videoRef.current.videoWidth === 0) {
      setError("Camera chưa sẵn sàng, vui lòng đợi thêm một chút.");
      return;
    }
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setError("Không thể chụp ảnh từ camera.");
      return;
    }
    ctx.drawImage(videoRef.current, 0, 0);
    canvas.toBlob((blob) => {
      if (!blob) return;
      const capturedFile = new File([blob], `capture_${Date.now()}.jpg`, { type: "image/jpeg" });
      const dataUrl = canvas.toDataURL("image/jpeg");
      setImage(dataUrl);
      setImageName("Ảnh chụp từ camera");
      onCapture(capturedFile, dataUrl);
      stopCamera();
    }, "image/jpeg", 0.9);
  };

  const handleFileSelected = (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("Vui lòng chọn định dạng ảnh hợp lệ (JPG, PNG, WEBP).");
      return;
    }
    setError("");
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      setImage(dataUrl);
      setImageName(file.name);
      onCapture(file, dataUrl);
      onFileUpload?.(file);
      stopCamera();
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelected(e.dataTransfer.files[0]);
    }
  };

  const reset = () => {
    setImage(null);
    setImageName("");
    setError("");
    setShowFallback(false);
    stopCamera();
    onClear?.();
  };

  useEffect(() => () => stopCamera(), [stopCamera]);

  return (
    <LibIuhStack spacing={1.5} sx={stackWidthSx}>
      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        accept="image/*"
        style={inputDisplayStyle}
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            handleFileSelected(e.target.files[0]);
          }
        }}
      />

      <LibIuhPaper
        variant="outlined"
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        sx={{
          position: "relative",
          overflow: "hidden",
          borderRadius: 1,
          bgcolor: theme.palette.mode === "dark" ? LIB_IUH_LEGACY_COLORS["#0A0E17"] : LIB_IUH_LEGACY_COLORS["#0F172A"],
          borderColor: isDragging ? "primary.main" : "divider",
          borderWidth: isDragging ? 2 : 1,
          borderStyle: isDragging ? "dashed" : "solid",
          aspectRatio: { xs: "4 / 3", sm: "16 / 10" },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.2s ease-in-out",
          boxShadow: "inset 0 2px 8px rgba(0,0,0,0.4)",
        }}
      >
        {image ? (
          <LibIuhBox sx={boxLayoutSx}>
            <LibIuhBox
              component="img"
              src={image}
              alt="Ảnh đã chọn"
              sx={boxWidthHeightSx}
            />
            {/* Success Overlay Badge */}
            <LibIuhBox
              sx={boxLayoutSx3}
            >
              <CheckCircleOutlineOutlinedIcon sx={checkCircleOutlineOutlinedIconFontSizeSx} />
              <LibIuhBoldText variant="caption">
                {imageName || "Ảnh đã sẵn sàng"}
              </LibIuhBoldText>
            </LibIuhBox>
          </LibIuhBox>
        ) : showFallback ? (
          <LibIuhCameraFallback
            lastFrameUrl={hasCameraWorkedRef.current ? lastFrameRef.current : null}
            onRetry={startCamera}
            showManualInput={showManualFallback}
            manualLabel={manualLabel}
            manualPlaceholder={manualPlaceholder}
            onManualSubmit={onManualSubmit}
            showFileUpload={true}
            onFileUpload={handleFileSelected}
          />
        ) : isCameraOn ? (
          <LibIuhBox sx={boxPositionWidthSx}>
            <LibIuhBox
              component="video"
              ref={videoRef}
              autoPlay
              playsInline
              muted
              sx={boxWidthHeightSx2}
            />

            {!cameraReady ? (
              <LibIuhStack
                sx={stackPositionInsetSx}
                spacing={1.5}
              >
                <LibIuhCircularProgress size={32} sx={circularProgressColorSx} />
                <LibIuhSemiboldText variant="body2">Đang kết nối camera sinh trắc học...</LibIuhSemiboldText>
              </LibIuhStack>
            ) : overlayGuide === "face" ? (
              /* Biometric Face Viewfinder Overlay */
              <LibIuhBox
                sx={boxLayoutSx2}
              >
                {/* 4 Corner Markers */}
                <LibIuhBox sx={boxPositionTopSx} />
                <LibIuhBox sx={boxPositionTopSx2} />
                <LibIuhBox sx={boxPositionBottomSx} />
                <LibIuhBox sx={boxPositionBottomSx2} />

                {/* Face Oval Reticle */}
                <LibIuhBox
                  sx={boxWidthHeightSx3}
                />

                {/* Guide Prompt Pill */}
                <LibIuhBox
                  sx={boxPositionBottomSx3}
                >
                  <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightLetterSpacingSx}>
                    Căn chỉnh khuôn mặt vào giữa khung tròn
                  </LibIuhTypography>
                </LibIuhBox>
              </LibIuhBox>
            ) : null}
          </LibIuhBox>
        ) : (
          /* Empty / Standby State */
          <LibIuhStack
            spacing={1.75}
            sx={stackAlignItemsTextAlignSx}
          >
            <LibIuhBox
              sx={boxLayoutSx4}
            >
              <PhotoCameraOutlinedIcon sx={photoCameraOutlinedIconFontSizeSx} />
            </LibIuhBox>
            <LibIuhBox>
              <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightColorSx}>
                {title || "Chụp hoặc Tải ảnh khuôn mặt"}
              </LibIuhTypography>
              <LibIuhTypography variant="caption" sx={typographyCaptionColorMaxWidthSx}>
                Bật webcam để chụp trực tiếp hoặc kéo thả file ảnh chân dung vào khung này
              </LibIuhTypography>
            </LibIuhBox>
            {error ? (
              <LibIuhChip
                label={error}
                color="error"
                size="small"
                sx={chipMaxWidthHeightSx}
              />
            ) : null}
          </LibIuhStack>
        )}
      </LibIuhPaper>

      {/* Action Controls */}
      <LibIuhStack direction={{ xs: "column", sm: "row" }} spacing={1.25}>
        {image ? (
          <>
            <LibIuhButton
              variant="outlined"
              color="inherit"
              startIcon={<CameraswitchOutlinedIcon />}
              onClick={reset}
              fullWidth
            >
              Chụp lại
            </LibIuhButton>
            <LibIuhButton
              variant="outlined"
              startIcon={<UploadFileOutlinedIcon />}
              onClick={() => fileInputRef.current?.click()}
              sx={buttonOutlinedBorderRadiusFontWeightSx}
            >
              Đổi ảnh khác
            </LibIuhButton>
          </>
        ) : isCameraOn ? (
          <>
            <LibIuhButtonContainedBorderRadiusFontWeight
              variant="contained"
              color="primary"
              startIcon={<AddAPhotoOutlinedIcon />}
              onClick={capturePhoto}
              disabled={!cameraReady}
              fullWidth
            >
              Chụp ảnh ngay
            </LibIuhButtonContainedBorderRadiusFontWeight>
            <LibIuhButton
              color="error"
              variant="outlined"
              startIcon={<CloseIcon />}
              onClick={stopCamera}
              sx={buttonOutlinedBorderRadiusFontWeightSx2}
            >
              Tắt
            </LibIuhButton>
          </>
        ) : (
          <>
            <LibIuhButton
              variant="contained"
              startIcon={<PhotoCameraOutlinedIcon />}
              onClick={startCamera}
              fullWidth
              sx={buttonContainedBorderRadiusFontWeightSx2}
            >
              Bật camera trực tiếp
            </LibIuhButton>
            <LibIuhButtonContainedBorderRadiusFontWeight
              variant="outlined"
              startIcon={<UploadFileOutlinedIcon />}
              onClick={() => fileInputRef.current?.click()}
              fullWidth
            >
              Tải ảnh từ máy
            </LibIuhButtonContainedBorderRadiusFontWeight>
          </>
        )}
      </LibIuhStack>
    </LibIuhStack>
  );
}
