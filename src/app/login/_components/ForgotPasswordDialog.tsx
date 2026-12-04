"use client";


import { LibIuhBox, LibIuhButton, LibIuhDialog, LibIuhDialogContent, LibIuhIconButton, LibIuhInputAdornment, LibIuhStack, LibIuhTextField, LibIuhTypography, LibIuhSemiboldText, LibIuhBoldText } from "@/shared/primitives";
import { useEffect, useState } from "react";

import CloseIcon from "@mui/icons-material/Close";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import api, { getErrorMessage } from "@/lib/api-client";
import { styled } from "@mui/material/styles";

const dialogContentPPtSx = { p: 3, pt: "20px !important" } as const;
const boxLayoutSx = { display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 } as const;
const typographyH6FontWeightFontFamilySx = { fontWeight: 700, fontFamily: "Wix Madefor Display, sans-serif" } as const;
const iconButtonColorSx = { color: "text.secondary" } as const;
const boxLayoutSx2 = { display: "flex", justifyContent: "center", alignItems: "center", mb: 3, mt: 1.5 } as const;
const boxLayoutSx3 = { display: "flex", alignItems: "center" } as const;
const boxLayoutSx4 = {
  display: "flex",
  alignItems: "center",
  gap: 1,
  p: 1.5,
  borderRadius: 2,
  mb: 2,
  bgcolor: "error.light",
  color: "error.contrastText",
} as const;
const checkCircleOutlineOutlinedIconFontSizeColorSx = { fontSize: 20, color: "error.main" } as const;
const boxTextAlignMbSx = { textAlign: "center", mb: 0.5 } as const;
const boxWidthHeightSx = {
  width: 64,
  height: 64,
  borderRadius: "50%",
  mx: "auto",
  mb: 2,
  bgcolor: "action.hover",
  display: "grid",
  placeItems: "center",
} as const;
const emailOutlinedIconFontSizeColorSx = { fontSize: 32, color: "primary.main" } as const;
const emailOutlinedIconFontSizeColorSx2 = { fontSize: 20, color: "text.secondary" } as const;
const buttonContainedPyFontWeightSx = {
  py: 1.35,
  fontWeight: 700,
  borderRadius: 1,
  boxShadow: "0 4px 14px rgba(48, 79, 254, 0.25)",
} as const;
const LibIuhButtonContainedPyFontWeight = styled(LibIuhButton)(({ theme }) => theme.unstable_sx(buttonContainedPyFontWeightSx)) as typeof LibIuhButton;
const boxTextAlignMbSx2 = { textAlign: "center", mb: 1 } as const;
const typographyBody2FontWeightMtSx = { fontWeight: 700, mt: 0.5 } as const;
const boxDisplayGapSx = { display: "flex", gap: 1.5, justifyContent: "center" } as const;
const boxLayoutSx5 = { display: "flex", justifyContent: "space-between", alignItems: "center" } as const;
const buttonTextTextTransformFontWeightSx = { textTransform: "none", fontWeight: 600, color: "text.secondary" } as const;
const LibIuhButtonTextTextTransformFontWeight = styled(LibIuhButton)(({ theme }) => theme.unstable_sx(buttonTextTextTransformFontWeightSx)) as typeof LibIuhButton;
const buttonTextTextTransformFontWeightSx2 = { textTransform: "none", fontWeight: 600 } as const;
const visibilityOffIconFontSizeSx = { fontSize: 20 } as const;
const stackAlignItemsPySx = { alignItems: "center", py: 3 } as const;
const boxWidthHeightSx2 = {
  width: 80,
  height: 80,
  borderRadius: "50%",
  bgcolor: "success.light",
  display: "grid",
  placeItems: "center",
  animation: "scaleIn 0.3s ease-out",
  "@keyframes scaleIn": {
    "0%": { transform: "scale(0)", opacity: 0 },
    "100%": { transform: "scale(1)", opacity: 1 },
  },
} as const;
const checkCircleOutlineOutlinedIconFontSizeColorSx2 = { fontSize: 48, color: "success.main" } as const;
const typographyBody2TextAlignSx = { textAlign: "center" } as const;
const buttonContainedMtPySx = { mt: 1, py: 1.5, fontWeight: 700 } as const;

