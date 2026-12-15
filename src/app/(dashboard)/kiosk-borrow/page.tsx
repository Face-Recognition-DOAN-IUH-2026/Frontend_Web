"use client";
import type { BorrowCartItem, PatronTrustAssessment, SlipReceiptItem } from "@/interface/Iborrow";
import PatronTrustMeter from "@/app/(dashboard)/_components/PatronTrustMeter";
import LibIuhPageBody from "@/shared/LibIuhPageBody";
import {
  LibIuhAlert,
  LibIuhAlertTitle,
  LibIuhBox,
  LibIuhButton,
  LibIuhPaper,
  LibIuhSlide as Slide,
  LibIuhStack,
  LibIuhStep as Step,
  LibIuhStepButton as StepButton,
  LibIuhStepLabel as StepLabel,
  LibIuhStepper as Stepper,
  LibIuhTab,
  LibIuhTabs,
} from "@/shared/primitives";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import BorrowIcon from "@mui/icons-material/AssignmentIndOutlined";
import RefreshIcon from "@mui/icons-material/RefreshOutlined";

import BorrowScannerDialog from "@/app/(dashboard)/_components/BorrowScannerDialog";
import BorrowIPCameraDialog from "@/app/(dashboard)/_components/BorrowIPCameraDialog";
import LibIuhOverdueGuideModal from "@/shared/LibIuhOverdueGuideModal";
import api, { getErrorMessage } from "@/lib/api-client";
import { useTaskSSE } from "@/lib/hooks/useTaskSSE";
import { useToast } from "@/lib/toast-context";
import { slideInRight } from "@/lib/animations";
import { staggerSx } from "@/lib/useStaggeredAnimation";
import { getAlertSeverity, getAlertTitle } from "@/lib/alert-utils";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import {
  BorrowStepPatron,
  BorrowStepScanBooks,
  BorrowStepConfirm,
  BorrowStepSuccess,
  BorrowSlipReceipt,
  KioskTrendingHome,
  KioskPatronChatbot,
} from "@/app/(dashboard)/_components/borrow";
import {
  NON_PATRON_FACE_MESSAGE,
  pickPatronMatch,
} from "@/app/(dashboard)/_components/borrow/patron-match";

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

