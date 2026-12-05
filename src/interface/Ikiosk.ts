import type React from "react";

export interface ChallengeStepProps {
  studentCode: string;
  patronId?: string | null;
  captureFrame: () => Promise<File>;
  frameCount?: number;
  intervalMs?: number;
  maxAttempts?: number;
  onLive: (frames: File[]) => void;
  onSpoof: (detail: string) => void;
  onDisabled: () => void;
  onCancel: () => void;
}

export interface CameraFeedProps {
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

export interface PulseAnimationProps {
  color?: 'blue' | 'emerald' | 'red';
  size?: number;
}

export interface ResultCardProps {
  status: "success" | "error" | "unregistered" | "processing";
  patronInfo?: {
    fullName: string;
    mssv: string;
    faculty?: string;
  };
  message?: string;
  accessType?: "entry" | "exit";
  confidence?: number | null;
}

export interface TodayCounts {
  entries: number;
  exits: number;
  no_match: number;
  spoof: number;
}

export interface PassiveLivenessScannerProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  active?: boolean;
  onLivenessVerified?: (blob: Blob) => void;
  onSpoofDetected?: (reason: string) => void;
}
