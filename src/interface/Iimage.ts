export interface DownscaleOptions {
  maxDimension?: number;
  quality?: number;
}

export interface PreprocessResult {
  blob: Blob;
  width: number;
  height: number;
  originalSize: number;
  processedSize: number;
  brightness: number;
}

export interface PreprocessOptions {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
  convertToGrayscale?: boolean;
  brightnessThreshold?: number;
}

export interface QualityMetrics {
  blurVariance: number;
  brightness: number;
}

export interface QualityVerdict {
  ok: boolean;
  reason: string | null;
}

export interface PreprocessMessage {
  image: Blob;
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
  convertToGrayscale?: boolean;
}
