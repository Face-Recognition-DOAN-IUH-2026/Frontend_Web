import type { CaptureAngle, MultiAngleCaptureStatus } from "@/shared/LibIuhMultiAngleCapture";

export interface CameraFallbackProps {
  lastFrameUrl?: string | null;
  onRetry: () => void;
  onManualSubmit?: (value: string) => void;
  manualLabel?: string;
  manualPlaceholder?: string;
  showManualInput?: boolean;
  showFileUpload?: boolean;
  onFileUpload?: (file: File) => void;
}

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

export interface IPCameraStreamProps {
  cameraUrl: string;
  onBarcodeDetected: (barcode: string) => void;
  onError?: (error: string) => void;
}
