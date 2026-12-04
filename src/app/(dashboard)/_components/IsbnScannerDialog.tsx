"use client";


import { LibIuhAlert, LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhChip, LibIuhCircularProgress, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogTitle, LibIuhIconButton, LibIuhInputAdornment, LibIuhPaper, LibIuhStack, LibIuhTextField, LibIuhTypography, LibIuhSpacedStack, LibIuhCenteredStack, LibIuhStartAlignedStack, LibIuhWrappingStack, LibIuhCompactChip } from "@/shared/primitives";
import { useCallback, useEffect, useRef, useState } from "react";
import { useMediaQuery, useTheme } from "@mui/material";
import { useToast } from "@/lib/toast-context";
import BookIcon from "@mui/icons-material/MenuBookOutlined";
import CameraAltIcon from "@mui/icons-material/CameraAltOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/DeleteOutlined";
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScannerOutlined";
import api, { getErrorMessage } from "@/lib/api-client";
import type { BookImportResultRow, BookWithStats } from "@/lib/types";

const typographyH6FontWeightSx = { fontWeight: 900 } as const;
const dialogContentPDisplaySx = { p: 2, display: "flex", flexDirection: "column", overflow: "hidden" } as const;
const boxDisplayGapSx = { display: "flex", gap: 2, flexDirection: { xs: "column", md: "row" }, flex: 1, overflow: "hidden" } as const;
const paperOutlinedLayoutSx = {
  position: "relative",
  overflow: "hidden",
  bgcolor: "black",
  width: { md: "50%" },
  aspectRatio: { xs: "16/9", md: "4/3" },
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
} as const;
const stackAlignItemsColorSx = { alignItems: "center", color: "grey.300", p: 3 } as const;
const cameraAltIconFontSizeSx = { fontSize: 42 } as const;
const boxWidthHeightSx = { width: "100%", height: "100%", objectFit: "contain" } as const;
const stackPositionInsetSx = { position: "absolute", inset: 0, bgcolor: "rgba(0,0,0,.55)", color: "common.white", alignItems: "center", justifyContent: "center" } as const;
const stackFlexOverflowSx = { flex: 1, overflow: "auto" } as const;
const qrCodeScannerIconFontSizeSx = { fontSize: 20 } as const;
const qrCodeScannerIconColorSx = { color: "text.secondary" } as const;
const alertLayoutSx = { flex: 1, display: "flex", alignItems: "center" } as const;
const boxWidthHeightSx2 = { width: 40, height: 56, objectFit: "cover", borderRadius: 0.5, flexShrink: 0 } as const;
const avatarRoundedWidthHeightSx = { width: 40, height: 56, bgcolor: "background.default", flexShrink: 0 } as const;
const stackFlexMinWidthSx = { flex: 1, minWidth: 0 } as const;
const typographyBody2FontWeightFlexSx = { fontWeight: 900, flex: 1 } as const;
const chipHeightSx = { height: 20 } as const;
const typographyCaptionFontFamilyColorSx = { fontFamily: "monospace", color: "primary.main" } as const;
const stackAlignItemsMtSx = { alignItems: "center", mt: 0.5 } as const;
const textFieldWidthSx = { width: 100 } as const;
const iconButtonMtSx = { mt: 0.5 } as const;

interface ScannedItem {
  isbn: string;
  quantity: number;
  lookup: BookWithStats | null;
  loading: boolean;
}

