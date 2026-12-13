"use client";
import type { BorrowCartItem, SlipReceiptItem } from "@/interface/Iborrow";
import LibIuhPageBody from "@/shared/LibIuhPageBody";


import { LibIuhAlert, LibIuhAlertTitle, LibIuhBox, LibIuhButton, LibIuhPaper, LibIuhStack } from "@/shared/primitives";
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "@mui/material";
import { LibIuhSlide as Slide, LibIuhStep as Step, LibIuhStepButton as StepButton, LibIuhStepLabel as StepLabel, LibIuhStepper as Stepper } from "@/shared/primitives";
import Link from "next/link";
import BorrowIcon from "@mui/icons-material/AssignmentIndOutlined";
import RefreshIcon from "@mui/icons-material/RefreshOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBackOutlined";

import BorrowScannerDialog from "@/app/(dashboard)/_components/BorrowScannerDialog";
import BorrowIPCameraDialog from "@/app/(dashboard)/_components/BorrowIPCameraDialog";
import LibIuhOverdueGuideModal from "@/shared/LibIuhOverdueGuideModal";
import OperatorPresenceGate from "@/app/(dashboard)/_components/OperatorPresenceGate";
import api, { getErrorMessage } from "@/lib/api-client";
import { useTaskSSE } from "@/lib/hooks/useTaskSSE";
import { useToast } from "@/lib/toast-context";
import { slideInRight } from "@/lib/animations";
import { staggerSx } from "@/lib/useStaggeredAnimation";
import { getAlertSeverity, getAlertTitle } from "@/lib/alert-utils";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";

import { useAuth } from "@/lib/auth-context";
import { usePermission } from "@/lib/permission-context";
import { LibIuhTab, LibIuhTabs } from "@/shared/primitives";
import {
  BorrowStepPatron,
  BorrowStepScanBooks,
  BorrowStepConfirm,
  BorrowStepSuccess,
  BorrowSlipReceipt,
  PatronSelfBorrowPanel,
  KioskTrendingHome,
  KioskPatronChatbot,
} from "@/app/(dashboard)/_components/borrow";

const stackHeightSx = { height: "calc(100vh - 120px)" } as const;
const buttonOutlinedBorderRadiusBorderColorSx = {
  borderRadius: "4px",
  borderColor: "divider",
  textTransform: "none",
} as const;
const boxPxSx = { px: 1 } as const;
const paperOutlinedPBorderRadiusSx = {
  p: 2.5,
  borderRadius: 1,
  bgcolor: "background.paper",
} as const;
const stepperAppearanceSx = {
  "& .MuiStepIcon-root.Mui-active": { color: "primary.main" },
  "& .MuiStepIcon-root.Mui-completed": { color: "secondary.main" },
  "& .MuiStepLabel-label.Mui-active": { fontWeight: 700, color: "primary.main" },
} as const;
const buttonOutlinedTextTransformFontWeightSx = { textTransform: "none", fontWeight: 700, ml: 1, whiteSpace: "nowrap", borderRadius: "4px" } as const;

export default function BorrowPage() {
  const { user } = useAuth();
  const { permissions } = usePermission();
  const role = String(user?.role || "").toLowerCase();
  const isKioskStation =
    permissions?.dashboardMode === "kiosk_borrow" ||
    (permissions?.allowedPages?.length === 1 && permissions.allowedPages[0] === "/borrow");

  if (role === "patron" && !isKioskStation) {
    return <PatronSelfBorrowPanel />;
  }
  return <StaffBorrowPage isKioskStation={isKioskStation} />;
}

