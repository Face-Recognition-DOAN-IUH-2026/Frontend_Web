"use client";


import { LibIuhAlert, LibIuhBox, LibIuhCircularProgress, LibIuhStack, LibIuhTypography } from "@/shared/primitives";
import { useCallback, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "@mui/material";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import FaceRetouchingNaturalOutlinedIcon from "@mui/icons-material/FaceRetouchingNaturalOutlined";
import { useAuth } from "@/lib/auth-context";
import api, { getErrorMessage } from "@/lib/api-client";
import Link from "next/link";
import {
  LoginBrandHero,
  LoginFormPassword,
  LoginFormFace,
  ForgotPasswordDialog,
  ForcePasswordChangeDialog,
} from "./_components";

const boxLayoutSx = {
  minHeight: "100vh",
  display: "grid",
  gridTemplateColumns: { xs: "1fr", md: "1fr 1fr", lg: "55% 45%" },
} as const;
const boxLayoutSx2 = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  p: { xs: 3, sm: 4, md: 5 },
  bgcolor: "background.default",
  minHeight: "100vh",
} as const;
const boxLayoutSx3 = { display: { xs: "flex", md: "none" }, alignItems: "center", justifyContent: "center", mb: 4 } as const;
const boxHeightWidthSx = { height: 44, width: "auto", objectFit: "contain" } as const;
const boxWidthMaxWidthSx = { width: "100%", maxWidth: 420 } as const;
const boxMbSx = { mb: 3.5 } as const;
const typographyH4FontWeightMbSx = { fontWeight: 700, mb: 0.5, fontFamily: "Wix Madefor Display, sans-serif" } as const;
const typographyFontSizeSx = { fontSize: "0.95rem" } as const;
const boxDisplayBgcolorSx = {
  display: "flex",
  bgcolor: "action.hover",
  borderRadius: 1,
  p: 0.5,
  mb: 3,
  border: "1px solid",
  borderColor: "divider",
} as const;
const lockOutlinedIconFontSizeSx = { fontSize: 17 } as const;
const alertMbBorderRadiusSx = { mb: 2.5, borderRadius: 2 } as const;
const boxMtPtSx = { mt: 3.5, pt: 2.5, borderTop: "1px solid", borderColor: "divider", textAlign: "center" } as const;
const typographyCaptionDisplayMtSx = { display: "block", mt: 0.5 } as const;
const typographyCaptionDisplayTextAlignSx = { display: "block", textAlign: "center", mt: 3 } as const;

type LoginMode = "password" | "face";

