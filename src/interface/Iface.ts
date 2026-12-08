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

export interface FailedAngle {
  angle: string;
  label: string;
  error: string | null;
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