function StaffBorrowPage({ isKioskStation = false }: { isKioskStation?: boolean }) {
  const [kioskTab, setKioskTab] = useState<0 | 1 | 2>(0);
  const [chatResetToken, setChatResetToken] = useState(0);
  const PresenceWrapper = isKioskStation ? Fragment : OperatorPresenceGate;
  const theme = useTheme();
  const { toast } = useToast();

  const showNotice = useCallback((type: "success" | "warning" | "error" | "info", msg: string) => {
    toast(msg, type);
  }, [toast]);

  const [currentStep, setCurrentStep] = useState<number>(0);

  // Patron state
  const [patronCode, setPatronCode] = useState("");
  const [patronId, setPatronId] = useState<string | null>(null);
  const [patronName, setPatronName] = useState("");
  const [activeCount, setActiveCount] = useState(0);
  const [overdueCount, setOverdueCount] = useState(0);
  const [error, setError] = useState("");
  const [checkingIn, setCheckingIn] = useState(false);

  // Cart / Scanned books state (Step 2 & 3)
  const [cartItems, setCartItems] = useState<BorrowCartItem[]>([]);
  const [manualIsbn, setManualIsbn] = useState("");
  const [isLookingUpBook, setIsLookingUpBook] = useState(false);
  const [creatingSlip, setCreatingSlip] = useState(false);
  const [slipSuccess, setSlipSuccess] = useState<{ message: string; count: number } | null>(null);
  const [slipReceiptItems, setSlipReceiptItems] = useState<SlipReceiptItem[]>([]);
  const [receiptOpen, setReceiptOpen] = useState(false);

  // Dialogs
  const [webcamScannerOpen, setWebcamScannerOpen] = useState(false);
  const [ipScannerOpen, setIpScannerOpen] = useState(false);
  const [overdueGuideOpen, setOverdueGuideOpen] = useState(false);

  // Camera & Face verify state
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraStarted, setCameraStarted] = useState(false);
  const [cameraLoading, setCameraLoading] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [faceScanning, setFaceScanning] = useState(false);

  const { state: sseState, start: startSSE } = useTaskSSE(30000);
  const [borrowConfig, setBorrowConfig] = useState<{ max_borrow_books: number; max_borrow_days?: number; fine?: any }>({ max_borrow_books: 3 });

  const borrowCamUrl = useMemo(() => {
    const raw = process.env.NEXT_PUBLIC_BORROW_CAM_URL;
    if (!raw) return null;
    return `/api/camera/proxy?url=${encodeURIComponent(raw)}`;
  }, []);

  useEffect(() => {
    api.getBorrowConfig().then(setBorrowConfig).catch(() => {});
  }, []);

  const remaining = borrowConfig.max_borrow_books - activeCount;
  const canBorrow = remaining > 0 && overdueCount === 0;

  const setPatron = useCallback((code: string, id: string, name: string) => {
    setPatronCode(code);
    setPatronId(id);
    setPatronName(name);
  }, []);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraReady(false);
    setCameraStarted(false);
    setCameraLoading(false);
  }, []);

  const startWebcam = useCallback(async () => {
    setCameraError("");
    setCameraStarted(true);
    setCameraLoading(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          setCameraReady(true);
          setCameraLoading(false);
        };
      }
    } catch (err: any) {
      setCameraStarted(false);
      setCameraLoading(false);
      if (err.name === "NotAllowedError") setCameraError("Không có quyền truy cập camera.");
      else if (err.name === "NotFoundError") setCameraError("Không tìm thấy camera.");
      else setCameraError("Không thể khởi động camera.");
    }
  }, []);

  useEffect(() => {
    if (patronId) {
      stopCamera();
    }
    return () => stopCamera();
  }, [patronId, stopCamera]);

  // Handle SSE result for face verification (1:1) and face identification (1:N)
  useEffect(() => {
    if (sseState.status === "SUCCESS") {
      const taskResult = sseState.result;
      const loadPatronBorrows = (code: string) => {
        api.getActiveBorrowsByStudentCode(code)
          .then((data) => {
            stopCamera();
            setPatronCode(code);
            setPatron(code, data.patron.id, data.patron.full_name || data.patron.student_code);
            setActiveCount(data.total);
            setOverdueCount(data.overdue_count);
            showNotice("success", `Đã xác minh: ${data.patron.full_name || data.patron.student_code}`);
            setFaceScanning(false);
          })
          .catch((err: any) => {
            const status = err?.response?.status || err?.status;
            if (status === 403) {
              setError("Độc giả chưa ở trong thư viện hoặc thẻ đã bị khóa.");
            } else {
              setError(getErrorMessage(err) || "Không thể kiểm tra thông tin độc giả");
            }
            setFaceScanning(false);
          });
      };

      if (taskResult?.verified && patronCode.trim()) {
        loadPatronBorrows(patronCode.trim());
      } else if (Array.isArray(taskResult?.matches) || "best_match" in (taskResult || {})) {
        const matchesList = Array.isArray(taskResult?.matches) ? (taskResult.matches as any[]) : [];
        const bestMatch =
          (taskResult as any)?.best_match ||
          matchesList.find((m: any) => Number(m.score) >= 0.65);
        if (!bestMatch) {
          setError("Không nhận diện được khuôn mặt phù hợp. Vui lòng thử lại hoặc nhập MSSV.");
          setFaceScanning(false);
          return;
        }
        const matchedStudentCode = String(bestMatch.student_code || "").trim();
        const matchedUserId = String(bestMatch.user_id || "").trim();
        const matchedEmail = String(bestMatch.email || "").trim();
        if (!matchedStudentCode && !matchedUserId && !matchedEmail) {
          setError("Tài khoản nhận diện chưa có thông tin định danh để lập phiếu mượn.");
          setFaceScanning(false);
          return;
        }
        api.lookupPatron(
          matchedStudentCode || undefined,
          undefined,
          !matchedStudentCode ? matchedUserId || undefined : undefined,
          !matchedStudentCode ? matchedEmail || undefined : undefined,
        )
          .then((lookup) => {
            if (!lookup.exists || !lookup.patron) {
              const who = bestMatch.full_name || matchedStudentCode || matchedEmail || matchedUserId;
              setError(`Không tìm thấy hồ sơ độc giả trong hệ thống (${who}).`);
              setFaceScanning(false);
              return;
            }
            if (lookup.is_expired) {
              setError("Thẻ độc giả đã hết hạn. Vui lòng gia hạn thẻ.");
              setFaceScanning(false);
              return;
            }
            if (lookup.is_locked) {
              setError("Thẻ độc giả đang bị khóa. Liên hệ quản trị viên.");
              setFaceScanning(false);
              return;
            }
            if (lookup.patron.status === "deleted") {
              setError("Độc giả đã bị xóa. Không thể mượn sách.");
              setFaceScanning(false);
              return;
            }
            loadPatronBorrows(lookup.patron.student_code || matchedStudentCode || lookup.patron.email || lookup.patron.id);
          })
          .catch((err: any) => {
            setError(getErrorMessage(err) || "Không thể kiểm tra trạng thái thẻ độc giả");
            setFaceScanning(false);
          });
      } else {
        setError("Khuôn mặt không khớp với độc giả này");
        setFaceScanning(false);
      }
    } else if (sseState.status === "FAILURE" || sseState.status === "ERROR" || sseState.status === "TIMEOUT") {
      setError(sseState.error || "Xác minh thất bại");
      setFaceScanning(false);
    }
  }, [sseState.status, sseState.result, sseState.error, patronCode, stopCamera, setPatron, showNotice]);

  const handleFaceVerify = useCallback(async () => {
    if (!videoRef.current) return;
    setFaceScanning(true);
    setError("");

    try {
      const video = videoRef.current;
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) { setError("Canvas context error"); setFaceScanning(false); return; }
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((b) => { if (b) resolve(b); else reject(new Error("toBlob failed")); }, "image/jpeg", 0.85);
      });
      const file = new File([blob], "capture.jpg", { type: "image/jpeg" });

      if (patronCode.trim()) {
        const lookupResult = await api.lookupPatron(patronCode.trim());
        if (!lookupResult.exists || !lookupResult.patron) {
          setError("Không tìm thấy độc giả"); setFaceScanning(false); return;
        }
        if (lookupResult.is_expired) {
          setError("Thẻ độc giả đã hết hạn"); setFaceScanning(false); return;
        }
        const verifyResult = await api.verifyFace(file, lookupResult.patron.id, true);
        startSSE(verifyResult.job_id);
      } else {
        const identifyResult = await api.identifyFace(file, true);
        startSSE(identifyResult.job_id);
      }
    } catch (err) {
      setError(getErrorMessage(err) || "Lỗi xác minh khuôn mặt");
      setFaceScanning(false);
    }
  }, [patronCode, startSSE]);

  const handleClearSession = useCallback(() => {
    setPatronId(null);
    setPatronName("");
    setActiveCount(0);
    setOverdueCount(0);
    setPatronCode("");
    setCartItems([]);
    setSlipSuccess(null);
    setSlipReceiptItems([]);
    setReceiptOpen(false);
    setCurrentStep(0);
    setError("");
    stopCamera();
  }, [stopCamera]);

  const handleManualPresenceCheckIn = useCallback(async () => {
    if (!patronCode.trim()) return;
    setCheckingIn(true);
    try {
      const lookup = await api.lookupPatron(patronCode.trim());
      if (lookup.patron?.id) {
        await api.kioskPresence(lookup.patron.id, patronCode.trim(), "staff-desk");
        showNotice("success", "Đã xác nhận độc giả có mặt tại quầy!");
        setError("");
        startWebcam();
      } else {
        showNotice("error", "Không tìm thấy thông tin độc giả");
      }
    } catch (err) {
      showNotice("error", getErrorMessage(err) || "Không thể xác nhận trạng thái có mặt");
    } finally {
      setCheckingIn(false);
    }
  }, [patronCode, showNotice, startWebcam]);

  const handleLookupAndOpenCamera = useCallback(async () => {
    if (!patronCode.trim()) return;
    setError("");
    try {
      const result = await api.lookupPatron(patronCode.trim());
      if (!result.exists) {
        setError("Không tìm thấy độc giả với MSSV này.");
        return;
      }
      if (result.is_expired) {
        setError("Thẻ độc giả đã hết hạn. Vui lòng gia hạn thẻ.");
        return;
      }
      if (result.is_locked) {
        setError("Thẻ độc giả đang bị khóa. Liên hệ quản trị viên.");
        return;
      }
      if (result.patron?.status === "deleted") {
        setError("Độc giả đã bị xóa. Không thể mượn sách.");
        return;
      }
      if (result.patron?.status === "inactive") {
        setError("Thẻ độc giả đang bị tạm khóa. Liên hệ quản trị viên.");
        return;
      }
      startWebcam();
    } catch (err: any) {
      setError(getErrorMessage(err) || "Lỗi kiểm tra thông tin độc giả.");
    }
  }, [patronCode, startWebcam]);

  // Lookup single book item and add to cart
  const handleAddBookToCart = useCallback(async (barcodeOrIsbn: string) => {
    const raw = barcodeOrIsbn.trim();
    if (!raw) return;
    if (!patronId) {
      setError("Vui lòng xác minh độc giả trước khi quét sách.");
      return;
    }
    const normRaw = raw.replace(/[-\s]/g, "").toLowerCase();
    if (cartItems.some((item) => {
      const bNorm = item.barcode.replace(/[-\s]/g, "").toLowerCase();
      const cNorm = (item.copy_barcode || "").replace(/[-\s]/g, "").toLowerCase();
      const iNorm = (item.isbn || "").replace(/[-\s]/g, "").toLowerCase();
      return bNorm === normRaw || cNorm === normRaw || iNorm === normRaw;
    })) {
      showNotice("warning", "Sách này đã có trong danh sách mượn.");
      setManualIsbn("");
      return;
    }
    if (cartItems.length >= remaining) {
      showNotice("warning", `Độc giả chỉ được mượn thêm tối đa ${remaining} cuốn.`);
      return;
    }

    setIsLookingUpBook(true);
    setError("");
    try {
      const isCopy = /^LIB/i.test(raw.replace(/[-\s]/g, ""));
      const result = await api.lookupBorrowSlip({
        patron_id: patronId,
        items: [{ barcode: raw, isbn: isCopy ? undefined : raw }],
      });
      const item = result.items[0];
      if (!item) {
        showNotice("error", `Không tìm thấy sách với mã "${raw}"`);
        return;
      }
      if (!item.can_borrow) {
        const msg = item.reason || "Sách không có sẵn để mượn.";
        const title = item.book?.title;
        showNotice("error", title && !msg.includes(title) ? `Không thể mượn "${title}": ${msg}` : msg);
        return;
      }

      if (item.book?.id && cartItems.some((c) => c.book_id === item.book?.id)) {
        showNotice("warning", `Đầu sách "${item.book.title}" đã có trong danh sách mượn.`);
        return;
      }

      setCartItems((prev) => [
        ...prev,
        {
          barcode: item.barcode,
          isbn: item.isbn || raw,
          loading: false,
          can_borrow: item.can_borrow,
          reason: item.reason,
          book: (item.book as any) || null,
          copy_id: item.copy?.id || null,
          book_id: item.book?.id || null,
          copy_barcode: item.copy?.barcode || null,
          shelf_location: item.copy?.shelf_location || null,
          condition: (item.copy as any)?.condition || null,
          status: (item.copy as any)?.status || null,
        },
      ]);
      setManualIsbn("");
      showNotice("success", `Đã thêm "${item.book?.title || raw}" vào phiếu mượn`);
    } catch (err) {
      showNotice("error", getErrorMessage(err) || `Lỗi tra cứu mã ${raw}`);
    } finally {
      setIsLookingUpBook(false);
    }
  }, [patronId, cartItems, remaining, showNotice]);

  const handleRemoveFromCart = (barcode: string) => {
    setCartItems((prev) => prev.filter((item) => item.barcode !== barcode));
  };

  // Confirm and create slip in Step 3
  const handleConfirmBorrowSlip = async () => {
    const validItems = cartItems.filter((i) => i.can_borrow && i.book_id && i.copy_id);
    if (!patronId || validItems.length === 0) return;
    setCreatingSlip(true);
    setError("");
    try {
      const confirmResult = await api.confirmBorrowSlip({
        patron_id: patronId,
        items: validItems.map((item) => ({
          barcode: item.copy_barcode || item.barcode,
          isbn: item.isbn,
          book_id: item.book_id!,
          copy_id: item.copy_id!,
        })),
      });
      if (confirmResult.status === "success") {
        setSlipReceiptItems(
          validItems.map((item) => ({
            title: (item.book?.title as string) || item.copy_barcode || item.barcode,
            barcode: item.copy_barcode || item.barcode,
            author: (item.book?.author as string) ?? null,
          }))
        );
        setReceiptOpen(true);
        setSlipSuccess({
          message: confirmResult.message || "Tạo phiếu mượn thành công!",
          count: validItems.length,
        });
        showNotice("success", "Tạo phiếu mượn thành công!");
      }
    } catch (err) {
      setError(getErrorMessage(err) || "Không thể hoàn tất tạo phiếu mượn.");
    } finally {
      setCreatingSlip(false);
    }
  };

  const faceVerifyDisabled = faceScanning || !!patronId;

  // Date summaries for Step 3 — due date follows the configured max borrow days
  const borrowDateStr = useMemo(() => new Date().toLocaleDateString("vi-VN"), []);
  const dueDateStr = useMemo(() => {
    const days = borrowConfig.max_borrow_days ?? 14;
    const due = new Date();
    due.setDate(due.getDate() + days);
    return due.toLocaleDateString("vi-VN");
  }, [borrowConfig.max_borrow_days]);

  return (
    <LibIuhStack spacing={3} sx={stackHeightSx}>
      <LibIuhBox sx={staggerSx(0)}>
        <LibIuhPageHeader
          title={isKioskStation ? "Trạm tự mượn sách" : "Tạo phiếu mượn"}
          subtitle={
            isKioskStation
              ? patronId
                ? `Đang phục vụ: ${patronName} (${patronCode}) — Đang mượn ${activeCount}/${borrowConfig.max_borrow_books} sách`
                : "Khám phá sách xu hướng, quét khuôn mặt tự mượn và hỏi đáp AI"
              : patronId
                ? `Đang phục vụ độc giả: ${patronName} (${patronCode}) — Đang mượn ${activeCount}/${borrowConfig.max_borrow_books} sách`
                : "Quy trình lập phiếu mượn sách 3 bước trực quan cho Thủ thư"
          }
          icon={BorrowIcon}
          actions={
            <LibIuhStack direction="row" spacing={1}>
              {!isKioskStation && (
                <LibIuhButton
                  component={Link}
                  href="/borrow-slips"
                  variant="outlined"
                  size="small"
                  startIcon={<ArrowBackIcon />}
                  sx={buttonOutlinedBorderRadiusBorderColorSx}
                >
                  Quay lại danh sách
                </LibIuhButton>
              )}
              {(patronId || isKioskStation) ? (
                <LibIuhButton
                  variant="outlined"
                  size="small"
                  startIcon={<RefreshIcon />}
                  onClick={() => {
                    handleClearSession();
                    if (isKioskStation) {
                      setChatResetToken((t) => t + 1);
                      setKioskTab(0);
                    }
                  }}
                  sx={buttonOutlinedBorderRadiusBorderColorSx}
                >
                  {isKioskStation ? "Hoàn tất / Người tiếp theo" : "Làm mới phiên"}
                </LibIuhButton>
              ) : null}
            </LibIuhStack>
          }
        />
      </LibIuhBox>
<LibIuhPageBody>
      {isKioskStation && (
        <LibIuhPaper variant="outlined" sx={{ mb: 2, px: 1.5, borderRadius: 2 }}>
          <LibIuhTabs
            value={kioskTab}
            onChange={(_, v) => setKioskTab(v as 0 | 1 | 2)}
            aria-label="Trạm tự mượn sách"
          >
            <LibIuhTab label="Trang chủ xu hướng" />
            <LibIuhTab label="Tự mượn sách" />
            <LibIuhTab label="Trợ lý AI Độc giả" />
          </LibIuhTabs>
        </LibIuhPaper>
      )}

      {isKioskStation && kioskTab === 0 ? (
        <KioskTrendingHome
          onStartBorrow={() => setKioskTab(1)}
          onOpenChatbot={() => setKioskTab(2)}
        />
      ) : isKioskStation && kioskTab === 2 ? (
        <KioskPatronChatbot resetToken={chatResetToken} />
      ) : (
<PresenceWrapper>

      {/* 3-Step Wizard Navigation */}
      <LibIuhBox sx={boxPxSx}>
        <LibIuhPaper
          variant="outlined"
          sx={paperOutlinedPBorderRadiusSx}
        >
          <Stepper
            activeStep={slipSuccess ? 3 : currentStep}
            alternativeLabel
            sx={stepperAppearanceSx}
          >
            {[
              { label: "Xác minh độc giả", disabled: false, reason: "" },
              {
                label: "Quét mã vạch sách",
                disabled: !patronId || !canBorrow,
                reason: !patronId
                  ? "Cần xác minh độc giả trước"
                  : !canBorrow
                    ? overdueCount > 0
                      ? "Độc giả đang có sách quá hạn — cần trả trước"
                      : "Độc giả đã hết lượt mượn"
                    : "",
              },
              {
                label: "Xác nhận & Hoàn tất",
                disabled: !patronId || cartItems.length === 0,
                reason: !patronId
                  ? "Cần xác minh độc giả trước"
                  : cartItems.length === 0
                    ? "Chưa có sách nào trong giỏ"
                    : "",
              },
            ].map((stepItem, idx) => (
              <Step key={idx} completed={idx < currentStep || !!slipSuccess}>
                <span title={stepItem.disabled ? stepItem.reason : undefined}>
                  <StepButton
                    onClick={() => setCurrentStep(idx)}
                    disabled={stepItem.disabled}
                  >
                    <StepLabel>{stepItem.label}</StepLabel>
                  </StepButton>
                </span>
              </Step>
            ))}
          </Stepper>
        </LibIuhPaper>
      </LibIuhBox>

      {/* Global Notice / Error Alert */}
      {error ? (
        <Slide direction="down" in={!!error} timeout={250}>
          <LibIuhAlert
            severity={getAlertSeverity(error)}
            onClose={() => setError("")}
            action={
              error.includes("chưa vào thư viện") ? (
                <LibIuhButton
                  color="inherit"
                  size="small"
                  variant="outlined"
                  disabled={checkingIn}
                  onClick={handleManualPresenceCheckIn}
                  sx={buttonOutlinedTextTransformFontWeightSx}
                >
                  {checkingIn ? "Đang xác nhận..." : "Xác nhận có mặt tại quầy"}
                </LibIuhButton>
              ) : undefined
            }
            sx={{ animation: `${slideInRight} 0.25s ease-out`, borderRadius: "4px", alignItems: "center" }}
          >
            <LibIuhAlertTitle>{getAlertTitle(error)}</LibIuhAlertTitle>
            {error}
          </LibIuhAlert>
        </Slide>
      ) : null}

      {/* STEP 1: XÁC MINH ĐỘC GIẢ (Verify Patron) */}
      {currentStep === 0 && !slipSuccess && (
        <BorrowStepPatron
          faceOnly={isKioskStation}
          patronCode={patronCode}
          setPatronCode={setPatronCode}
          patronId={patronId}
          patronName={patronName}
          activeCount={activeCount}
          overdueCount={overdueCount}
          borrowConfig={borrowConfig}
          remaining={remaining}
          canBorrow={canBorrow}
          faceVerifyDisabled={faceVerifyDisabled}
          handleLookupAndOpenCamera={handleLookupAndOpenCamera}
          startWebcam={startWebcam}
          stopWebcam={stopCamera}
          handleFaceVerify={handleFaceVerify}
          setOverdueGuideOpen={setOverdueGuideOpen}
          setCurrentStep={setCurrentStep}
          videoRef={videoRef}
          cameraStarted={cameraStarted}
          cameraLoading={cameraLoading}
          cameraReady={cameraReady}
          cameraError={cameraError}
          faceScanning={faceScanning}
        />
      )}

      {/* STEP 2: QUÉT MÃ VẠCH SÁCH (Scan Books) */}
      {currentStep === 1 && !slipSuccess && (
        <BorrowStepScanBooks
          manualIsbn={manualIsbn}
          setManualIsbn={setManualIsbn}
          isLookingUpBook={isLookingUpBook}
          cartItems={cartItems}
          remaining={remaining}
          handleAddBookToCart={handleAddBookToCart}
          handleRemoveFromCart={handleRemoveFromCart}
          setWebcamScannerOpen={setWebcamScannerOpen}
          setIpScannerOpen={setIpScannerOpen}
          borrowCamUrl={borrowCamUrl}
          setCurrentStep={setCurrentStep}
          patronCode={patronCode}
        />
      )}

      {/* STEP 3: XÁC NHẬN & HOÀN TẤT (Confirm) */}
      {currentStep === 2 && !slipSuccess && (
        <BorrowStepConfirm
          patronName={patronName}
          patronCode={patronCode}
          borrowDateStr={borrowDateStr}
          dueDateStr={dueDateStr}
          cartItems={cartItems}
          creatingSlip={creatingSlip}
          handleConfirmBorrowSlip={handleConfirmBorrowSlip}
          setCurrentStep={setCurrentStep}
          finePerDay={borrowConfig?.fine?.fine_per_day}
          fineBrackets={borrowConfig?.fine?.fine_brackets}
          maxBorrowDays={borrowConfig?.max_borrow_days}
        />
      )}

      {/* SUCCESS SCREEN */}
      {slipSuccess && (
        <BorrowStepSuccess
          slipSuccess={slipSuccess}
          patronName={patronName}
          patronCode={patronCode}
          dueDateStr={dueDateStr}
          handleClearSession={handleClearSession}
          onPrintReceipt={() => setReceiptOpen(true)}
        />
      )}

      <BorrowSlipReceipt
        open={receiptOpen}
        patronName={patronName}
        patronCode={patronCode}
        borrowDateStr={borrowDateStr}
        dueDateStr={dueDateStr}
        items={slipReceiptItems}
        onClose={() => setReceiptOpen(false)}
      />

      {/* Camera Barcode Scanner Dialogs */}
      <BorrowScannerDialog
        open={webcamScannerOpen}
        patronId={patronId || ""}
        maxItems={Math.max(remaining, 0)}
        initialItems={cartItems}
        onClose={() => setWebcamScannerOpen(false)}
        onSuccess={(result) => {
          setWebcamScannerOpen(false);
          setCartItems([]);
          setSlipReceiptItems(result.items);
          setReceiptOpen(true);
          if (patronCode.trim()) {
            api.getActiveBorrowsByStudentCode(patronCode.trim()).then((data) => {
              setActiveCount(data.total);
              setOverdueCount(data.overdue_count);
            }).catch(() => {});
          }
          setSlipSuccess({ message: result.message, count: result.count });
        }}
      />

      {borrowCamUrl && (
        <BorrowIPCameraDialog
          open={ipScannerOpen}
          patronId={patronId || ""}
          patronName={patronName}
          maxItems={Math.max(remaining, 0)}
          initialItems={cartItems}
          cameraUrl={borrowCamUrl}
          onClose={() => setIpScannerOpen(false)}
        onSuccess={(result) => {
          setIpScannerOpen(false);
          setCartItems([]);
          setSlipReceiptItems(result.items);
          setReceiptOpen(true);
          if (patronCode.trim()) {
              api.getActiveBorrowsByStudentCode(patronCode.trim()).then((data) => {
                setActiveCount(data.total);
                setOverdueCount(data.overdue_count);
              }).catch(() => {});
            }
            setSlipSuccess({ message: result.message, count: result.count });
          }}
        />
      )}

      <LibIuhOverdueGuideModal
        open={overdueGuideOpen}
        onClose={() => setOverdueGuideOpen(false)}
      />
</PresenceWrapper>
      )}
    </LibIuhPageBody>
</LibIuhStack>
  );
}
