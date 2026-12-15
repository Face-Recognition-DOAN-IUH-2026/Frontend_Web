"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import FaceRetouchingNaturalOutlinedIcon from "@mui/icons-material/FaceRetouchingNaturalOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import ErrorOutlineOutlinedIcon from "@mui/icons-material/ErrorOutlineOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import RestartAltOutlinedIcon from "@mui/icons-material/RestartAltOutlined";
import api, { getErrorMessage } from "@/lib/api-client";
import { useAuth } from "@/lib/auth-context";
import { buildAngleErrorMessage, extractFailedAngles, mapEnrollError } from "@/lib/face-enroll-errors";
import { useTaskSSE } from "@/lib/hooks/useTaskSSE";
import { useToast } from "@/lib/toast-context";
import LibIuhMultiAngleCapture, { type CaptureAngle } from "@/shared/LibIuhMultiAngleCapture";
import LibIuhLoadingOverlay from "@/shared/LibIuhLoadingOverlay";
import {
  LibIuhAlert,
  LibIuhAvatar,
  LibIuhBox,
  LibIuhButton,
  LibIuhCheckbox,
  LibIuhChip,
  LibIuhCircularProgress,
  LibIuhFormControlLabel,
  LibIuhPaper,
  LibIuhStack,
  LibIuhTypography,
} from "@/shared/primitives";

export default function PatronEnrollPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading: authLoading, logout } = useAuth();
  const { toast } = useToast();
  const { state: sseState, start: startSSE, reset: resetSSE } = useTaskSSE();

  const [consent, setConsent] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<Record<string, any> | null>(null);
  const [error, setError] = useState("");
  const isLoggingOutRef = useRef(false);

  useEffect(() => {
    if (!authLoading && !isAuthenticated && !isLoggingOutRef.current) {
      router.replace("/login?redirect=/patron-enroll");
    }
  }, [authLoading, isAuthenticated, router]);

  useEffect(() => {
    if (sseState.status === "SUCCESS") {
      const inner = (sseState.result as Record<string, any> | null)?.result ?? sseState.result;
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
      resetSSE();
    } else if (sseState.status === "FAILURE" || sseState.status === "ERROR" || sseState.status === "TIMEOUT") {
      const msg = sseState.error || "Không thể xử lý đăng ký khuôn mặt. Vui lòng thử lại.";
      setError(msg);
      toast.error(msg);
      setResult({ status: "error", error: msg });
      setIsSubmitting(false);
      resetSSE();
    }
  }, [sseState.status, sseState.result, sseState.error, toast, resetSSE]);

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
        startSSE(data.job_id);
      } catch (err: any) {
        const msg = getErrorMessage(err) || "Không thể gửi ảnh đăng ký. Vui lòng thử lại.";
        setError(msg);
        toast.error(msg);
        setIsSubmitting(false);
      }
    },
    [consent, startSSE, toast],
  );

  const handleReset = () => {
    setResult(null);
    setError("");
    resetSSE();
  };

  if (authLoading || !isAuthenticated) {
    return (
      <LibIuhBox sx={{ minHeight: "100vh", display: "grid", placeItems: "center", bgcolor: "background.default" }}>
        <LibIuhCircularProgress />
      </LibIuhBox>
    );
  }

  const isSuccess = result && result.status !== "error" && !result.error;

  return (
    <LibIuhBox
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        px: { xs: 1.5, sm: 3 },
        py: { xs: 2, sm: 3 },
      }}
    >
      <LibIuhLoadingOverlay loading={isSubmitting} message="Đang xử lý ảnh khuôn mặt 4 góc..." />

      <LibIuhStack spacing={2} sx={{ maxWidth: 680, mx: "auto" }}>
        {/* Header tài khoản độc giả */}
        <LibIuhPaper variant="outlined" sx={{ p: { xs: 1.5, sm: 2 }, borderRadius: 2.5 }}>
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
                <LibIuhStack direction="row" spacing={1} sx={{ alignItems: "center", flexWrap: "wrap" }}>
                  <LibIuhTypography variant="subtitle1" sx={{ fontWeight: 800 }} noWrap>
                    {user?.full_name || "Độc giả thư viện"}
                  </LibIuhTypography>
                  <LibIuhChip size="small" color="primary" label="Độc giả" />
                </LibIuhStack>
                <LibIuhTypography variant="body2" color="text.secondary" noWrap>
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
        <LibIuhPaper variant="outlined" sx={{ p: { xs: 2, sm: 2.5 }, borderRadius: 2.5 }}>
          <LibIuhStack spacing={1.5}>
            <LibIuhStack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <FaceRetouchingNaturalOutlinedIcon color="primary" />
              <LibIuhTypography variant="h6" sx={{ fontWeight: 800 }}>
                Tự đăng ký khuôn mặt
              </LibIuhTypography>
            </LibIuhStack>
            <LibIuhTypography variant="body2" color="text.secondary">
              Chụp đủ 4 góc khuôn mặt (Nhìn thẳng, Quay phải, Quay trái, Cúi xuống) nơi đủ sáng để sử dụng tại trạm tự mượn và cổng thư viện.
            </LibIuhTypography>
            <LibIuhFormControlLabel
              control={
                <LibIuhCheckbox
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                />
              }
              label="Tôi đồng ý cung cấp ảnh khuôn mặt để xác thực định danh tại Thư viện IUH."
            />
          </LibIuhStack>
        </LibIuhPaper>

        {error ? (
          <LibIuhAlert icon={<ErrorOutlineOutlinedIcon />} severity="error">
            {error}
          </LibIuhAlert>
        ) : null}

        {result ? (
          <LibIuhPaper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2.5 }}>
            <LibIuhStack spacing={2} sx={{ alignItems: "center", textAlign: "center" }}>
              {isSuccess ? (
                <CheckCircleOutlineOutlinedIcon color="success" sx={{ fontSize: 48 }} />
              ) : (
                <ErrorOutlineOutlinedIcon color="error" sx={{ fontSize: 48 }} />
              )}
              <LibIuhTypography variant="h6" sx={{ fontWeight: 800 }}>
                {isSuccess ? "Đăng ký khuôn mặt thành công!" : "Đăng ký chưa hoàn tất"}
              </LibIuhTypography>
              <LibIuhTypography variant="body2" color="text.secondary">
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
          <LibIuhMultiAngleCapture
            consent={consent}
            setConsent={setConsent}
            onFilesReady={handleFilesReady}
          />
        )}
      </LibIuhStack>
    </LibIuhBox>
  );
}