export default function IsbnScannerDialog({
  open,
  onClose,
  onImportComplete,
}: {
  open: boolean;
  onClose: () => void;
  onImportComplete: (results: BookImportResultRow[]) => void;
}) {
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const readerRef = useRef<any>(null);
  const lastScannedRef = useRef<string | null>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [scanned, setScanned] = useState<ScannedItem[]>([]);
  const [importing, setImporting] = useState(false);
  const [importError, setImportError] = useState("");
  const [manualInput, setManualInput] = useState("");

  const stopCamera = useCallback(() => {
    if (readerRef.current) {
      try { readerRef.current.reset(); } catch {}
      readerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
    setCameraReady(false);
  }, []);

  const lookupIsbn = useCallback(async (isbn: string) => {
    setScanned((prev) => prev.map((item) =>
      item.isbn === isbn ? { ...item, loading: true } : item
    ));
    try {
      const book = await api.lookupBookByIsbn(isbn);
      setScanned((prev) => prev.map((item) =>
        item.isbn === isbn ? { ...item, lookup: book, loading: false } : item
      ));
    } catch (err) {
      setScanned((prev) => prev.filter((item) => item.isbn !== isbn));
      toast.error(`Không tìm thấy ISBN: ${isbn}`);
    }
  }, [toast]);

  const cleanIsbn = (raw: string) => {
    const trimmed = raw.trim();
    const libMatch = trimmed.match(/^LIB[-]?(\d{10,13})[-]?(\d+)?$/i);
    if (libMatch) return libMatch[1];
    return trimmed.replace(/[-\s]/g, "");
  };

  const addScanned = useCallback((rawCode: string) => {
    const normalized = cleanIsbn(rawCode);
    if (!/^\d{10,13}$/.test(normalized)) return;
    lastScannedRef.current = normalized;
    toast.success(`Đã quét ISBN: ${normalized}`);
    setScanned((prev) => {
      if (prev.some((item) => item.isbn === normalized)) {
        return prev.map((item) =>
          item.isbn === normalized ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { isbn: normalized, quantity: 1, lookup: null, loading: true }];
    });
    lookupIsbn(normalized);
  }, [lookupIsbn, toast]);

  useEffect(() => {
    if (!open) {
      stopCamera();
      setScanned([]);
      setCameraError("");
      setImportError("");
      setManualInput("");
      lastScannedRef.current = null;
      return;
    }
    let active = true;
    (async () => {
      try {
        setCameraError("");
        const { BrowserMultiFormatReader } = await import("@zxing/browser");
        if (!active) return;
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment", width: { ideal: 640 }, height: { ideal: 480 } },
          audio: false,
        });
        if (!active) { stream.getTracks().forEach((t) => t.stop()); return; }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => { setCameraReady(true); };
        }
      } catch (err: any) {
        if (!active) return;
        if (err.name === "NotAllowedError") setCameraError("Không có quyền truy cập camera. Hãy cấp quyền camera cho trình duyệt.");
        else if (err.name === "NotFoundError") setCameraError("Không tìm thấy camera trên thiết bị.");
        else setCameraError("Không thể khởi động camera.");
      }
    })();
    return () => { active = false; };
  }, [open, stopCamera]);

  useEffect(() => {
    if (!cameraReady || !videoRef.current || !open) return;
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
          BarcodeFormat.CODE_39,
          BarcodeFormat.EAN_8,
          BarcodeFormat.UPC_A,
          BarcodeFormat.UPC_E,
          BarcodeFormat.QR_CODE,
        ]);
        hints.set(DecodeHintType.TRY_HARDER, true);
        const reader = new BrowserMultiFormatReader(hints, {
          delayBetweenScanAttempts: 150,
          delayBetweenScanSuccess: 1000,
        });
        readerRef.current = reader;
        reader.decodeFromVideoElement(videoRef.current!, (result, err) => {
          if (!active) return;
          if (result) {
            const code = result.getText();
            if (code) {
              addScanned(code);
            }
          }
        });
      } catch {}
    })();
    return () => { active = false; };
  }, [cameraReady, open, addScanned]);

  useEffect(() => () => stopCamera(), [stopCamera]);

  const removeItem = (isbn: string) => {
    setScanned((prev) => prev.filter((item) => item.isbn !== isbn));
  };

  const updateQuantity = (isbn: string, value: number) => {
    setScanned((prev) => prev.map((item) =>
      item.isbn === isbn ? { ...item, quantity: Math.max(1, value || 1) } : item
    ));
  };

  const handleImport = async () => {
    const valid = scanned.filter((item) => item.lookup);
    if (!valid.length) return;
    setImporting(true);
    setImportError("");
    try {
      const result = await api.batchImportByIsbn(valid.map((item) => ({ isbn: item.isbn, quantity: item.quantity })));
      onImportComplete(result.results);
      stopCamera();
      setScanned([]);
    } catch (err) {
      const msg = getErrorMessage(err);
      setImportError(msg);
      toast.error(msg);
    } finally {
      setImporting(false);
    }
  };

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const validCount = scanned.filter((item) => item.lookup).length;
  const isNew = (item: ScannedItem) => item.lookup && item.lookup.total_copies === 0;

  return (
    <>
      <LibIuhDialog open={open} onClose={importing ? undefined : onClose} fullWidth maxWidth="xl" fullScreen={isMobile}>
        <LibIuhDialogTitle>
          <LibIuhSpacedStack direction="row" spacing={1}>
            <LibIuhCenteredStack direction="row" spacing={1}>
              <QrCodeScannerIcon color="primary" />
              <LibIuhTypography variant="h6" sx={typographyH6FontWeightSx}>Quét mã ISBN</LibIuhTypography>
            </LibIuhCenteredStack>
            {!importing && (
              <LibIuhIconButton size="small" onClick={onClose}><CloseIcon /></LibIuhIconButton>
            )}
          </LibIuhSpacedStack>
        </LibIuhDialogTitle>
        <LibIuhDialogContent dividers sx={dialogContentPDisplaySx}>
          <LibIuhBox sx={boxDisplayGapSx}>
            <LibIuhPaper
              variant="outlined"
              sx={paperOutlinedLayoutSx}
            >
              {cameraError ? (
                <LibIuhStack spacing={1} sx={stackAlignItemsColorSx}>
                  <CameraAltIcon sx={cameraAltIconFontSizeSx} />
                  <LibIuhTypography>{cameraError}</LibIuhTypography>
                </LibIuhStack>
              ) : (
                <>
                  <LibIuhBox
                    component="video"
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    sx={boxWidthHeightSx}
                  />
                  {!cameraReady && (
                    <LibIuhStack sx={stackPositionInsetSx} spacing={1}>
                      <LibIuhCircularProgress size={26} color="inherit" />
                      <LibIuhTypography variant="body2">Đang kết nối camera...</LibIuhTypography>
                    </LibIuhStack>
                  )}
                </>
              )}
            </LibIuhPaper>

            <LibIuhStack spacing={1.5} sx={stackFlexOverflowSx}>
              <LibIuhCenteredStack direction="row" spacing={1}>
                <QrCodeScannerIcon color="primary" sx={qrCodeScannerIconFontSizeSx} />
                <LibIuhTypography variant="subtitle2" sx={typographyH6FontWeightSx}>
                  {scanned.length > 0 ? `Đã quét (${scanned.length} cuốn)` : "Sách đã quét"}
                </LibIuhTypography>
              </LibIuhCenteredStack>

              {importError ? <LibIuhAlert severity="error" onClose={() => setImportError("")}>{importError}</LibIuhAlert> : null}

              <LibIuhTextField
                size="small"
                placeholder="Quét hoặc nhập mã sách (ISBN hoặc LIB-9780140328721-001)..."
                value={manualInput}
                onChange={(e) => setManualInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && manualInput.trim()) {
                    e.preventDefault();
                    addScanned(manualInput.trim());
                    setManualInput("");
                  }
                }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <LibIuhInputAdornment position="start">
                        <QrCodeScannerIcon fontSize="small" sx={qrCodeScannerIconColorSx} />
                      </LibIuhInputAdornment>
                    ),
                  },
                }}
                fullWidth
              />

              {scanned.length === 0 ? (
                <LibIuhAlert severity="info" sx={alertLayoutSx}>
                  Đưa mã vạch ISBN hoặc mã bản sao LIB-... vào camera, hoặc nhập mã ở trên.
                </LibIuhAlert>
              ) : (
                scanned.map((item) => {
                  const isLastScanned = item.isbn === lastScannedRef.current;
                  return (
                    <LibIuhPaper
                      key={item.isbn}
                      variant="outlined"
                      sx={{
                        p: 1.5,
                        borderColor: isLastScanned ? "primary.main" : undefined,
                        bgcolor: isLastScanned ? "action.hover" : undefined,
                      }}
                    >
                      <LibIuhStartAlignedStack direction="row" spacing={1.5}>
                        {item.lookup?.cover_url ? (
                          <LibIuhBox
                            component="img"
                            src={item.lookup.cover_url}
                            alt={item.lookup.title}
                            sx={boxWidthHeightSx2}
                          />
                        ) : (
                          <LibIuhAvatar variant="rounded" sx={avatarRoundedWidthHeightSx}>
                            <BookIcon />
                          </LibIuhAvatar>
                        )}
                        <LibIuhStack spacing={0.3} sx={stackFlexMinWidthSx}>
                          <LibIuhCenteredStack direction="row" spacing={0.5}>
                            {item.loading ? (
                              <LibIuhTypography variant="body2" color="text.secondary">Đang tra cứu...</LibIuhTypography>
                            ) : item.lookup ? (
                              <>
                                <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFlexSx} noWrap>
                                  {item.lookup.title}
                                </LibIuhTypography>
                                {isNew(item) && <LibIuhChip size="small" color="success" label="Mới" sx={chipHeightSx} />}
                              </>
                            ) : null}
                          </LibIuhCenteredStack>
                          {item.lookup && (
                            <LibIuhTypography variant="caption" color="text.secondary" noWrap>
                              {item.lookup.author || "-"}
                            </LibIuhTypography>
                          )}
                          <LibIuhTypography variant="caption" sx={typographyCaptionFontFamilyColorSx}>
                            {item.isbn}
                          </LibIuhTypography>
                          {item.lookup && !item.loading && (
                            <LibIuhWrappingStack direction="row" spacing={1}>
                              {isNew(item) ? (
                                <LibIuhCompactChip size="small" variant="outlined" label="Sách mới - chưa có trong kho" />
                              ) : (
                                <LibIuhWrappingStack direction="row" spacing={0.5}>
                                  <LibIuhCompactChip size="small" variant="outlined" label={`Kho: ${item.lookup.total_copies}`} />
                                  <LibIuhCompactChip size="small" variant="outlined" color="success" label={`Sẵn: ${item.lookup.available_copies}`} />
                                </LibIuhWrappingStack>
                              )}
                            </LibIuhWrappingStack>
                          )}
                          {item.lookup && !item.loading && (
                            <LibIuhStack direction="row" spacing={1} sx={stackAlignItemsMtSx}>
                              <LibIuhTextField
                                type="number"
                                size="small"
                                label="SL thêm"
                                value={item.quantity}
                                onChange={(e) => updateQuantity(item.isbn, parseInt(e.target.value) || 1)}
                                slotProps={{ htmlInput: { min: 1, style: { textAlign: "center", width: 40 } } }}
                                sx={textFieldWidthSx}
                              />
                              {!isNew(item) && (
                                <LibIuhTypography variant="caption" color="text.secondary">
                                  → Tổng: {item.lookup.total_copies + item.quantity}
                                </LibIuhTypography>
                              )}
                            </LibIuhStack>
                          )}
                        </LibIuhStack>
                        <LibIuhIconButton size="small" color="error" onClick={() => removeItem(item.isbn)} sx={iconButtonMtSx}>
                          <DeleteIcon fontSize="small" />
                        </LibIuhIconButton>
                      </LibIuhStartAlignedStack>
                    </LibIuhPaper>
                  );
                })
              )}

            </LibIuhStack>
          </LibIuhBox>
        </LibIuhDialogContent>
        <LibIuhDialogActions>
          <LibIuhButton onClick={onClose} disabled={importing}>Đóng</LibIuhButton>
          <LibIuhButton
            variant="contained"
            disabled={importing || validCount === 0}
            onClick={handleImport}
          >
            {importing ? "Đang nhập vào kho..." : `Nhập vào kho (${validCount} cuốn)`}
          </LibIuhButton>
        </LibIuhDialogActions>
      </LibIuhDialog>
    </>
  );
}
