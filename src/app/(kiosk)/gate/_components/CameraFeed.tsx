"use client";



import { LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhBox, LibIuhButton, LibIuhChip, LibIuhCircularProgress, LibIuhPaper, LibIuhStack, LibIuhTypography, LibIuhCenteredStack, LibIuhSemiboldText, LibIuhBoldChip } from "@/shared/primitives";
import { useCallback, useEffect, useRef, useState } from "react";
import { keyframes } from "@mui/material";
import VideocamOutlinedIcon from "@mui/icons-material/VideocamOutlined";
import LaptopOutlinedIcon from "@mui/icons-material/LaptopOutlined";
import CenterFocusWeakIcon from "@mui/icons-material/CenterFocusWeak";
import api from "@/lib/api-client";

const boxPositionAspectRatioSx = { position: "relative", aspectRatio: "16 / 9", bgcolor: LIB_IUH_LEGACY_COLORS["#070B14"], overflow: "hidden" } as const;
const centerFocusWeakIconFontSizeColorSx = { fontSize: 13, color: LIB_IUH_LEGACY_COLORS["#10B981"] } as const;

const buttonTextTransformPySx = {
  textTransform: "none",
  py: 0.2,
  px: 1,
  fontSize: "0.72rem",
  fontWeight: 700,
  borderRadius: 1.5,
} as const;
const laptopOutlinedIconFontSizeSx = { fontSize: 16 } as const;
const chipFontWeightFontSizeSx = { fontWeight: 700, fontSize: "0.72rem" } as const;
const boxWidthHeightSx = { width: "100%", height: "100%", objectFit: "contain", display: "block" } as const;
const boxPositionInsetSx = { position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" } as const;
const boxLayoutSx = {
  position: "absolute",
  bottom: 10,
  left: "50%",
  transform: "translateX(-50%)",
  bgcolor: "rgba(10, 37, 64, 0.75)",
  backdropFilter: "blur(8px)",
  border: "1px solid rgba(255, 255, 255, 0.15)",
  px: 1.5,
  py: 0.35,
  borderRadius: 1.5,
  display: "flex",
  alignItems: "center",
  gap: 0.75,
  pointerEvents: "none",
} as const;
const typographyCaptionColorFontSizeSx = {
  color: "white",
  fontSize: "0.68rem",
  fontFamily: "'JetBrains Mono', monospace",
  letterSpacing: 0.5,
  fontWeight: 600,
} as const;
const stackPositionInsetSx = { position: "absolute", inset: 0, bgcolor: "rgba(7, 11, 20, 0.75)", color: "common.white", alignItems: "center", justifyContent: "center" } as const;
const circularProgressColorSx = { color: "primary.light" } as const;
const stackPositionInsetSx2 = { position: "absolute", inset: 0, bgcolor: "rgba(7, 11, 20, 0.85)", color: "common.white", alignItems: "center", justifyContent: "center" } as const;
const laptopOutlinedIconFontSizeColorSx = { fontSize: 52, color: "error.light", opacity: 0.7 } as const;
const typographyBody2ColorFontWeightSx = { color: "rgba(255,255,255,0.7)", fontWeight: 600 } as const;

interface CameraFeedProps {
  src: string;
  cameraId?: string;
  label: string;
  useWebcam?: boolean;
  onToggleWebcam?: () => void;
  overlay?: {
    bbox?: [number, number, number, number];
    landmarks?: [number, number][];
    status?: string;
  } | null;
  onStatusChange?: (ok: boolean) => void;
}

const OVERLAY_COLORS: Record<string, string> = {
  granted: LIB_IUH_LEGACY_COLORS["#10B981"],
  wrong_direction: LIB_IUH_LEGACY_COLORS["#F59E0B"],
  expired: LIB_IUH_LEGACY_COLORS["#F97316"],
  spoof: LIB_IUH_LEGACY_COLORS["#EF4444"],
};

const laserScan = keyframes`
  0% {
    top: 5%;
    opacity: 0.8;
  }
  50% {
    top: 90%;
    opacity: 1;
  }
  100% {
    top: 5%;
    opacity: 0.8;
  }
`;

const pulseDot = keyframes`
  0% { transform: scale(0.95); opacity: 0.8; }
  50% { transform: scale(1.2); opacity: 1; }
  100% { transform: scale(0.95); opacity: 0.8; }
`;

const ONLINE_INTERVAL = 1000;
const OFFLINE_INTERVAL = 5000;

let globalWebcamStream: MediaStream | null = null;
const globalWebcamListeners = new Set<(stream: MediaStream | null) => void>();
let globalWebcamPromise: Promise<MediaStream> | null = null;

async function getSharedWebcamStream(): Promise<MediaStream> {
  if (globalWebcamStream && globalWebcamStream.active) {
    return globalWebcamStream;
  }
  if (!globalWebcamPromise) {
    globalWebcamPromise = navigator.mediaDevices
      .getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: "user" },
        audio: false,
      })
      .then((stream) => {
        globalWebcamStream = stream;
        globalWebcamPromise = null;
        if (stream.getVideoTracks()[0]) {
          stream.getVideoTracks()[0].onended = () => {
            globalWebcamStream = null;
            globalWebcamListeners.forEach((fn) => fn(null));
          };
        }
        globalWebcamListeners.forEach((fn) => fn(stream));
        return stream;
      })
      .catch((err) => {
        globalWebcamPromise = null;
        throw err;
      });
  }
  return globalWebcamPromise;
}

