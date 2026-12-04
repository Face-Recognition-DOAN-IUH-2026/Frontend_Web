"use client";



import { LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhBox, LibIuhButton, LibIuhCheckbox, LibIuhChip, LibIuhCircularProgress, LibIuhGrid, LibIuhIconButton, LibIuhLinearProgress, LibIuhPaper, LibIuhStack, LibIuhTooltip, LibIuhTypography, LibIuhCenteredStack, LibIuhFlexibleBox, LibIuhBoldText, LibIuhSemiboldText } from "@/shared/primitives";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import AddAPhotoOutlinedIcon from "@mui/icons-material/AddAPhotoOutlined";
import PhotoCameraOutlinedIcon from "@mui/icons-material/PhotoCameraOutlined";
import RestartAltOutlinedIcon from "@mui/icons-material/RestartAltOutlined";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import Webcam from "react-webcam";
import { FilesetResolver, FaceLandmarker } from "@mediapipe/tasks-vision";
import {
  varianceOfLaplacian,
  meanBrightness,
  assessCaptureQuality,
} from "@/lib/image-quality";
import { styled } from "@mui/material/styles";

const circularProgressDeterminatePositionTopSx = {
  position: "absolute", top: -4, left: -4, right: -4, bottom: -4,
  color: LIB_IUH_LEGACY_COLORS["#4CAF50"], zIndex: 1,
  '& .MuiCircularProgress-svg': { width: 'calc(100% + 8px)', height: 'calc(100% + 8px)' }
} as const;

const paperOutlinedPTextAlignSx = { p: 3, textAlign: "center" } as const;
const boxWidthHeightSx = { width: 64, height: 64, borderRadius: "50%", display: "grid", placeItems: "center", bgcolor: "primary.main", color: "primary.contrastText" } as const;
const typographyH6FontWeightSx = { fontWeight: 850 } as const;
const paperOutlinedPWidthSx = { p: 2, width: "100%", bgcolor: "action.hover", textAlign: "left" } as const;
const LibIuhPaperOutlinedPWidth = styled(LibIuhPaper)(({ theme }) => theme.unstable_sx(paperOutlinedPWidthSx)) as typeof LibIuhPaper;
const typographySubtitle2FontWeightMbSx = { fontWeight: 850, mb: 1 } as const;
const stackAlignItemsPySx = { alignItems: "center", py: 0.5 } as const;
const boxWidthHeightSx2 = {
  width: 26, height: 26, borderRadius: "50%", flexShrink: 0,
  display: "grid", placeItems: "center",
  bgcolor: "primary.main", color: "primary.contrastText",
  fontSize: 13, fontWeight: 700,
} as const;
const stackMbSx = { mb: 1.5 } as const;
const stackJustifyContentAlignItemsSx = { justifyContent: "space-between", alignItems: "baseline" } as const;
const linearProgressDeterminateHeightBorderRadiusSx = { height: 6, borderRadius: 3 } as const;
const paperOutlinedPositionAspectRatioSx = { position: "relative", aspectRatio: "4 / 3", overflow: "hidden", bgcolor: "black", maxWidth: 640, mx: "auto" } as const;
const LibIuhPaperOutlinedPositionAspectRatio = styled(LibIuhPaper)(({ theme }) => theme.unstable_sx(paperOutlinedPositionAspectRatioSx)) as typeof LibIuhPaper;
const webcamWidthHeightStyle = { width: "100%", height: "100%", objectFit: "cover" } as const;
const boxLayoutSx = { position: "absolute", inset: 0, pointerEvents: "none", display: "flex", alignItems: "center", justifyContent: "center" } as const;
const stackPositionInsetSx = { position: "absolute", inset: 0, alignItems: "center", justifyContent: "center", bgcolor: "rgba(0,0,0,.8)", color: "common.white" } as const;
const stackPositionTopSx = { position: "absolute", top: 16, left: 0, right: 0, alignItems: "center" } as const;
const typographySubtitle1FontWeightSx = { fontWeight: "bold" } as const;
const stackPositionBottomSx = { position: "absolute", bottom: 20, left: 0, right: 0, justifyContent: "center" } as const;
const paperOutlinedPositionAspectRatioSx2 = { position: "relative", aspectRatio: "1 / 1", overflow: "hidden", borderColor: "success.main" } as const;
const LibIuhPaperOutlinedPositionAspectRatio2 = styled(LibIuhPaper)(({ theme }) => theme.unstable_sx(paperOutlinedPositionAspectRatioSx2)) as typeof LibIuhPaper;
const boxWidthHeightSx3 = { width: "100%", height: "100%", objectFit: "cover" } as const;
const chipPositionLeftSx = { position: "absolute", left: 6, bottom: 6, bgcolor: "rgba(0,0,0,.72)", color: "common.white" } as const;
const iconButtonPositionTopSx = {
  position: "absolute", top: 6, right: 6,
  bgcolor: "rgba(0,0,0,.6)", color: "common.white",
  "&:hover": { bgcolor: "primary.main" },
} as const;
const buttonOutlinedFlexSx = { flex: 1 } as const;
const typographyCaptionTextAlignSx = { textAlign: "center" } as const;
const paperOutlinedLayoutSx = { p: 1.5, bgcolor: "action.hover", display: "flex", alignItems: "center", gap: 1 } as const;
const LibIuhPaperOutlinedLayout = styled(LibIuhPaper)(({ theme }) => theme.unstable_sx(paperOutlinedLayoutSx)) as typeof LibIuhPaper;
const typographyBody2ColorSx = { color: "text.secondary" } as const;