export default function LoginPage() {
  const theme = useTheme();
  const { login, setAuthFromToken } = useAuth();
  const router = useRouter();

  const [mode, setMode] = useState<LoginMode>("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forcePasswordChange, setForcePasswordChange] = useState(false);
  const [submittedPassword, setSubmittedPassword] = useState("");

  const faceFailCountRef = useRef(0);

  const resolveLandingPage = useCallback(async (): Promise<string> => {
    try {
      const search = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
      const redirectParam = search?.get("redirect");
      const safeRedirect =
        redirectParam && redirectParam.startsWith("/") && !redirectParam.startsWith("//")
          ? redirectParam
          : null;

      const perms = await api.getMyPermissions();
      const pages = Array.isArray(perms?.allowedPages) ? perms.allowedPages : [];
      const role = String(perms?.role || "").toLowerCase();
      if (role === "patron") {
        return "/patron-enroll";
      }
      if (perms?.dashboardMode === "kiosk_borrow" && pages.includes("/kiosk-borrow")) {
        return "/kiosk-borrow";
      }
      if (perms?.dashboardMode === "kiosk_borrow" && pages.includes("/borrow")) {
        return "/borrow";
      }
      if (perms?.landingPage && pages.includes(perms.landingPage)) {
        return perms.landingPage;
      }
      const effectiveRedirect = safeRedirect === "/patron-enroll" ? null : safeRedirect;
      if (effectiveRedirect && pages.some((p: string) => effectiveRedirect === p || effectiveRedirect.startsWith(`${p}/`))) {
        return effectiveRedirect;
      }
      if (pages.includes("/dashboard")) return "/dashboard";
      if (pages.length > 0) return pages[0];
      throw new Error("Tài khoản của bạn chưa được cấp quyền truy cập trang nào trên Web. Vui lòng liên hệ Quản trị viên.");
    } catch (err: any) {
      if (err?.message?.includes("chưa được cấp quyền")) {
        throw err;
      }
      return "/dashboard";
    }
  }, []);

  const handlePasswordSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      const res = await login(email, password);
      if (res?.require_password_change) {
        setSubmittedPassword(password);
        setForcePasswordChange(true);
        return;
      }
      const target = await resolveLandingPage();
      window.location.href = target;
    } catch (err: any) {
      setError(getErrorMessage(err) || "Đăng nhập thất bại.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleFaceLogin = useCallback(async (file: File) => {
    setError("");
    setIsLoading(true);
    try {
      const res = await api.faceLogin(file);
      if (!res.access_token) throw new Error("Backend did not return access_token");
      const payload = JSON.parse(atob(res.access_token.split(".")[1]));
      const userEmail = payload?.email || "";
      const role = ((payload?.roles as string[])?.[0]) || "user";
      setAuthFromToken(res.access_token, res.refresh_token, userEmail, role);
      const target = await resolveLandingPage();
      setSuccess(true);
      setIsLoading(false);
      faceFailCountRef.current = 0;
      setTimeout(() => {
        window.location.href = target;
      }, 500);
    } catch (err: any) {
      const msg = getErrorMessage(err) || "Đăng nhập thất bại.";
      setError(msg);
      setIsLoading(false);
      const newCount = faceFailCountRef.current + 1;
      faceFailCountRef.current = newCount;
      if (newCount >= 2) {
        setMode("password");
        faceFailCountRef.current = 0;
        setError(`${msg} Chuyển sang đăng nhập bằng mật khẩu.`);
      }
      throw err;
    }
  }, [setAuthFromToken]);

  const switchMode = (newMode: LoginMode) => {
    setMode(newMode);
    setError("");
    faceFailCountRef.current = 0;
  };

  return (
    <>
      <LibIuhBox
        sx={boxLayoutSx}
      >
        {/* Left Hero Panel */}
        <LoginBrandHero />

        {/* Right Form Panel */}
        <LibIuhBox
          sx={boxLayoutSx2}
        >
          {/* Mobile-only logo */}
          <LibIuhBox sx={boxLayoutSx3}>
            <LibIuhBox
              component="img"
              src={theme.palette.mode === "dark" ? "/logo-white.png" : "/logo.png"}
              alt="IUH Logo"
              sx={boxHeightWidthSx}
            />
          </LibIuhBox>

          <LibIuhBox sx={boxWidthMaxWidthSx}>
            {/* Header */}
            <LibIuhBox sx={boxMbSx}>
              <LibIuhTypography variant="h4" sx={typographyH4FontWeightMbSx}>
                Đăng nhập
              </LibIuhTypography>
              <LibIuhTypography color="text.secondary" sx={typographyFontSizeSx}>
                Chào mừng trở lại! Vui lòng đăng nhập để tiếp tục.
              </LibIuhTypography>
            </LibIuhBox>

            {/* Mode Tabs */}
            <LibIuhBox
              sx={boxDisplayBgcolorSx}
            >
              {(["password", "face"] as LoginMode[]).map((m) => (
                <LibIuhBox
                  key={m}
                  onClick={() => switchMode(m)}
                  sx={{
                    flex: 1,
                    py: 1.1,
                    borderRadius: 2,
                    textAlign: "center",
                    cursor: "pointer",
                    fontWeight: 600,
                    fontSize: "0.875rem",
                    transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 0.75,
                    ...(mode === m
                      ? {
                          bgcolor: "background.paper",
                          color: "primary.main",
                          boxShadow: "0 2px 8px rgba(48, 79, 254, 0.12)",
                        }
                      : {
                          color: "text.secondary",
                          "&:hover": { color: "text.primary" },
                        }),
                  }}
                >
                  {m === "password" ? (
                    <>
                      <LockOutlinedIcon sx={lockOutlinedIconFontSizeSx} />
                      Mật khẩu
                    </>
                  ) : (
                    <>
                      <FaceRetouchingNaturalOutlinedIcon sx={lockOutlinedIconFontSizeSx} />
                      Khuôn mặt AI
                    </>
                  )}
                </LibIuhBox>
              ))}
            </LibIuhBox>

            {/* Error Alert */}
            {error && <LibIuhAlert severity="error" sx={alertMbBorderRadiusSx}>{error}</LibIuhAlert>}

            {/* Success */}
            {success && (
              <LibIuhAlert icon={<CheckCircleOutlineOutlinedIcon />} severity="success" sx={alertMbBorderRadiusSx}>
                Đăng nhập thành công. Đang chuyển hướng...
              </LibIuhAlert>
            )}

            {/* Render Forms */}
            {mode === "password" ? (
              <LoginFormPassword
                email={email}
                setEmail={setEmail}
                password={password}
                setPassword={setPassword}
                showPassword={showPassword}
                setShowPassword={setShowPassword}
                onSubmit={handlePasswordSubmit}
                onForgotClick={() => setForgotOpen(true)}
                isLoading={isLoading}
              />
            ) : (
              <LoginFormFace
                onFaceLogin={handleFaceLogin}
                isLoading={isLoading}
                onSwitchToPassword={(prefillEmail) => {
                  if (prefillEmail) setEmail(prefillEmail);
                  setMode("password");
                }}
                setError={setError}
              />
            )}

            {/* Patron Notice */}
            <LibIuhBox sx={boxMtPtSx}>
              <LibIuhTypography variant="body2" color="text.secondary">
                Tài khoản độc giả do Thư viện cấp theo mã sinh viên.
              </LibIuhTypography>
              <LibIuhTypography variant="caption" color="text.disabled" sx={typographyCaptionDisplayMtSx}>
                Độc giả mới vui lòng liên hệ quầy dịch vụ thư viện để kích hoạt thẻ.
              </LibIuhTypography>
            </LibIuhBox>

            {/* Footer */}
            <LibIuhTypography variant="caption" color="text.disabled" sx={typographyCaptionDisplayTextAlignSx}>
              © {new Date().getFullYear()} Thư Viện IUH — Hệ thống Quản lý Thư viện Thông minh
            </LibIuhTypography>
          </LibIuhBox>
        </LibIuhBox>
      </LibIuhBox>

      {/* Forgot Password Dialog */}
      <ForgotPasswordDialog
        open={forgotOpen}
        onClose={() => setForgotOpen(false)}
      />

      {/* Force Password Change Dialog on First Login */}
      <ForcePasswordChangeDialog
        open={forcePasswordChange}
        initialOldPassword={submittedPassword}
        onSuccess={async () => {
          try {
            const target = await resolveLandingPage();
            window.location.href = target;
          } catch (err: any) {
            setForcePasswordChange(false);
            setError(getErrorMessage(err) || "Tài khoản chưa được cấp quyền truy cập Web.");
          }
        }}
      />
    </>
  );
}
