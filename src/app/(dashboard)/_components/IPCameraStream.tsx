"use client";


import { LibIuhBox, LibIuhButton, LibIuhCircularProgress, LibIuhIconButton, LibIuhStack, LibIuhTypography } from "@/shared/primitives";
import { useCallback, useEffect, useRef, useState } from "react";

import CameraAltIcon from "@mui/icons-material/CameraAltOutlined";
import RefreshIcon from "@mui/icons-material/RefreshOutlined";

const boxPositionWidthSx = { position: "relative", width: "100%", aspectRatio: "4/3", bgcolor: "black", borderRadius: 1, overflow: "hidden" } as const;
const stackAlignItemsJustifyContentSx = { alignItems: "center", justifyContent: "center", height: "100%", color: "grey.300", p: 3 } as const;
const cameraAltIconFontSizeSx = { fontSize: 48 } as const;
const typographyTextAlignSx = { textAlign: "center" } as const;
const typographyCaptionColorSx = { color: "grey.500" } as const;
const boxWidthHeightSx = { width: "100%", height: "100%", objectFit: "contain", display: "block" } as const;
const stackPositionInsetSx = { position: "absolute", inset: 0, bgcolor: "rgba(0,0,0,.55)", color: "common.white", alignItems: "center", justifyContent: "center" } as const;
const iconButtonPositionTopSx = { position: "absolute", top: 8, right: 8, bgcolor: "rgba(0,0,0,.55)", color: "common.white", "&:hover": { bgcolor: "rgba(0,0,0,.75)" } } as const;
const boxPositionTopSx = { position: "absolute", top: 8, left: 8, px: 1, py: 0.5, bgcolor: "rgba(0,0,0,.6)", borderRadius: 0.5 } as const;
const typographyCaptionColorFontSizeSx = { color: "common.white", fontSize: 11 } as const;

interface Props {
  cameraUrl: string;
  onBarcodeDetected: (barcode: string) => void;
  onError?: (error: string) => void;
}

const POLL_INTERVAL = 150;
const DEBOUNCE_MS = 1200;