export type CaptureAngle = "frontal" | "right" | "left" | "down";
export type MultiAngleCaptureStatus = "pending" | "capturing" | "done";

export interface AngleConfig {
  angle: CaptureAngle;
  instruction: string;
  tip: string;
  requirements: { yaw: [number, number]; pitch: [number, number] };
}

export interface CapturedAngle {
  angle: CaptureAngle;
  status: MultiAngleCaptureStatus;
  file: File | null;
  dataUrl: string | null;
}

export interface MultiAngleCaptureProps {
  consent: boolean;
  setConsent?: (v: boolean) => void;
  onFilesReady: (files: Record<CaptureAngle, File>) => Promise<void> | void;
  className?: string;
}

const DEFAULT_ANGLES: AngleConfig[] = [
  { angle: "frontal", instruction: "Nhìn thẳng", tip: "Mắt nhìn thẳng vào camera", requirements: { yaw: [-15, 15], pitch: [-15, 15] } },
  { angle: "right", instruction: "Quay mặt sang PHẢI", tip: "Xoay mặt sang phải khoảng 30 độ", requirements: { yaw: [15, 45], pitch: [-20, 20] } },
  { angle: "left", instruction: "Quay mặt sang TRÁI", tip: "Xoay mặt sang trái khoảng 30 độ", requirements: { yaw: [-45, -15], pitch: [-20, 20] } },
  { angle: "down", instruction: "Cúi XUỐNG", tip: "Cúi nhẹ cằm xuống", requirements: { yaw: [-18, 18], pitch: [12, 45] } },
];

// Âm thanh phản hồi ngắn (Beep tone) qua Web Audio API khi đạt góc chuẩn
function playBeepTone(freq = 880, durationMs = 120) {
  if (typeof window === "undefined") return;
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationMs / 1000);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + durationMs / 1000);
  } catch {}
}

const ANGLE_LABELS: Record<CaptureAngle, string> = {
  frontal: "Nhìn thẳng",
  right: "Quay phải",
  left: "Quay trái",
  down: "Cúi xuống",
};

// Hàm tiện ích chuyển DataURI sang File
function dataURItoFile(dataURI: string, filename: string): File {
  const byteString = atob(dataURI.split(",")[1]);
  const mimeString = dataURI.split(",")[0].split(":")[1].split(";")[0];
  const ab = new ArrayBuffer(byteString.length);
  const ia = new Uint8Array(ab);
  for (let i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i);
  }
  return new File([ab], filename, { type: mimeString });
}