export default function KioskBorrowPage() {
  const [kioskTab, setKioskTab] = useState<0 | 1 | 2>(0);
  const [chatResetToken, setChatResetToken] = useState(0);
  const { toast } = useToast();

  const showNotice = useCallback(
    (type: "success" | "warning" | "error" | "info", msg: string) => {
      toast(msg, type);
    },
    [toast],
  );

  const [currentStep, setCurrentStep] = useState<number>(0);

  // Patron state
  const [patronCode, setPatronCode] = useState("");
  const [patronId, setPatronId] = useState<string | null>(null);
  const [patronName, setPatronName] = useState("");
  const [activeCount, setActiveCount] = useState(0);
  const [overdueCount, setOverdueCount] = useState(0);
  const [trustAssessment, setTrustAssessment] = useState<PatronTrustAssessment | null>(null);
  const [error, setError] = useState("");

  // Cart / Scanned books state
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
  const [borrowConfig, setBorrowConfig] = useState<{
    max_borrow_books: number;
    max_borrow_days?: number;
    fine?: any;
  }>({ max_borrow_books: 3 });

  const borrowCamUrl = useMemo(() => {
    const raw = process.env.NEXT_PUBLIC_BORROW_CAM_URL;
    if (!raw) return null;
    return `/api/camera/proxy?url=${encodeURIComponent(raw)}`;
  }, []);

  useEffect(() => {
    api.getBorrowConfig().then(setBorrowConfig).catch(() => {});
  }, []);

  const effectiveMaxBooks = trustAssessment ? trustAssessment.recommended_max_books : borrowConfig.max_borrow_books;
  const remaining = effectiveMaxBooks - activeCount;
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

  // Handle SSE result for face identification (1:N patron-only)
  useEffect(() => {
    if (sseState.status === "SUCCESS") {
      const taskResult = sseState.result;
      const loadPatronBorrows = (code: string) => {
        api
          .getActiveBorrowsByStudentCode(code)
          .then((data) => {
            stopCamera();
            setPatronCode(code);
            setPatron(code, data.patron.id, data.patron.full_name || data.patron.student_code);
            setActiveCount(data.total);
            setOverdueCount(data.overdue_count);
            setTrustAssessment(data.trust_assessment || null);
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

      const picked = pickPatronMatch(taskResult);
      if (picked.status === "not_found") {
        setError("Không nhận diện được khuôn mặt độc giả phù hợp. Vui lòng thử lại.");
        setFaceScanning(false);
        return;
      }
      if (picked.status === "non_patron") {
        setError(NON_PATRON_FACE_MESSAGE);
        setFaceScanning(false);
        return;
      }

      api
        .lookupPatron(picked.studentCode)
        .then((lookup) => {
          if (!lookup.exists || !lookup.patron) {
            setError(`Không tìm thấy hồ sơ độc giả trong hệ thống (${picked.studentCode}).`);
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
          loadPatronBorrows(lookup.patron.student_code || picked.studentCode);
        })
        .catch((err: any) => {
          setError(getErrorMessage(err) || "Không thể kiểm tra trạng thái thẻ độc giả");
          setFaceScanning(false);
        });
    } else if (
      sseState.status === "FAILURE" ||
      sseState.status === "ERROR" ||
      sseState.status === "TIMEOUT"
    ) {
      setError(sseState.error || "Xác minh thất bại");
      setFaceScanning(false);
    }
  }, [sseState.status, sseState.result, sseState.error, stopCamera, setPatron, showNotice]);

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
      if (!ctx) {
        setError("Canvas context error");
        setFaceScanning(false);
        return;
      }
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => {
            if (b) resolve(b);
            else reject(new Error("toBlob failed"));
          },
          "image/jpeg",
          0.85,
        );
      });
      const file = new File([blob], "capture.jpg", { type: "image/jpeg" });

      const identifyResult = await api.identifyFace(file, true, "patron");
      startSSE(identifyResult.job_id);
    } catch (err) {
      setError(getErrorMessage(err) || "Lỗi xác minh khuôn mặt");
      setFaceScanning(false);
    }
  }, [startSSE]);

  const handleClearSession = useCallback(() => {
    setPatronId(null);
    setPatronName("");
    setActiveCount(0);
    setOverdueCount(0);
    setTrustAssessment(null);
    setPatronCode("");
    setCartItems([]);
    setSlipSuccess(null);
    setSlipReceiptItems([]);
    setReceiptOpen(false);
    setCurrentStep(0);
    setError("");
    stopCamera();
  }, [stopCamera]);

  const handleAddBookToCart = useCallback(
    async (barcodeOrIsbn: string) => {
      const raw = barcodeOrIsbn.trim();
      if (!raw) return;
      if (!patronId) {
        setError("Vui lòng xác minh khuôn mặt độc giả trước khi quét sách.");
        return;
      }
      const normRaw = raw.replace(/[-\s]/g, "").toLowerCase();
      if (
        cartItems.some((item) => {
          const bNorm = item.barcode.replace(/[-\s]/g, "").toLowerCase();
          const cNorm = (item.copy_barcode || "").replace(/[-\s]/g, "").toLowerCase();
          const iNorm = (item.isbn || "").replace(/[-\s]/g, "").toLowerCase();
          return bNorm === normRaw || cNorm === normRaw || iNorm === normRaw;
        })
      ) {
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
        if (result.trust_assessment) {
          setTrustAssessment(result.trust_assessment);
        }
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
    },
    [patronId, cartItems, remaining, showNotice],
  );

  const handleRemoveFromCart = (barcode: string) => {
    setCartItems((prev) => prev.filter((item) => item.barcode !== barcode));
  };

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
          })),
        );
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
          title="Trạm tự mượn sách"
          subtitle={
            patronId
              ? `Đang phục vụ: ${patronName} (${patronCode}) — Đang mượn ${activeCount}/${borrowConfig.max_borrow_books} sách`
              : "Khám phá sách xu hướng, quét khuôn mặt tự mượn và hỏi đáp AI"
          }
          icon={BorrowIcon}
          actions={
            <LibIuhStack direction="row" spacing={1}>
              <LibIuhButton
                variant="outlined"
                size="small"
                startIcon={<RefreshIcon />}
                onClick={() => {
                  handleClearSession();
                  setChatResetToken((t) => t + 1);
                  setKioskTab(0);
                }}
                sx={buttonOutlinedBorderRadiusBorderColorSx}
              >
                Hoàn tất / Người tiếp theo
              </LibIuhButton>
            </LibIuhStack>
          }
        />
      </LibIuhBox>
      <LibIuhPageBody>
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

        {kioskTab === 0 ? (
          <KioskTrendingHome
            onStartBorrow={() => setKioskTab(1)}
            onOpenChatbot={() => setKioskTab(2)}
          />
        ) : kioskTab === 2 ? (
          <KioskPatronChatbot resetToken={chatResetToken} />
        ) : (
          <>
            <LibIuhBox sx={boxPxSx}>
              <LibIuhPaper variant="outlined" sx={paperOutlinedPBorderRadiusSx}>
                <Stepper
                  activeStep={slipSuccess ? 3 : currentStep}
                  alternativeLabel
                  sx={stepperAppearanceSx}
                >
                  {[
                    { label: "Quét khuôn mặt độc giả", disabled: false, reason: "" },
                    {
                      label: "Quét mã vạch sách",
                      disabled: !patronId || !canBorrow,
                      reason: !patronId
                        ? "Cần xác minh khuôn mặt trước"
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
                        ? "Cần xác minh khuôn mặt trước"
                        : cartItems.length === 0
                          ? "Chưa có sách nào trong giỏ"
                          : "",
                    },
                  ].map((stepItem, idx) => (
                    <Step key={idx} completed={idx < currentStep || !!slipSuccess}>
                      <span title={stepItem.disabled ? stepItem.reason : undefined}>
                        <StepButton onClick={() => setCurrentStep(idx)} disabled={stepItem.disabled}>
                          <StepLabel>{stepItem.label}</StepLabel>
                        </StepButton>
                      </span>
                    </Step>
                  ))}
                </Stepper>
              </LibIuhPaper>
            </LibIuhBox>

            {error ? (
              <Slide direction="down" in={!!error} timeout={250}>
                <LibIuhAlert
                  severity={getAlertSeverity(error)}
                  onClose={() => setError("")}
                  sx={{
                    animation: `${slideInRight} 0.25s ease-out`,
                    borderRadius: "4px",
                    alignItems: "center",
                  }}
                >
                  <LibIuhAlertTitle>{getAlertTitle(error)}</LibIuhAlertTitle>
                  {error}
                </LibIuhAlert>
              </Slide>
            ) : null}

            {patronId && trustAssessment && !slipSuccess && (
              <PatronTrustMeter assessment={trustAssessment} compact />
            )}

            {currentStep === 0 && !slipSuccess && (
              <BorrowStepPatron
                faceOnly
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
                handleLookupAndOpenCamera={startWebcam}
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

            {slipSuccess && (
              <BorrowStepSuccess
                slipSuccess={slipSuccess}
                patronName={patronName}
                patronCode={patronCode}
                dueDateStr={dueDateStr}
                handleClearSession={handleClearSession}
                onPrintReceipt={() => setReceiptOpen(true)}
                hideSecondaryActions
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
                if (patronCode.trim()) {
                  api
                    .getActiveBorrowsByStudentCode(patronCode.trim())
                    .then((data) => {
                      setActiveCount(data.total);
                      setOverdueCount(data.overdue_count);
                    })
                    .catch(() => {});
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
                  if (patronCode.trim()) {
                    api
                      .getActiveBorrowsByStudentCode(patronCode.trim())
                      .then((data) => {
                        setActiveCount(data.total);
                        setOverdueCount(data.overdue_count);
                      })
                      .catch(() => {});
                  }
                  setSlipSuccess({ message: result.message, count: result.count });
                }}
              />
            )}

            <LibIuhOverdueGuideModal
              open={overdueGuideOpen}
              onClose={() => setOverdueGuideOpen(false)}
            />
          </>
        )}
      </LibIuhPageBody>
    </LibIuhStack>
  );
}