export default function IPCameraStream({ cameraUrl, onBarcodeDetected, onError }: Props) {
  const imgRef = useRef<HTMLImageElement>(null);
  const readerRef = useRef<any>(null);
  const pollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scanTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [imgReady, setImgReady] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const lastScannedRef = useRef<string | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loadingRef = useRef(false);

  // Ref giữ callback mới nhất → handleScan/scanCurrentFrame ổn định, interval
  // quét mã không bị huỷ-tạo lại mỗi lần parent render.
  const onBarcodeDetectedRef = useRef(onBarcodeDetected);
  onBarcodeDetectedRef.current = onBarcodeDetected;

  const stopPolling = useCallback(() => {
    if (pollTimerRef.current) {
      clearTimeout(pollTimerRef.current);
      pollTimerRef.current = null;
    }
    if (scanTimerRef.current) {
      clearInterval(scanTimerRef.current);
      scanTimerRef.current = null;
    }
    loadingRef.current = false;
  }, []);

  const stopReader = useCallback(() => {
    if (readerRef.current) {
      try { readerRef.current.reset(); } catch {}
      readerRef.current = null;
    }
  }, []);

  const loadNextFrame = useCallback(() => {
    if (!imgRef.current || loadingRef.current) return;
    loadingRef.current = true;
    const sep = cameraUrl.includes("?") ? "&" : "?";
    imgRef.current.src = `${cameraUrl}${sep}_t=${Date.now()}`;
  }, [cameraUrl]);

  const handleReconnect = useCallback(() => {
    stopPolling();
    setCameraError("");
    setImgReady(false);
    loadNextFrame();
  }, [loadNextFrame, stopPolling]);

  const handleScan = useCallback((code: string) => {
    // Strip invisible control characters (GS1 FNC1, NUL, CR/LF, etc.)
    const normalized = code.replace(/[\u0000-\u001f\u007f]/g, "").trim();
    if (normalized.length < 4) return;

    // Validate: accept LIB copy barcodes, EAN-13, ISBN-10, glued ISBN+seq, QR
    const clean = normalized.replace(/[-\s]/g, "");
    const isLibCopy = /^LIB[A-Z0-9]{5,}/i.test(clean);
    const isIsbn13 = /^\d{13}$/.test(clean) && (clean.startsWith("978") || clean.startsWith("979"));
    const isIsbn10 = /^\d{9}[\dX]$/i.test(clean);
    const isGlued = /^\d{14,17}$/.test(clean) && (clean.startsWith("978") || clean.startsWith("979"));
    if (!isLibCopy && !isIsbn13 && !isIsbn10 && !isGlued) return;

    // Debounce: skip if same code scanned recently
    if (normalized === lastScannedRef.current) return;
    lastScannedRef.current = normalized;
    onBarcodeDetectedRef.current(normalized);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      lastScannedRef.current = null;
    }, DEBOUNCE_MS);
  }, []);

  const scanCurrentFrame = useCallback(async () => {
    if (!imgRef.current || !readerRef.current) return;
    const img = imgRef.current;
    if (!img.complete || !(img.naturalWidth || img.width)) return;

    try {
      const result = await readerRef.current.decodeFromImageElement(img);
      if (result) {
        handleScan(result.getText());
      }
    } catch {}
  }, [handleScan]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const { BrowserMultiFormatReader } = await import("@zxing/browser");
        const { BarcodeFormat, DecodeHintType } = await import("@zxing/library");
        if (!active) return;
        const hints = new Map();
        hints.set(DecodeHintType.POSSIBLE_FORMATS, [
          BarcodeFormat.CODE_128,
          BarcodeFormat.EAN_13,
          BarcodeFormat.QR_CODE,
        ]);
        hints.set(DecodeHintType.TRY_HARDER, true);
        readerRef.current = new BrowserMultiFormatReader(hints, {
          delayBetweenScanAttempts: 150,
          delayBetweenScanSuccess: 1000,
        });
      } catch (err) {
        console.error("Failed to load ZXing:", err);
      }
    })();
    return () => { active = false; stopReader(); };
  }, []);

  useEffect(() => {
    loadNextFrame();
  }, [loadNextFrame]);

  useEffect(() => {
    scanTimerRef.current = setInterval(() => {
      scanCurrentFrame();
    }, 100);
    return () => {
      if (scanTimerRef.current) clearInterval(scanTimerRef.current);
    };
  }, [scanCurrentFrame]);

  const handleImgLoad = useCallback(() => {
    loadingRef.current = false;
    setCameraError("");
    setImgReady(true);

    scanCurrentFrame();

    if (pollTimerRef.current) clearTimeout(pollTimerRef.current);
    pollTimerRef.current = setTimeout(loadNextFrame, POLL_INTERVAL);
  }, [loadNextFrame, scanCurrentFrame]);

  const handleImgError = useCallback(() => {
    loadingRef.current = false;
    if (pollTimerRef.current) clearTimeout(pollTimerRef.current);
    pollTimerRef.current = setTimeout(loadNextFrame, 300);
  }, [loadNextFrame]);

  return (
    <LibIuhBox sx={boxPositionWidthSx}>
      {cameraError ? (
        <LibIuhStack spacing={1.5} sx={stackAlignItemsJustifyContentSx}>
          <CameraAltIcon sx={cameraAltIconFontSizeSx} />
          <LibIuhTypography sx={typographyTextAlignSx}>{cameraError}</LibIuhTypography>
          <LibIuhTypography variant="caption" sx={typographyCaptionColorSx}>URL: {cameraUrl}</LibIuhTypography>
          <LibIuhButton variant="outlined" color="inherit" startIcon={<RefreshIcon />} onClick={handleReconnect}>
            Kết nối lại
          </LibIuhButton>
        </LibIuhStack>
      ) : (
        <>
          <LibIuhBox
            component="img"
            ref={imgRef}
            onLoad={handleImgLoad}
            onError={handleImgError}
            alt="IP Camera Stream"
            sx={boxWidthHeightSx}
          />
          {!imgReady && (
            <LibIuhStack sx={stackPositionInsetSx} spacing={1}>
              <LibIuhCircularProgress size={28} color="inherit" />
              <LibIuhTypography variant="body2">Đang kết nối camera...</LibIuhTypography>
            </LibIuhStack>
          )}
          {imgReady && (
            <LibIuhIconButton
              onClick={handleReconnect}
              size="small"
              sx={iconButtonPositionTopSx}
            >
              <RefreshIcon fontSize="small" />
            </LibIuhIconButton>
          )}
          <LibIuhBox sx={boxPositionTopSx}>
            <LibIuhTypography variant="caption" sx={typographyCaptionColorFontSizeSx}>IP Camera</LibIuhTypography>
          </LibIuhBox>
        </>
      )}
    </LibIuhBox>
  );
}