export default function LibIuhMultiAngleCapture({
  consent,
  setConsent,
  onFilesReady,
  className,
}: MultiAngleCaptureProps) {
  const [captures, setCaptures] = useState<CapturedAngle[]>(
    DEFAULT_ANGLES.map((item) => ({ angle: item.angle, status: "pending", file: null, dataUrl: null }))
  );
  
  const [isSequenceRunning, setIsSequenceRunning] = useState(false);
  const [currentAngleIdx, setCurrentAngleIdx] = useState(-1);
  
  // Model state
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const faceLandmarkerRef = useRef<FaceLandmarker | null>(null);
  const [feedback, setFeedback] = useState<string>("Đang khởi tạo AI...");
  const [isHold, setIsHold] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0); // 0 to 100
  
  const webcamRef = useRef<Webcam>(null);
  const requestRef = useRef<number | null>(null);
  const retryTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const detectFaceRef = useRef<() => void>(() => {});
  const poseHoldStartRef = useRef<number>(0);
  const modelLoadingRef = useRef(false);
  // Ref giữ callback mới nhất → submit ổn định identity khi parent truyền arrow inline.
  const onFilesReadyRef = useRef(onFilesReady);
  onFilesReadyRef.current = onFilesReady;
  // Mỗi phiên chụp dùng stream mới để tránh camera đen khi chụp lại
  const [sessionKey, setSessionKey] = useState(0);
  
  const HOLD_DURATION = 1500; // Giữ 1.5 giây

  // --- Đánh giá chất lượng ảnh vừa chụp (blur + sáng) ---
  const assessScreenshot = useCallback((dataUrl: string): Promise<{ ok: boolean; reason: string | null }> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          canvas.width = img.naturalWidth || img.width;
          canvas.height = img.naturalHeight || img.height;
          const ctx = canvas.getContext("2d", { willReadFrequently: true });
          if (!ctx) {
            resolve({ ok: true, reason: null });
            return;
          }
          ctx.drawImage(img, 0, 0);
          const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
          const gray = new Array<number>(canvas.width * canvas.height);
          for (let i = 0, j = 0; i < data.length; i += 4, j++) {
            gray[j] = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
          }
          resolve(
            assessCaptureQuality({
              blurVariance: varianceOfLaplacian(gray, canvas.width, canvas.height),
              brightness: meanBrightness(gray, canvas.width, canvas.height),
            })
          );
        } catch {
          // Không đọc được pixel (CORS...) thì cho qua, để backend chấm
          resolve({ ok: true, reason: null });
        }
      };
      img.onerror = () => resolve({ ok: true, reason: null });
      img.src = dataUrl;
    });
  }, []);

  // --- Khởi tạo Model (giữ sống suốt vòng đời component, chỉ đóng khi unmount) ---
  const loadModel = async () => {
    if (faceLandmarkerRef.current || modelLoadingRef.current) return;
    modelLoadingRef.current = true;
    try {
      setFeedback("Đang tải model nhận diện khuôn mặt (lần đầu có thể mất vài giây)...");
      const filesetResolver = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.9/wasm"
      );
      faceLandmarkerRef.current = await FaceLandmarker.createFromOptions(filesetResolver, {
        baseOptions: {
          modelAssetPath: "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
          delegate: "GPU",
        },
        outputFaceBlendshapes: false,
        outputFacialTransformationMatrixes: true,
        runningMode: "VIDEO",
        numFaces: 1,
      });
      setIsModelLoaded(true);
      setFeedback("Camera sẵn sàng. Vui lòng làm theo hướng dẫn.");
    } catch (error) {
      console.error("Failed to load FaceLandmarker:", error);
      setFeedback("Lỗi tải model nhận diện khuôn mặt. Hãy tải lại trang.");
    } finally {
      modelLoadingRef.current = false;
    }
  };

  useEffect(() => {
    if (isSequenceRunning && !isModelLoaded) {
      loadModel();
    }
  }, [isSequenceRunning, isModelLoaded]);

  // Chỉ dọn dẹp khi component unmount (đóng Dialog). Không đóng model
  // mỗi khi sequence dừng, nếu không chụp lại sẽ gặp model đã đóng.
  useEffect(() => {
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      if (retryTimeoutRef.current) clearTimeout(retryTimeoutRef.current);
      if (faceLandmarkerRef.current) {
        faceLandmarkerRef.current.close();
        faceLandmarkerRef.current = null;
      }
    };
  }, []);

  // --- Bắt đầu chuỗi ---
  const startSequence = useCallback(() => {
    if (retryTimeoutRef.current) clearTimeout(retryTimeoutRef.current);
    setCaptures(DEFAULT_ANGLES.map((item) => ({ angle: item.angle, status: "pending", file: null, dataUrl: null })));
    setCurrentAngleIdx(0);
    setSessionKey((k) => k + 1);
    setIsSequenceRunning(true);
  }, []);

  const retakeAngle = useCallback((idx: number) => {
    if (retryTimeoutRef.current) clearTimeout(retryTimeoutRef.current);
    setCaptures((prev) =>
      prev.map((item, index) => (index === idx ? { ...item, status: "pending", file: null, dataUrl: null } : item))
    );
    setCurrentAngleIdx(idx);
    setSessionKey((k) => k + 1);
    setIsSequenceRunning(true);
  }, []);

  const retakeAll = useCallback(() => {
    if (retryTimeoutRef.current) clearTimeout(retryTimeoutRef.current);
    setCaptures(DEFAULT_ANGLES.map((item) => ({ angle: item.angle, status: "pending", file: null, dataUrl: null })));
    setCurrentAngleIdx(0);
    setSessionKey((k) => k + 1);
    setIsSequenceRunning(true);
  }, []);

  // Hẹn vòng detect tiếp theo sau khi chụp rớt quality (giữ nguyên góc hiện tại)
  const restartLoopSoon = useCallback(() => {
    if (requestRef.current) cancelAnimationFrame(requestRef.current);
    if (retryTimeoutRef.current) clearTimeout(retryTimeoutRef.current);
    retryTimeoutRef.current = setTimeout(() => {
      requestRef.current = requestAnimationFrame(detectFaceRef.current);
    }, 700);
  }, []);

  // --- Logic Auto Capture (có cổng kiểm tra chất lượng từng góc) ---
  const captureCurrentPose = useCallback(async () => {
    const dataUrl = webcamRef.current?.getScreenshot();
    if (!dataUrl) {
      restartLoopSoon();
      return;
    }
    // Cổng quality: ảnh mờ/thiếu sáng thì ở yên góc này, không cho qua bước
    const verdict = await assessScreenshot(dataUrl);
    if (!verdict.ok) {
      setFeedback(`${verdict.reason} — giữ nguyên tư thế, đang chụp lại...`);
      setIsHold(false);
      setHoldProgress(0);
      poseHoldStartRef.current = 0;
      restartLoopSoon();
      return;
    }
    if (webcamRef.current) {
        const file = dataURItoFile(dataUrl, `face_${DEFAULT_ANGLES[currentAngleIdx].angle}.jpg`);
        setCaptures((prev) =>
          prev.map((item, index) => (index === currentAngleIdx ? { ...item, status: "done", file, dataUrl } : item))
        );
        
        // Find next pending angle
        setCaptures((currentCaptures) => {
          let nextIdx = -1;
          for (let i = 0; i < currentCaptures.length; i++) {
            if (currentCaptures[i].status !== "done" && i !== currentAngleIdx) {
              nextIdx = i;
              break;
            }
          }
          
          if (nextIdx === -1) {
            // Done all
            setIsSequenceRunning(false);
            setCurrentAngleIdx(-1);
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
          } else {
            setCurrentAngleIdx(nextIdx);
          }
          return currentCaptures;
        });
    }
  }, [currentAngleIdx, assessScreenshot, restartLoopSoon]);

  const detectFace = useCallback(() => {
    if (!faceLandmarkerRef.current || !webcamRef.current?.video || currentAngleIdx < 0) return;
    
    const video = webcamRef.current.video;
    if (video.readyState !== 4) {
      requestRef.current = requestAnimationFrame(detectFace);
      return;
    }

    try {
      const startTimeMs = performance.now();
      const results = faceLandmarkerRef.current.detectForVideo(video, startTimeMs);

      if (results.faceLandmarks.length === 0) {
        setFeedback("Không tìm thấy khuôn mặt trong khung hình");
        setIsHold(false);
        setHoldProgress(0);
        poseHoldStartRef.current = 0;
      } else if (results.faceLandmarks.length > 1) {
        setFeedback("Chỉ cho phép 1 khuôn mặt trong khung hình");
        setIsHold(false);
        setHoldProgress(0);
        poseHoldStartRef.current = 0;
      } else {
        // Compute yaw, pitch from matrix
        const matrix = results.facialTransformationMatrixes?.[0];
        if (matrix) {
          // matrix is 4x4, row-major (16 elements)
          // Rotation extraction
          const pitch = -Math.asin(matrix.data[9]) * (180 / Math.PI); 
          const yaw = Math.atan2(matrix.data[8], matrix.data[10]) * (180 / Math.PI);

          const req = DEFAULT_ANGLES[currentAngleIdx].requirements;
          const isYawOk = yaw >= req.yaw[0] && yaw <= req.yaw[1];
          const isPitchOk = pitch >= req.pitch[0] && pitch <= req.pitch[1];

          if (isYawOk && isPitchOk) {
            setFeedback("Tuyệt vời! Giữ nguyên tư thế...");
            setIsHold(true);
            
            if (poseHoldStartRef.current === 0) {
              poseHoldStartRef.current = performance.now();
              playBeepTone(660, 100);
            } else {
              const elapsed = performance.now() - poseHoldStartRef.current;
              const progress = Math.min((elapsed / HOLD_DURATION) * 100, 100);
              setHoldProgress(progress);
              
              if (elapsed >= HOLD_DURATION) {
                playBeepTone(1050, 150);
                captureCurrentPose();
                poseHoldStartRef.current = 0;
                setIsHold(false);
                setHoldProgress(0);
                return; // Ngừng phát hiện để chờ pose tiếp theo
              }
            }
          } else {
            setFeedback(DEFAULT_ANGLES[currentAngleIdx].instruction);
            setIsHold(false);
            setHoldProgress(0);
            poseHoldStartRef.current = 0;
          }
        }
      }
    } catch (e) {
      console.error(e);
    }
    
    if (isSequenceRunning) {
      requestRef.current = requestAnimationFrame(detectFace);
    }
  }, [currentAngleIdx, captureCurrentPose, isSequenceRunning]);

  useEffect(() => {
    detectFaceRef.current = detectFace;
    if (isModelLoaded && isSequenceRunning) {
      poseHoldStartRef.current = 0;
      setHoldProgress(0);
      setIsHold(false);
      requestRef.current = requestAnimationFrame(detectFace);
    }
  }, [isModelLoaded, isSequenceRunning, currentAngleIdx, detectFace]);

  const allCaptured = captures.every((item) => item.status === "done" && Boolean(item.file));
  const doneCount = captures.filter((item) => item.status === "done").length;
  
  const capturedFiles = useMemo(() => {
    const result = {} as Record<CaptureAngle, File>;
    for (const item of captures) {
      if (item.status === "done" && item.file) {
        result[item.angle] = item.file;
      }
    }
    return result;
  }, [captures]);

  const submit = useCallback(async () => {
    if (!consent || !allCaptured) return;
    await onFilesReadyRef.current(capturedFiles);
  }, [allCaptured, capturedFiles, consent]);

  const currentConfig = currentAngleIdx >= 0 ? DEFAULT_ANGLES[currentAngleIdx] : null;

  return (
    <LibIuhBox className={className}>
      {!allCaptured && !isSequenceRunning && currentAngleIdx < 0 && (
        <LibIuhPaper variant="outlined" sx={paperOutlinedPTextAlignSx}>
          <LibIuhCenteredStack spacing={2}>
            <LibIuhBox sx={boxWidthHeightSx}>
              <PhotoCameraOutlinedIcon fontSize="large" />
            </LibIuhBox>
            <LibIuhBox>
              <LibIuhTypography variant="h6" sx={typographyH6FontWeightSx}>
                Đăng ký khuôn mặt tự động (eKYC)
              </LibIuhTypography>
              <LibIuhTypography color="text.secondary">
                Hệ thống sẽ tự động phát hiện và chụp khi bạn quay đúng góc yêu cầu.
              </LibIuhTypography>
            </LibIuhBox>

            <LibIuhPaperOutlinedPWidth variant="outlined">
              <LibIuhTypography variant="subtitle2" color="primary" sx={typographySubtitle2FontWeightMbSx}>
                4 góc cần chụp
              </LibIuhTypography>
              <LibIuhStack spacing={0.25}>
                {DEFAULT_ANGLES.map((item, idx) => (
                  <LibIuhStack key={item.angle} direction="row" spacing={1.5} sx={stackAlignItemsPySx}>
                    <LibIuhBox
                      sx={boxWidthHeightSx2}
                    >
                      {idx + 1}
                    </LibIuhBox>
                    <LibIuhFlexibleBox>
                      <LibIuhBoldText variant="body2">
                        {item.instruction}
                      </LibIuhBoldText>
                      <LibIuhTypography variant="caption" color="text.secondary">
                        {item.tip}
                      </LibIuhTypography>
                    </LibIuhFlexibleBox>
                  </LibIuhStack>
                ))}
              </LibIuhStack>
            </LibIuhPaperOutlinedPWidth>

            <LibIuhPaperOutlinedPWidth variant="outlined">
              <LibIuhTypography variant="subtitle2" color="primary" sx={typographySubtitle2FontWeightMbSx}>
                Lưu ý khi chụp
              </LibIuhTypography>
              <LibIuhStack spacing={0.5}>
                <LibIuhTypography variant="body2" color="text.secondary">- Bỏ kính râm, khẩu trang.</LibIuhTypography>
                <LibIuhTypography variant="body2" color="text.secondary">- Ánh sáng rõ, không bị lóa từ phía sau.</LibIuhTypography>
                <LibIuhTypography variant="body2" color="text.secondary">- Làm theo hướng dẫn trên màn hình.</LibIuhTypography>
              </LibIuhStack>
            </LibIuhPaperOutlinedPWidth>

            <LibIuhButton variant="contained" size="large" startIcon={<PhotoCameraOutlinedIcon />} onClick={startSequence}>
              Bắt đầu quá trình chụp
            </LibIuhButton>
          </LibIuhCenteredStack>
        </LibIuhPaper>
      )}

      {(isSequenceRunning || currentAngleIdx >= 0) && (
        <>
          <LibIuhStack spacing={1} sx={stackMbSx}>
            <LibIuhStack direction="row" sx={stackJustifyContentAlignItemsSx}>
              <LibIuhTypography variant="subtitle1" sx={typographyH6FontWeightSx}>
                Góc {Math.min(currentAngleIdx + 1, DEFAULT_ANGLES.length)}/{DEFAULT_ANGLES.length}
                {currentConfig ? ` · ${currentConfig.instruction}` : ""}
              </LibIuhTypography>
              <LibIuhSemiboldText variant="caption" color="text.secondary">
                {doneCount}/4 hoàn thành
              </LibIuhSemiboldText>
            </LibIuhStack>
            <LibIuhLinearProgress
              variant="determinate"
              value={(doneCount / DEFAULT_ANGLES.length) * 100}
              sx={linearProgressDeterminateHeightBorderRadiusSx}
            />
          </LibIuhStack>
          <LibIuhPaperOutlinedPositionAspectRatio variant="outlined">
          <Webcam
            key={sessionKey}
            ref={webcamRef}
            audio={false}
            screenshotFormat="image/jpeg"
            videoConstraints={{ facingMode: "user" }}
            style={webcamWidthHeightStyle}
          />
          
          {/* Hướng dẫn hình Oval */}
          <LibIuhBox sx={boxLayoutSx}>
            <LibIuhBox
              sx={{
                width: "55%", height: "70%",
                border: `4px solid ${isHold ? LIB_IUH_LEGACY_COLORS["#4CAF50"] : "rgba(255,255,255,0.4)"}`,
                borderRadius: "50%",
                boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.65)", // Darken background outside oval
                transition: "border-color 0.3s",
                position: "relative"
              }}
            >
              {/* Progress Ring khi Hold */}
              {isHold && (
                <LibIuhCircularProgress
                  variant="determinate"
                  value={holdProgress}
                  size="100%"
                  sx={circularProgressDeterminatePositionTopSx}
                  thickness={2}
                />
              )}
            </LibIuhBox>
          </LibIuhBox>

          {!isModelLoaded && (
            <LibIuhStack spacing={1} sx={stackPositionInsetSx}>
              <LibIuhCircularProgress color="primary" size={40} />
              <LibIuhTypography variant="body2">{feedback}</LibIuhTypography>
            </LibIuhStack>
          )}

          {isModelLoaded && currentConfig && (
            <LibIuhStack spacing={1} sx={stackPositionTopSx}>
              <LibIuhPaper sx={{ px: 3, py: 1.5, borderRadius: 10, bgcolor: isHold ? "success.main" : "rgba(0,0,0,0.6)", color: "white", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", gap: 1 }}>
                {isHold ? <CheckCircleOutlineOutlinedIcon /> : <WarningAmberOutlinedIcon color="warning" />}
                <LibIuhTypography variant="subtitle1" sx={typographySubtitle1FontWeightSx}>
                  {feedback}
                </LibIuhTypography>
              </LibIuhPaper>
            </LibIuhStack>
          )}

          {/* Dots Indicator */}
          <LibIuhStack direction="row" spacing={1} sx={stackPositionBottomSx}>
            {DEFAULT_ANGLES.map((item, index) => (
              <LibIuhBox
                key={item.angle}
                sx={{
                  width: 12, height: 12, borderRadius: "50%",
                  bgcolor: captures[index].status === "done" ? "success.main" : index === currentAngleIdx ? "primary.main" : "grey.600",
                   border: index === currentAngleIdx ? "2px solid white" : "none"
                }}
              />
            ))}
          </LibIuhStack>
        </LibIuhPaperOutlinedPositionAspectRatio>
        </>
      )}

      {allCaptured && (
        <LibIuhStack spacing={2} sx={{ mt: isSequenceRunning ? 2 : 0 }}>
          <LibIuhAlert severity="success" icon={<CheckCircleOutlineOutlinedIcon />}>
            Đã chụp đủ 4 góc khuôn mặt thành công. Vui lòng xác nhận để hoàn tất.
          </LibIuhAlert>
          
          <LibIuhGrid container spacing={1.5}>
            {captures.map((item, index) => (
              <LibIuhGrid key={item.angle} size={{ xs: 6, sm: 3 }}>
                <LibIuhPaperOutlinedPositionAspectRatio2 variant="outlined">
                  {item.dataUrl && (
                    <LibIuhBox component="img" src={item.dataUrl} alt={item.angle} sx={boxWidthHeightSx3} />
                  )}
                  <LibIuhChip size="small" label={ANGLE_LABELS[item.angle]} sx={chipPositionLeftSx} />
                  <LibIuhTooltip title={`Chụp lại góc ${ANGLE_LABELS[item.angle]}`}>
                    <LibIuhIconButton
                      size="small"
                      aria-label={`Chụp lại ${ANGLE_LABELS[item.angle]}`}
                      onClick={() => retakeAngle(index)}
                      sx={iconButtonPositionTopSx}
                    >
                      <RestartAltOutlinedIcon fontSize="small" />
                    </LibIuhIconButton>
                  </LibIuhTooltip>
                </LibIuhPaperOutlinedPositionAspectRatio2>
              </LibIuhGrid>
            ))}
          </LibIuhGrid>

          <LibIuhCenteredStack direction={{ xs: "column", sm: "row" }} spacing={1}>
            <LibIuhButton variant="outlined" startIcon={<RestartAltOutlinedIcon />} onClick={retakeAll} sx={buttonOutlinedFlexSx}>
              Chụp lại tất cả
            </LibIuhButton>
          </LibIuhCenteredStack>
          <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionTextAlignSx}>
            Bấm vào biểu tượng trên từng ảnh để chụp lại góc đó
          </LibIuhTypography>

          <LibIuhPaperOutlinedLayout variant="outlined">
            <LibIuhCheckbox checked={consent} onChange={(event) => setConsent?.(event.target.checked)} disabled={!setConsent} />
            <LibIuhTypography variant="body2" sx={typographyBody2ColorSx}>
              Tôi đồng ý cho hệ thống xử lý và lưu trữ dữ liệu khuôn mặt để nhận diện tại cổng.
            </LibIuhTypography>
          </LibIuhPaperOutlinedLayout>

          <LibIuhButton variant="contained" color="success" size="large" startIcon={<AddAPhotoOutlinedIcon />} onClick={submit} disabled={!consent} fullWidth>
            Xác nhận đăng ký khuôn mặt
          </LibIuhButton>
        </LibIuhStack>
      )}
    </LibIuhBox>
  );
}