interface ForgotPasswordDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function ForgotPasswordDialog({
  open,
  onClose,
}: ForgotPasswordDialogProps) {
  const [forgotStep, setForgotStep] = useState<1 | 2 | 3 | 4>(1);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotCode, setForgotCode] = useState("");
  const [forgotPassword, setForgotPassword] = useState("");
  const [forgotConfirmPassword, setForgotConfirmPassword] = useState("");
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotError, setForgotError] = useState("");
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => setResendCooldown((prev) => prev - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCooldown]);

  const handleClose = () => {
    onClose();
    setForgotStep(1);
    setForgotEmail("");
    setForgotCode("");
    setForgotPassword("");
    setForgotConfirmPassword("");
    setForgotError("");
    setShowForgotPassword(false);
  };

  const handleForgotSendCode = async () => {
    if (!forgotEmail) {
      setForgotError("Vui lòng nhập email");
      return;
    }
    setForgotLoading(true);
    setForgotError("");
    try {
      await api.forgotPassword(forgotEmail);
      setForgotStep(2);
      setResendCooldown(60);
    } catch (err: any) {
      setForgotError(getErrorMessage(err) || "Không thể gửi mã reset");
    } finally {
      setForgotLoading(false);
    }
  };

  const handleVerifyCode = async () => {
    if (!forgotCode || forgotCode.length !== 6) {
      setForgotError("Vui lòng nhập đầy đủ 6 chữ số mã xác minh");
      return;
    }
    setForgotLoading(true);
    setForgotError("");
    try {
      await api.verifyResetCode(forgotEmail, forgotCode);
      setForgotStep(3);
    } catch (err: any) {
      setForgotError(getErrorMessage(err) || "Mã xác minh không hợp lệ");
    } finally {
      setForgotLoading(false);
    }
  };

  const handleForgotReset = async () => {
    if (!forgotPassword || !forgotConfirmPassword) {
      setForgotError("Vui lòng nhập mật khẩu mới");
      return;
    }
    if (forgotPassword !== forgotConfirmPassword) {
      setForgotError("Mật khẩu mới không khớp");
      return;
    }
    if (forgotPassword.length < 6) {
      setForgotError("Mật khẩu phải ít nhất 6 ký tự");
      return;
    }
    setForgotLoading(true);
    setForgotError("");
    try {
      await api.resetPassword(forgotEmail, forgotCode, forgotPassword);
      setForgotStep(4);
      setTimeout(() => {
        handleClose();
      }, 2000);
    } catch (err: any) {
      setForgotError(getErrorMessage(err) || "Đặt lại mật khẩu thất bại");
    } finally {
      setForgotLoading(false);
    }
  };

  return (
    <LibIuhDialog
      open={open}
      onClose={handleClose}
      maxWidth="xs"
      fullWidth
      slotProps={{ paper: { sx: { borderRadius: 3.5, p: 0.5 } } }}
    >
      <LibIuhDialogContent sx={dialogContentPPtSx}>
        {/* Header */}
        <LibIuhBox sx={boxLayoutSx}>
          <LibIuhTypography variant="h6" sx={typographyH6FontWeightFontFamilySx}>
            {forgotStep === 4 ? "Thành công" : "Quên mật khẩu"}
          </LibIuhTypography>
          <LibIuhIconButton onClick={handleClose} size="small" sx={iconButtonColorSx}>
            <CloseIcon />
          </LibIuhIconButton>
        </LibIuhBox>

        {/* Step Indicator - Dot style */}
        {forgotStep < 4 && (
          <LibIuhBox sx={boxLayoutSx2}>
            {[1, 2, 3].map((s) => (
              <LibIuhBox key={s} sx={boxLayoutSx3}>
                <LibIuhBox
                  sx={{
                    width: forgotStep === s ? 32 : 10,
                    height: 8,
                    borderRadius: 1,
                    bgcolor: forgotStep >= s ? "primary.main" : "action.hover",
                    transition: "all 0.3s ease",
                  }}
                />
                {s < 3 && (
                  <LibIuhBox
                    sx={{
                      width: 24,
                      height: 2,
                      mx: 0.5,
                      bgcolor: forgotStep > s ? "primary.main" : "action.hover",
                      transition: "background-color 0.3s ease",
                    }}
                  />
                )}
              </LibIuhBox>
            ))}
          </LibIuhBox>
        )}

        {/* Error Message */}
        {forgotError && (
          <LibIuhBox
            sx={boxLayoutSx4}
          >
            <CheckCircleOutlineOutlinedIcon sx={checkCircleOutlineOutlinedIconFontSizeColorSx} />
            <LibIuhSemiboldText variant="body2">{forgotError}</LibIuhSemiboldText>
          </LibIuhBox>
        )}

        {forgotStep === 1 && (
          <LibIuhStack spacing={2.5}>
            <LibIuhBox sx={boxTextAlignMbSx}>
              <LibIuhBox
                sx={boxWidthHeightSx}
              >
                <EmailOutlinedIcon sx={emailOutlinedIconFontSizeColorSx} />
              </LibIuhBox>
              <LibIuhTypography variant="body2" color="text.secondary">
                Nhập email đã đăng ký để nhận mã xác minh.
              </LibIuhTypography>
            </LibIuhBox>
            <LibIuhTextField
              label="Email"
              type="email"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
              fullWidth
              autoFocus
              slotProps={{
                input: {
                  startAdornment: (
                    <LibIuhInputAdornment position="start">
                      <EmailOutlinedIcon sx={emailOutlinedIconFontSizeColorSx2} />
                    </LibIuhInputAdornment>
                  ),
                  sx: { borderRadius: 2.5 },
                },
              }}
            />
            <LibIuhButtonContainedPyFontWeight
              variant="contained"
              onClick={handleForgotSendCode}
              disabled={forgotLoading || !forgotEmail}
              fullWidth
              size="large"
            >
              {forgotLoading ? "Đang gửi..." : "Gửi mã xác minh"}
            </LibIuhButtonContainedPyFontWeight>
          </LibIuhStack>
        )}

        {forgotStep === 2 && (
          <LibIuhStack spacing={2}>
            <LibIuhBox sx={boxTextAlignMbSx2}>
              <LibIuhBox
                sx={boxWidthHeightSx}
              >
                <ShieldOutlinedIcon sx={emailOutlinedIconFontSizeColorSx} />
              </LibIuhBox>
              <LibIuhTypography variant="body2" color="text.secondary">Nhập mã 6 chữ số đã gửi đến</LibIuhTypography>
              <LibIuhTypography variant="body2" sx={typographyBody2FontWeightMtSx}>{forgotEmail}</LibIuhTypography>
            </LibIuhBox>
            <LibIuhBox sx={boxDisplayGapSx}>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <LibIuhTextField
                  key={i}
                  id={`code-${i}`}
                  value={forgotCode[i] || ""}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, "");
                    if (val.length > 1) return;
                    const newCode = forgotCode.split("");
                    newCode[i] = val;
                    const code = newCode.join("").slice(0, 6);
                    setForgotCode(code);
                    if (val && i < 5) {
                      setTimeout(() => document.getElementById(`code-${i + 1}`)?.focus(), 10);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Backspace" && !forgotCode[i] && i > 0) {
                      setTimeout(() => document.getElementById(`code-${i - 1}`)?.focus(), 10);
                    }
                  }}
                  slotProps={{
                    htmlInput: {
                      maxLength: 1,
                      style: { textAlign: "center", fontSize: "1.5rem", fontWeight: 700, width: 48, height: 48, padding: 0 },
                    },
                  }}
                  sx={{
                    "& fieldset": {
                      borderRadius: 2,
                      borderWidth: forgotCode[i] ? 2 : 1,
                      borderColor: forgotCode[i] ? "primary.main" : "divider",
                    },
                    transition: "all 0.2s ease",
                    bgcolor: forgotCode[i] ? "action.selected" : "transparent",
                  }}
                />
              ))}
            </LibIuhBox>
            <LibIuhButtonContainedPyFontWeight
              variant="contained"
              onClick={handleVerifyCode}
              disabled={forgotLoading || forgotCode.length !== 6}
              fullWidth
              size="large"
            >
              {forgotLoading ? "Đang xác minh..." : "Xác minh mã"}
            </LibIuhButtonContainedPyFontWeight>
            <LibIuhBox sx={boxLayoutSx5}>
              <LibIuhButtonTextTextTransformFontWeight
                variant="text"
                size="small"
                startIcon={<ArrowBackIcon />}
                onClick={() => { setForgotStep(1); setForgotCode(""); setForgotError(""); }}
              >
                Quay lại
              </LibIuhButtonTextTextTransformFontWeight>
              <LibIuhButton
                variant="text"
                size="small"
                onClick={handleForgotSendCode}
                disabled={forgotLoading || resendCooldown > 0}
                sx={buttonTextTextTransformFontWeightSx2}
              >
                {resendCooldown > 0 ? `Gửi lại (${resendCooldown}s)` : "Gửi lại mã"}
              </LibIuhButton>
            </LibIuhBox>
          </LibIuhStack>
        )}

        {forgotStep === 3 && (
          <LibIuhStack spacing={2.5}>
            <LibIuhBox sx={boxTextAlignMbSx}>
              <LibIuhBox
                sx={boxWidthHeightSx}
              >
                <LockOutlinedIcon sx={emailOutlinedIconFontSizeColorSx} />
              </LibIuhBox>
              <LibIuhTypography variant="body2" color="text.secondary">Tạo mật khẩu mới cho tài khoản của bạn.</LibIuhTypography>
            </LibIuhBox>
            <LibIuhTextField
              label="Mật khẩu mới"
              type={showForgotPassword ? "text" : "password"}
              value={forgotPassword}
              onChange={(e) => setForgotPassword(e.target.value)}
              fullWidth
              autoFocus
              slotProps={{
                input: {
                  startAdornment: (
                    <LibIuhInputAdornment position="start">
                      <LockOutlinedIcon sx={emailOutlinedIconFontSizeColorSx2} />
                    </LibIuhInputAdornment>
                  ),
                  endAdornment: (
                    <LibIuhInputAdornment position="end">
                      <LibIuhIconButton
                        onClick={() => setShowForgotPassword(!showForgotPassword)}
                        edge="end"
                        size="small"
                      >
                        {showForgotPassword ? <VisibilityOffIcon sx={visibilityOffIconFontSizeSx} /> : <VisibilityIcon sx={visibilityOffIconFontSizeSx} />}
                      </LibIuhIconButton>
                    </LibIuhInputAdornment>
                  ),
                  sx: { borderRadius: 2.5 },
                },
              }}
            />
            <LibIuhTextField
              label="Xác nhận mật khẩu mới"
              type={showForgotPassword ? "text" : "password"}
              value={forgotConfirmPassword}
              onChange={(e) => setForgotConfirmPassword(e.target.value)}
              fullWidth
              error={forgotConfirmPassword.length > 0 && forgotPassword !== forgotConfirmPassword}
              helperText={forgotConfirmPassword.length > 0 && forgotPassword !== forgotConfirmPassword ? "Mật khẩu không khớp" : ""}
              slotProps={{
                input: {
                  startAdornment: (
                    <LibIuhInputAdornment position="start">
                      <LockOutlinedIcon sx={emailOutlinedIconFontSizeColorSx2} />
                    </LibIuhInputAdornment>
                  ),
                  sx: { borderRadius: 2.5 },
                },
              }}
            />
            <LibIuhButtonContainedPyFontWeight
              variant="contained"
              onClick={handleForgotReset}
              disabled={forgotLoading || !forgotPassword || !forgotConfirmPassword}
              fullWidth
              size="large"
            >
              {forgotLoading ? "Đang xử lý..." : "Đặt lại mật khẩu"}
            </LibIuhButtonContainedPyFontWeight>
            <LibIuhButtonTextTextTransformFontWeight
              variant="text"
              size="small"
              startIcon={<ArrowBackIcon />}
              onClick={() => { setForgotStep(2); setForgotError(""); setForgotPassword(""); setForgotConfirmPassword(""); }}
            >
              Quay lại
            </LibIuhButtonTextTextTransformFontWeight>
          </LibIuhStack>
        )}

        {forgotStep === 4 && (
          <LibIuhStack spacing={2} sx={stackAlignItemsPySx}>
            <LibIuhBox
              sx={boxWidthHeightSx2}
            >
              <CheckCircleOutlineOutlinedIcon sx={checkCircleOutlineOutlinedIconFontSizeColorSx2} />
            </LibIuhBox>
            <LibIuhBoldText variant="h6">Đặt lại mật khẩu thành công!</LibIuhBoldText>
            <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2TextAlignSx}>
              Bạn có thể đăng nhập bằng mật khẩu mới ngay bây giờ.
            </LibIuhTypography>
            <LibIuhButton
              variant="contained"
              onClick={handleClose}
              fullWidth
              size="large"
              sx={buttonContainedMtPySx}
            >
              Quay lại đăng nhập
            </LibIuhButton>
          </LibIuhStack>
        )}
      </LibIuhDialogContent>
    </LibIuhDialog>
  );
}