function releaseSharedWebcamStream() {
  if (globalWebcamListeners.size === 0 && globalWebcamStream) {
    globalWebcamStream.getTracks().forEach((track) => track.stop());
    globalWebcamStream = null;
  }
}

export default function CameraFeed({
  src,
  cameraId,
  label,
  useWebcam = false,
  onToggleWebcam,
  overlay,
  onStatusChange,
}: CameraFeedProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ts, setTs] = useState(() => Date.now());
  const [ok, setOk] = useState<boolean | null>(null);
  const lastUploadTimeRef = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Ref giữ callback mới nhất → effect báo trạng thái camera không chạy lại
  // chỉ vì parent truyền arrow inline.
  const onStatusChangeRef = useRef(onStatusChange);
  onStatusChangeRef.current = onStatusChange;

  const isStream = src.includes("/video") || src.includes("/mjpeg");

  useEffect(() => {
    onStatusChangeRef.current?.(ok === true);
  }, [ok]);

  // Webcam stream lifecycle (shares 1 hardware stream across both Cổng vào and Cổng ra)
  useEffect(() => {
    if (!useWebcam) {
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
      return;
    }

    let active = true;
    const listener = (stream: MediaStream | null) => {
      if (!active) return;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setOk(!!stream);
    };

    globalWebcamListeners.add(listener);

    getSharedWebcamStream()
      .then((stream) => {
        if (!active) return;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setOk(true);
      })
      .catch((err) => {
        console.error("[CameraFeed] Webcam access error:", err);
        setOk(false);
      });

    return () => {
      active = false;
      globalWebcamListeners.delete(listener);
      releaseSharedWebcamStream();
    };
  }, [useWebcam]);

  // Direct periodic webcam frame transmission for face recognition (1.5s interval)
  useEffect(() => {
    if (!useWebcam || !ok || !cameraId) return;

    let isMounted = true;
    const interval = setInterval(() => {
      const video = videoRef.current;
      if (!video || video.readyState < 2 || !video.videoWidth) return;

      const now = Date.now();
      if (now - lastUploadTimeRef.current < 1500) return;
      lastUploadTimeRef.current = now;

      try {
        const offscreen = document.createElement("canvas");
        offscreen.width = video.videoWidth || 640;
        offscreen.height = video.videoHeight || 480;
        const ctx = offscreen.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(video, 0, 0);

        offscreen.toBlob((blob) => {
          if (!blob || !isMounted) return;
          const formData = new FormData();
          formData.append("file", blob, "webcam_frame.jpg");
          api.uploadCameraFrame(cameraId, formData).catch(() => {
            // Ignore transient network errors
          });
        }, "image/jpeg", 0.9);
      } catch {
        // Ignore canvas extraction errors
      }
    }, 1500);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [useWebcam, ok, cameraId]);

  const snapshotUrl = cameraId
    ? `/api/camera/snapshot/${cameraId}`
    : src;

  const scheduleNext = useCallback((success: boolean) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (isStream || useWebcam) return;
    timerRef.current = setTimeout(() => setTs(Date.now()), success ? ONLINE_INTERVAL : OFFLINE_INTERVAL);
  }, [isStream, useWebcam]);

  useEffect(() => {
    if (!cameraId || useWebcam) return;
    scheduleNext(true);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [cameraId, ts, scheduleNext, useWebcam]);

  // Overlay drawing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (!overlay?.bbox && !overlay?.landmarks) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    const mediaEl = useWebcam ? videoRef.current : imgRef.current;
    if (!mediaEl) return;

    const rect = mediaEl.getBoundingClientRect();
    const naturalW = useWebcam
      ? (mediaEl as HTMLVideoElement).videoWidth || 1
      : (mediaEl as HTMLImageElement).naturalWidth || 1;
    const naturalH = useWebcam
      ? (mediaEl as HTMLVideoElement).videoHeight || 1
      : (mediaEl as HTMLImageElement).naturalHeight || 1;

    const scaleX = rect.width / naturalW;
    const scaleY = rect.height / naturalH;

    canvas.width = rect.width;
    canvas.height = rect.height;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (overlay.bbox) {
      const [x1, y1, x2, y2] = overlay.bbox;
      ctx.strokeStyle = OVERLAY_COLORS[overlay.status || "granted"] || LIB_IUH_LEGACY_COLORS["#10B981"];
      ctx.lineWidth = 3;
      ctx.strokeRect(x1 * scaleX, y1 * scaleY, (x2 - x1) * scaleX, (y2 - y1) * scaleY);
    }

    if (overlay.landmarks) {
      overlay.landmarks.forEach(([x, y]) => {
        ctx.beginPath();
        ctx.arc(x * scaleX, y * scaleY, 4, 0, 2 * Math.PI);
        ctx.fillStyle = LIB_IUH_LEGACY_COLORS["#EF4444"];
        ctx.fill();
      });
    }
  }, [overlay, useWebcam]);

  const isGranted = overlay?.status === "granted";
  const isDenied = overlay?.status === "spoof" || overlay?.status === "wrong_direction" || overlay?.status === "expired" || overlay?.status === "denied";
  const isSpoofing = overlay?.status === "spoof";

  return (
    <LibIuhPaper
      variant="outlined"
      sx={{
        overflow: "hidden",
        height: "100%",
        borderRadius: 1,
        transition: "all 0.3s ease",
        borderColor: isGranted ? LIB_IUH_LEGACY_COLORS["#10B981"] : isDenied ? LIB_IUH_LEGACY_COLORS["#EF4444"] : "divider",
        borderWidth: isGranted || isDenied ? 2 : 1,
        boxShadow: isGranted
          ? "0 0 28px rgba(16, 185, 129, 0.4)"
          : isDenied
          ? "0 0 28px rgba(239, 68, 68, 0.4)"
          : "0 4px 20px rgba(0, 0, 0, 0.08)",
      }}
    >
      {/* Header bar */}
      <LibIuhStack
        direction="row"
        spacing={1.25}
        sx={{
          alignItems: "center",
          justifyContent: "space-between",
          px: 2,
          py: 1.25,
          borderBottom: 1,
          borderColor: isGranted ? LIB_IUH_LEGACY_COLORS["#10B981"] : isDenied ? LIB_IUH_LEGACY_COLORS["#EF4444"] : "divider",
          bgcolor: isGranted
            ? "rgba(16, 185, 129, 0.1)"
            : isDenied
            ? "rgba(239, 68, 68, 0.1)"
            : "background.paper",
          transition: "all 0.3s ease",
        }}
      >
        <LibIuhCenteredStack direction="row" spacing={1}>
          {useWebcam ? (
            <LaptopOutlinedIcon
              sx={{
                color: isGranted ? LIB_IUH_LEGACY_COLORS["#10B981"] : isDenied ? LIB_IUH_LEGACY_COLORS["#EF4444"] : "primary.main",
                fontSize: 22,
              }}
            />
          ) : (
            <VideocamOutlinedIcon
              sx={{
                color: isGranted ? LIB_IUH_LEGACY_COLORS["#10B981"] : isDenied ? LIB_IUH_LEGACY_COLORS["#EF4444"] : "primary.main",
                fontSize: 22,
              }}
            />
          )}
          <LibIuhTypography sx={{ fontWeight: 700, color: isGranted ? LIB_IUH_LEGACY_COLORS["#10B981"] : isDenied ? LIB_IUH_LEGACY_COLORS["#EF4444"] : "text.primary" }}>
            {label}
          </LibIuhTypography>
        </LibIuhCenteredStack>

        <LibIuhCenteredStack direction="row" spacing={1}>
          {onToggleWebcam && (
            <LibIuhButton
              size="small"
              variant={useWebcam ? "contained" : "outlined"}
              color={useWebcam ? "info" : "inherit"}
              onClick={onToggleWebcam}
              startIcon={useWebcam ? <LaptopOutlinedIcon sx={laptopOutlinedIconFontSizeSx} /> : <VideocamOutlinedIcon sx={laptopOutlinedIconFontSizeSx} />}
              sx={buttonTextTransformPySx}
            >
              {useWebcam ? "Webcam máy tính" : "IP Camera"}
            </LibIuhButton>
          )}

          {isGranted && (
            <LibIuhChip
              size="small"
              color="success"
              label="HỢP LỆ — MỜI QUA"
              sx={chipFontWeightFontSizeSx}
            />
          )}
          {isDenied && (
            <LibIuhChip
              size="small"
              color="error"
              label="TỪ CHỐI"
              sx={chipFontWeightFontSizeSx}
            />
          )}
          <LibIuhBoldChip
            size="small"
            color={ok === null ? "warning" : ok ? "success" : "error"}
            label={ok === null ? "Đang nối" : ok ? (useWebcam ? "Live Webcam" : "Live Stream") : "Mất tín hiệu"}
            variant="outlined"
            icon={
              ok ? (
                <LibIuhBox
                  sx={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    bgcolor: "success.main",
                    animation: `${pulseDot} 1.5s infinite`,
                    ml: 0.5,
                  }}
                />
              ) : undefined
            }
          />
        </LibIuhCenteredStack>
      </LibIuhStack>

      {/* Video Viewport with Cyber Biometric HUD */}
      <LibIuhBox sx={boxPositionAspectRatioSx}>
        {useWebcam ? (
          <LibIuhBox
            component="video"
            ref={videoRef}
            autoPlay
            playsInline
            muted
            sx={boxWidthHeightSx}
          />
        ) : (
          <LibIuhBox
            component="img"
            ref={imgRef}
            src={isStream ? snapshotUrl : `${snapshotUrl}?_t=${ts}`}
            onLoad={() => { setOk(true); scheduleNext(true); }}
            onError={() => { setOk(false); scheduleNext(false); }}
            alt={label}
            sx={boxWidthHeightSx}
          />
        )}
        <LibIuhBox component="canvas" ref={canvasRef} sx={boxPositionInsetSx} />



        {/* Cyber HUD Corner Brackets when active */}
        {ok && (
          <>
            {/* Top-Left Bracket */}
            <LibIuhBox
              sx={{
                position: "absolute",
                top: 14,
                left: 14,
                width: 24,
                height: 24,
                borderTop: `3px solid ${isSpoofing ? LIB_IUH_LEGACY_COLORS["#EF4444"] : LIB_IUH_LEGACY_COLORS["#10B981"]}`,
                borderLeft: `3px solid ${isSpoofing ? LIB_IUH_LEGACY_COLORS["#EF4444"] : LIB_IUH_LEGACY_COLORS["#10B981"]}`,
                pointerEvents: "none",
                filter: `drop-shadow(0 0 6px ${isSpoofing ? LIB_IUH_LEGACY_COLORS["#EF4444"] : LIB_IUH_LEGACY_COLORS["#10B981"]})`,
              }}
            />
            {/* Top-Right Bracket */}
            <LibIuhBox
              sx={{
                position: "absolute",
                top: 14,
                right: 14,
                width: 24,
                height: 24,
                borderTop: `3px solid ${isSpoofing ? LIB_IUH_LEGACY_COLORS["#EF4444"] : LIB_IUH_LEGACY_COLORS["#10B981"]}`,
                borderRight: `3px solid ${isSpoofing ? LIB_IUH_LEGACY_COLORS["#EF4444"] : LIB_IUH_LEGACY_COLORS["#10B981"]}`,
                pointerEvents: "none",
                filter: `drop-shadow(0 0 6px ${isSpoofing ? LIB_IUH_LEGACY_COLORS["#EF4444"] : LIB_IUH_LEGACY_COLORS["#10B981"]})`,
              }}
            />
            {/* Bottom-Left Bracket */}
            <LibIuhBox
              sx={{
                position: "absolute",
                bottom: 14,
                left: 14,
                width: 24,
                height: 24,
                borderBottom: `3px solid ${isSpoofing ? LIB_IUH_LEGACY_COLORS["#EF4444"] : LIB_IUH_LEGACY_COLORS["#10B981"]}`,
                borderLeft: `3px solid ${isSpoofing ? LIB_IUH_LEGACY_COLORS["#EF4444"] : LIB_IUH_LEGACY_COLORS["#10B981"]}`,
                pointerEvents: "none",
                filter: `drop-shadow(0 0 6px ${isSpoofing ? LIB_IUH_LEGACY_COLORS["#EF4444"] : LIB_IUH_LEGACY_COLORS["#10B981"]})`,
              }}
            />
            {/* Bottom-Right Bracket */}
            <LibIuhBox
              sx={{
                position: "absolute",
                bottom: 14,
                right: 14,
                width: 24,
                height: 24,
                borderBottom: `3px solid ${isSpoofing ? LIB_IUH_LEGACY_COLORS["#EF4444"] : LIB_IUH_LEGACY_COLORS["#10B981"]}`,
                borderRight: `3px solid ${isSpoofing ? LIB_IUH_LEGACY_COLORS["#EF4444"] : LIB_IUH_LEGACY_COLORS["#10B981"]}`,
                pointerEvents: "none",
                filter: `drop-shadow(0 0 6px ${isSpoofing ? LIB_IUH_LEGACY_COLORS["#EF4444"] : LIB_IUH_LEGACY_COLORS["#10B981"]})`,
              }}
            />

            {/* Laser scanning sweep line */}
            <LibIuhBox
              sx={{
                position: "absolute",
                left: "8%",
                right: "8%",
                height: "2px",
                background: `linear-gradient(90deg, transparent, ${LIB_IUH_LEGACY_COLORS["#10B981"]}, transparent)`,
                boxShadow: "0 0 12px 2px rgba(16, 185, 129, 0.7)",
                animation: `${laserScan} 3s ease-in-out infinite`,
                pointerEvents: "none",
              }}
            />

            {/* Sub-HUD Badge */}
            <LibIuhBox
              sx={boxLayoutSx}
            >
              <CenterFocusWeakIcon sx={centerFocusWeakIconFontSizeColorSx} />
              <LibIuhTypography
                variant="caption"
                sx={typographyCaptionColorFontSizeSx}
              >
                AI BIOMETRIC GATEWAY
              </LibIuhTypography>
            </LibIuhBox>
          </>
        )}

        {/* Loading overlay */}
        {ok === null && (
          <LibIuhStack sx={stackPositionInsetSx} spacing={1.5}>
            <LibIuhCircularProgress size={32} sx={circularProgressColorSx} />
            <LibIuhSemiboldText variant="body2">
              {useWebcam ? "Đang bật camera máy tính..." : "Đang kết nối luồng camera..."}
            </LibIuhSemiboldText>
          </LibIuhStack>
        )}

        {/* Offline overlay */}
        {ok === false && (
          <LibIuhStack sx={stackPositionInsetSx2} spacing={1.5}>
            {useWebcam ? (
              <>
                <LaptopOutlinedIcon sx={laptopOutlinedIconFontSizeColorSx} />
                <LibIuhTypography variant="body2" sx={typographyBody2ColorFontWeightSx}>
                  Không thể truy cập camera máy tính — Vui lòng cấp quyền trình duyệt
                </LibIuhTypography>
              </>
            ) : (
              <>
                <VideocamOutlinedIcon sx={laptopOutlinedIconFontSizeColorSx} />
                <LibIuhTypography variant="body2" sx={typographyBody2ColorFontWeightSx}>
                  Camera ngoại tuyến — Kiểm tra kết nối
                </LibIuhTypography>
              </>
            )}
          </LibIuhStack>
        )}
      </LibIuhBox>
    </LibIuhPaper>
  );
}
