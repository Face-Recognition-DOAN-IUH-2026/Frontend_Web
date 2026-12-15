"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Backdrop from "@mui/material/Backdrop";
import FaceRetouchingNaturalOutlinedIcon from "@mui/icons-material/FaceRetouchingNaturalOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import ErrorOutlineOutlinedIcon from "@mui/icons-material/ErrorOutlineOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import RestartAltOutlinedIcon from "@mui/icons-material/RestartAltOutlined";
import api, { getErrorMessage } from "@/lib/api-client";
import { useAuth } from "@/lib/auth-context";
import { buildAngleErrorMessage, extractFailedAngles, mapEnrollError } from "@/lib/face-enroll-errors";
import { useToast } from "@/lib/toast-context";
import LibIuhMultiAngleCapture, { type CaptureAngle } from "@/shared/LibIuhMultiAngleCapture";
import {
  LibIuhAlert,
  LibIuhAvatar,
  LibIuhBox,
  LibIuhButton,
  LibIuhChip,
  LibIuhCircularProgress,
  LibIuhPaper,
  LibIuhStack,
  LibIuhTypography,
} from "@/shared/primitives";

const POLL_INTERVAL_MS = 1000;
const POLL_TIMEOUT_MS = 120000;

export default function PatronEnrollPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading: authLoading, logout } = useAuth();
  const { toast } = useToast();

  const [consent, setConsent] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<Record<string, any> | null>(null);
  const [error, setError] = useState("");
  const isLoggingOutRef = useRef(false);
  const mountedRef = useRef(true);
  const pollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeJobIdRef = useRef<string | null>(null);

  const stopPolling = useCallback(() => {
    activeJobIdRef.current = null;
    if (pollTimerRef.current) {
      clearTimeout(pollTimerRef.current);
      pollTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      stopPolling();
    };
  }, [stopPolling]);

  useEffect(() => {
    if (!authLoading && !isAuthenticated && !isLoggingOutRef.current) {
      router.replace("/login?redirect=/patron-enroll");
    }
  }, [authLoading, isAuthenticated, router]);

  const pollJobResult = useCallback(
    (jobId: string) => {
      stopPolling();
      activeJobIdRef.current = jobId;
      const startedAt = Date.now();

      const tick = async () => {
        if (!mountedRef.current || activeJobIdRef.current !== jobId) return;

        if (Date.now() - startedAt > POLL_TIMEOUT_MS) {
          stopPolling();
          const msg = "Quá thời gian chờ xử lý. Vui lòng thử lại.";
          setError(msg);
          toast.error(msg);
          setResult({ status: "error", error: msg });
          setIsSubmitting(false);
          return;
        }

        try {
          const task = await api.getTaskStatus(jobId);
          if (!mountedRef.current || activeJobIdRef.current !== jobId) return;

          if (task.status === "SUCCESS") {
            stopPolling();
            const inner = (task.result as Record<string, any> | null)?.result ?? task.result;
            if (inner?.status === "error") {
              const failedAngles = extractFailedAngles(inner);
              const msg =
                failedAngles.length > 0
                  ? buildAngleErrorMessage(failedAngles, "Đăng ký khuôn mặt thất bại.")
                  : mapEnrollError(typeof inner.error === "string" ? inner.error : null, "Đăng ký khuôn mặt thất bại.");
              setError(msg);
              toast.error(msg);
            } else {
              toast.success("Đăng ký khuôn mặt thành công!");
            }
            setResult(inner || { status: "success" });
            setIsSubmitting(false);
            return;
          }

          if (task.status === "FAILURE") {
            stopPolling();
            const rawErr = (task.result as Record<string, any> | null)?.error;
            const msg = mapEnrollError(typeof rawErr === "string" ? rawErr : null, "Đăng ký khuôn mặt thất bại.");
            setError(msg);
            toast.error(msg);
            setResult({ status: "error", error: msg });
            setIsSubmitting(false);
            return;
          }
        } catch {
          // Transient network error while polling; keep retrying until timeout
        }

        if (mountedRef.current && activeJobIdRef.current === jobId) {
          pollTimerRef.current = setTimeout(tick, POLL_INTERVAL_MS);
        }
      };

      pollTimerRef.current = setTimeout(tick, POLL_INTERVAL_MS);
    },
    [stopPolling, toast],
  );

  const handleFilesReady = useCallback(
    async (files: Record<CaptureAngle, File>) => {
      if (!consent) {
        setError("Vui lòng đồng ý thu thập dữ liệu khuôn mặt trước khi đăng ký.");
        return;
      }
      setError("");
      setIsSubmitting(true);
      setResult(null);
      try {
        const data = await api.enrollBatch(files, consent);
        pollJobResult(data.job_id);
      } catch (err: any) {
        const msg = getErrorMessage(err) || "Không thể gửi ảnh đăng ký. Vui lòng thử lại.";
        setError(msg);
        toast.error(msg);
        setIsSubmitting(false);
      }
    },
    [consent, pollJobResult, toast],
  );

  const handleReset = () => {
    stopPolling();
    setResult(null);
    setError("");
    setIsSubmitting(false);
  };

  if (authLoading || !isAuthenticated) {
    return (
      <LibIuhBox sx={{ minHeight: "100vh", display: "grid", placeItems: "center", bgcolor: "background.default" }}>
        <LibIuhCircularProgress />
      </LibIuhBox>
    );
  }

  const authUser = user as (typeof user & { has_face?: boolean; student_code?: string }) | null;
  const isSuccess = result && result.status !== "error" && !result.error;
  const hasFaceRegistered = Boolean(isSuccess || authUser?.has_face);

  return (
    <LibIuhBox
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        px: { xs: 1.5, sm: 3 },
        py: { xs: 2, sm: 3 },
      }}
    >
      <Backdrop
        open={isSubmitting}
        sx={{
          zIndex: (theme) => theme.zIndex.modal + 1,
          bgcolor: "rgba(15, 23, 42, 0.55)",
          backdropFilter: "blur(4px)",
          px: 2,
        }}
      >
        <LibIuhPaper
          elevation={6}
          sx={{
            p: 3,
            borderRadius: 3,
            maxWidth: 340,
            width: "100%",
            textAlign: "center",
          }}
        >
          <LibIuhStack spacing={1.5} sx={{ alignItems: "center" }}>
            <LibIuhCircularProgress size={40} />
            <LibIuhTypography variant="subtitle1" sx={{ fontWeight: 700 }}>
              Đang xử lý ảnh khuôn mặt 4 góc...
            </LibIuhTypography>
            <LibIuhTypography variant="body2" color="text.secondary">
              Vui lòng giữ nguyên trang trong giây lát.
            </LibIuhTypography>
          </LibIuhStack>
        </LibIuhPaper>
      </Backdrop>

      <LibIuhStack spacing={2} sx={{ maxWidth: 680, mx: "auto" }}>
        {/* Header tài khoản độc giả */}
        <LibIuhPaper variant="outlined" sx={{ p: { xs: 1.5, sm: 2 }, borderRadius: 3 }}>
          <LibIuhStack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            sx={{ alignItems: { xs: "stretch", sm: "center" }, justifyContent: "space-between" }}
          >
            <LibIuhStack direction="row" spacing={1.5} sx={{ alignItems: "center", minWidth: 0 }}>
              <LibIuhAvatar sx={{ bgcolor: "primary.main", width: 44, height: 44, fontWeight: 700 }}>
                {(user?.full_name || user?.email || "U").charAt(0).toUpperCase()}
              </LibIuhAvatar>
              <LibIuhBox sx={{ minWidth: 0, flex: 1 }}>
                <LibIuhStack direction="row" spacing={0.75} sx={{ alignItems: "center", flexWrap: "wrap" }}>
                  <LibIuhTypography variant="subtitle1" sx={{ fontWeight: 800 }} noWrap>
                    {user?.full_name || "Độc giả thư viện"}
                  </LibIuhTypography>
                  <LibIuhChip size="small" color="primary" label="Độc giả" />
                  <LibIuhChip
                    size="small"
                    variant="outlined"
                    color={hasFaceRegistered ? "success" : "default"}
                    label={hasFaceRegistered ? "Đã có khuôn mặt" : "Chưa đăng ký"}
                  />
                </LibIuhStack>
                <LibIuhTypography variant="body2" color="text.secondary" noWrap>
                  {authUser?.student_code ? `MSSV: ${authUser.student_code} • ` : ""}
                  {user?.email}
                </LibIuhTypography>
              </LibIuhBox>
            </LibIuhStack>

            <LibIuhButton
              variant="outlined"
              color="inherit"
              size="small"
              startIcon={<LogoutOutlinedIcon />}
              onClick={() => {
                isLoggingOutRef.current = true;
                stopPolling();
                logout();
                router.replace("/login");
              }}
              sx={{ alignSelf: { xs: "flex-end", sm: "center" }, flexShrink: 0 }}
            >
              Đăng xuất
            </LibIuhButton>
          </LibIuhStack>
        </LibIuhPaper>

        {/* Tiêu đề & Hướng dẫn */}
        <LibIuhPaper variant="outlined" sx={{ p: { xs: 2, sm: 2.5 }, borderRadius: 3 }}>
          <LibIuhStack spacing={0.75}>
            <LibIuhStack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <FaceRetouchingNaturalOutlinedIcon color="primary" />
              <LibIuhTypography variant="h6" sx={{ fontWeight: 800 }}>
                Tự đăng ký khuôn mặt
              </LibIuhTypography>
            </LibIuhStack>
            <LibIuhTypography variant="body2" color="text.secondary">
              Chụp đủ 4 góc khuôn mặt (Nhìn thẳng, Quay phải, Quay trái, Cúi xuống) nơi đủ sáng để sử dụng tại trạm tự mượn và cổng thư viện.
            </LibIuhTypography>
          </LibIuhStack>
        </LibIuhPaper>

        {error ? (
          <LibIuhAlert icon={<ErrorOutlineOutlinedIcon />} severity="error">
            {error}
          </LibIuhAlert>
        ) : null}

        {result ? (
          <LibIuhPaper variant="outlined" sx={{ p: { xs: 2.5, sm: 3.5 }, borderRadius: 3 }}>
            <LibIuhStack spacing={2} sx={{ alignItems: "center", textAlign: "center" }}>
              {isSuccess ? (
                <CheckCircleOutlineOutlinedIcon color="success" sx={{ fontSize: 52 }} />
              ) : (
                <ErrorOutlineOutlinedIcon color="error" sx={{ fontSize: 52 }} />
              )}
              <LibIuhTypography variant="h6" sx={{ fontWeight: 800 }}>
                {isSuccess ? "Đăng ký khuôn mặt thành công!" : "Đăng ký chưa hoàn tất"}
              </LibIuhTypography>
              <LibIuhTypography variant="body2" color="text.secondary" sx={{ maxWidth: 440 }}>
                {isSuccess
                  ? "Dữ liệu khuôn mặt của bạn đã được lưu. Bạn có thể sử dụng khuôn mặt để đăng nhập hoặc mượn sách tại Kiosk."
                  : result.error || "Vui lòng chụp lại ở nơi đủ ánh sáng và không đeo khẩu trang."}
              </LibIuhTypography>
              <LibIuhButton
                variant="contained"
                startIcon={<RestartAltOutlinedIcon />}
                onClick={handleReset}
                fullWidth
                sx={{ maxWidth: 280 }}
              >
                {isSuccess ? "Cập nhật lại khuôn mặt" : "Thử lại"}
              </LibIuhButton>
            </LibIuhStack>
          </LibIuhPaper>
        ) : (
          <LibIuhPaper variant="outlined" sx={{ p: { xs: 1.5, sm: 2.5 }, borderRadius: 3 }}>
            <LibIuhMultiAngleCapture
              consent={consent}
              setConsent={setConsent}
              onFilesReady={handleFilesReady}
            />
          </LibIuhPaper>
        )}
      </LibIuhStack>
    </LibIuhBox>
  );
}
