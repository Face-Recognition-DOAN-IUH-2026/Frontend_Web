import type Webcam from "react-webcam";

export interface EnrollmentResult {
  job_id: string;
}

export interface VerificationResult {
  job_id: string;
}

export interface IdentificationResult {
  job_id: string;
}

export interface LivenessResult {
  job_id: string;
}

export interface LandmarkPoint {
  x: number;
  y: number;
  z?: number;
}

export interface HeadPose {
  yaw: number;
  pitch: number;
  roll: number;
}

export interface FrameMetrics {
  timestamp: number;
  landmarks: LandmarkPoint[];
  ear: number;
  pose: HeadPose;
  center: { x: number; y: number };
  noseZ: number;
  cheekDistance: number;
}

export interface LivenessVerdict {
  isLive: boolean;
  verdict: "live" | "spoof" | "inconclusive";
  confidence: number;
  reasons: string[];
  bestFrameIndex: number;
  metrics: {
    frameCount: number;
    earVariance: number;
    poseVariance: number;
    displacement: number;
    depthParallaxVariance: number;
  };
}

export interface PassiveDetectorOptions {
  windowDurationMs?: number;
  minFramesRequired?: number;
  earBlinkVarianceThreshold?: number;
  poseVarianceThreshold?: number;
  minPlanarDisplacement?: number;
  minDepthParallaxVariance?: number;
}

export interface UseBarcodeOCRState {
  status: "idle" | "loading" | "ready" | "error";
  progress: number;
  recognizedCode: string | null;
  codeType: "copy" | "isbn" | null;
  rawText: string | null;
  error: string | null;
}

export interface UseBarcodeOCROptions {
  /** Ngôn ngữ OCR (vie+eng để nhận diện tốt chữ và số Việt Nam) */
  lang?: string[] | readonly string[];
  /** Whitelist ký tự để tăng tốc độ và độ chính xác */
  charWhitelist?: string;
  /** Callback khi nhận diện được mã sách */
  onRecognized?: (code: string, type: "copy" | "isbn") => void;
  /** Khoảng thời gian giữa các lần OCR (ms) */
  intervalMs?: number;
}

export interface UseBarcodeOCRReturn {
  state: UseBarcodeOCRState;
  /** Chạy OCR trên một khung hình video (HTMLVideoElement) */
  runOcrOnVideo: (video: HTMLVideoElement) => Promise<{ type: "copy" | "isbn"; value: string } | null>;
  /** Chạy OCR trên một canvas (HTMLCanvasElement) */
  runOcrOnCanvas: (canvas: HTMLCanvasElement) => Promise<{ type: "copy" | "isbn"; value: string } | null>;
  /** Chạy OCR trên một Blob/url ảnh */
  runOcrOnImage: (imageSrc: string) => Promise<{ type: "copy" | "isbn"; value: string } | null>;
  /** Khởi tạo Tesseract worker (gọi một lần khi mount) */
  init: () => Promise<void>;
  /** Dừng worker */
  terminate: () => void;
}

export interface FailedAngle {
  angle: string;
  label: string;
  error: string | null;
}

export interface OcrWorkerCallbacks {
  onProgress?: (pct: number) => void;
  onResult?: (preprocessed: string) => void;
  onError?: (err: string) => void;
}

export interface ScannedCardData {
  studentCode: string;
  fullName: string;
  className: string | null;
  dateOfBirth: string | null;
  course: string | null;
  permanentAddress: string | null;
  faculty: string | null;
  rawText: string;
}

export interface UseFaceScannerReturn {
  cameraReady: boolean;
  setCameraReady: (v: boolean) => void;
  detectAttempts: number;
  startDetection: () => void;
  stopDetection: () => void;
}

export interface OcrProcessorState {
  progress: number;
  loading: boolean;
  workerAvailable: boolean;
}

export interface UseOcrProcessorReturn {
  state: OcrProcessorState;
  runOcr: (imageData: string) => Promise<Partial<ScannedCardData> | null>;
  terminate: () => void;
}

type ScannerPhase = "detecting" | "processing" | "confirm";

export interface UseFaceScannerOptions {
  phase: ScannerPhase;
  onPhaseChange: (phase: ScannerPhase) => void;
  onCapture: (imageData: string) => Promise<boolean>;
  onError?: (error: string) => void;
  videoSource?: "webcam" | "ipcamera";
  webcamRef: React.RefObject<Webcam | null>;
  ipCamRef: React.RefObject<HTMLImageElement | null>;
}
