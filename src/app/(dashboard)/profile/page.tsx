"use client";
import type { UserPublic } from "@/interface/Iauth";
import LibIuhPageBody from "@/shared/LibIuhPageBody";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhChip, LibIuhCircularProgress, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogTitle, LibIuhGrid, LibIuhIconButton, LibIuhInputAdornment, LibIuhStack, LibIuhTextField, LibIuhTypography, LibIuhLinearProgress, LibIuhBoldText, LibIuhCenteredStack, LibIuhMonospaceText, LibIuhFlexibleBox } from "@/shared/primitives";
import React, { useState, useEffect, useRef } from "react";

import { useToast } from "@/lib/toast-context";
import EmailIcon from "@mui/icons-material/EmailOutlined";
import PhoneIcon from "@mui/icons-material/PhoneOutlined";
import LockIcon from "@mui/icons-material/LockOutlined";
import PersonIcon from "@mui/icons-material/PersonOutlined";
import CameraAltIcon from "@mui/icons-material/CameraAltOutlined";
import ShieldIcon from "@mui/icons-material/ShieldOutlined";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import KeyIcon from "@mui/icons-material/KeyOutlined";
import AtSignIcon from "@mui/icons-material/AlternateEmailOutlined";
import LocationOnIcon from "@mui/icons-material/LocationOnOutlined";
import EditIcon from "@mui/icons-material/EditOutlined";
import RefreshIcon from "@mui/icons-material/RefreshOutlined";
import MarkEmailReadIcon from "@mui/icons-material/MarkEmailReadOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import VisibilityIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOffOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircleOutlined";
import LibIuhOtpPinInput from "@/shared/LibIuhOtpPinInput";
import api, { getErrorMessage } from "@/lib/api-client";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhLoadingOverlay from "@/shared/LibIuhLoadingOverlay";
import { useAuth } from "@/lib/auth-context";
import LibIuhAvatarUser from "@/shared/LibIuhAvatarUser";
import PatronDebtSection from "@/app/(dashboard)/_components/profile/PatronDebtSection";
import PatronTrustMeter from "@/app/(dashboard)/_components/PatronTrustMeter";
import type { PatronTrustAssessment } from "@/interface/Iborrow";
import { styled } from "@mui/material/styles";

const circularProgressColorSx = { color: LIB_IUH_LEGACY_COLORS["#FFF"] } as const;
const cameraAltIconColorFontSizeSx = { color: LIB_IUH_LEGACY_COLORS["#FFF"], fontSize: 28 } as const;

const stackAlignItemsTextAlignSx = { alignItems: "center", textAlign: "center", py: 1 } as const;
const boxPositionCursorSx = { position: "relative", cursor: "pointer", "&:hover .avatar-overlay": { opacity: 1 } } as const;
const avatarUserFontSizeSx = { fontSize: "2.4rem" } as const;
const boxPositionInsetSx = {
  position: "absolute", inset: 0, borderRadius: "50%",
  bgcolor: "rgba(0,0,0,0.5)", display: "grid", placeItems: "center",
  opacity: 0, transition: "opacity 0.2s",
} as const;
const stackWidthPtSx = { width: "100%", pt: 2, borderTop: 1, borderColor: "divider" } as const;
const stackAlignItemsOverflowSx = { alignItems: "center", overflow: "hidden" } as const;
const emailIconFontSizeColorSx = { fontSize: 16, color: "text.secondary", flexShrink: 0 } as const;
const typographyCaptionFlexShrinkSx = { flexShrink: 0 } as const;
const buttonOutlinedJustifyContentBorderRadiusSx = { justifyContent: "flex-start", borderRadius: 2, textTransform: "none" } as const;
const LibIuhButtonOutlinedJustifyContentBorderRadius = styled(LibIuhButton)(({ theme }) => theme.unstable_sx(buttonOutlinedJustifyContentBorderRadiusSx)) as typeof LibIuhButton;
const stackJustifyContentPtSx = { justifyContent: "flex-end", pt: 2, borderTop: 1, borderColor: "divider" } as const;
const buttonContainedBorderRadiusFontWeightSx = { borderRadius: 2, fontWeight: 700, textTransform: "none" } as const;
const boxLayoutSx = {
  px: 3,
  pt: 3,
  pb: 2,
  position: "relative",
  display: "flex",
  alignItems: "flex-start",
  gap: 2,
  borderBottom: "1px solid",
  borderColor: "divider",
} as const;
const keyIconFontSizeSx = { fontSize: 26 } as const;
const boxFlexPrSx = { flex: 1, pr: 3 } as const;
const typographyH6FontWeightLineHeightSx = { fontWeight: 700, lineHeight: 1.25 } as const;
const typographyCaptionDisplayMtSx = { display: "block", mt: 0.5 } as const;
const iconButtonPositionRightSx = {
  position: "absolute",
  right: 14,
  top: 14,
  color: "text.secondary",
} as const;
const LibIuhIconButtonPositionRight = styled(LibIuhIconButton)(({ theme }) => theme.unstable_sx(iconButtonPositionRightSx)) as typeof LibIuhIconButton;
const boxPxPtSx = { px: 3, pt: 2 } as const;
const boxFlexHeightSx = {
  flex: 1,
  height: 4,
  borderRadius: 2,
  bgcolor: "primary.main",
} as const;
const stackJustifyContentMtSx = { justifyContent: "space-between", mt: 0.75 } as const;
const typographyCaptionFontWeightColorSx = { fontWeight: 700, color: "primary.main", fontSize: "0.7rem" } as const;
const dialogContentPxPtSx = { px: 3, pt: 2, pb: 3 } as const;
const lockIconColorSx = { color: "text.secondary" } as const;
const boxMtSx = { mt: -1 } as const;
const stackJustifyContentMbSx = { justifyContent: "space-between", mb: 0.5 } as const;
const linearProgressDeterminateHeightBorderRadiusSx = { height: 6, borderRadius: 3 } as const;
const stackFlexWrapMtSx = { flexWrap: "wrap", mt: 1, gap: 0.6 } as const;
const chipFontSizeHeightSx = { fontSize: "0.68rem", height: 22 } as const;
const checkCircleIconFontSizeSx = { fontSize: "14px !important" } as const;
const stackJustifyContentPtSx2 = { justifyContent: "flex-end", pt: 1 } as const;
const buttonContainedBorderRadiusPxSx = { borderRadius: 2, px: 2.5, fontWeight: 700 } as const;
const typographyCaptionDisplayFontSizeSx = { display: "block", fontSize: "0.72rem" } as const;
const typographyBody2FontWeightWhiteSpaceSx = {
  fontWeight: 700,
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
} as const;
const boxTextAlignPySx = { textAlign: "center", py: 0.5 } as const;
const typographyBody2MbFontSizeSx = { mb: 1.5, fontSize: "0.85rem" } as const;
const boxLayoutSx2 = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 0.5,
} as const;
const chipOutlinedFontWeightFontSizeSx = {
  fontWeight: 600,
  fontSize: "0.75rem",
  borderColor: "divider",
} as const;
const accessTimeIconFontSizeSx = { fontSize: "16px !important" } as const;
const buttonTextTextTransformFontWeightSx = { textTransform: "none", fontWeight: 700, fontSize: "0.8rem" } as const;
const refreshIconFontSizeSx = { fontSize: 16 } as const;
const stackJustifyContentPtSx3 = { justifyContent: "flex-end", pt: 0.5 } as const;
const buttonContainedBorderRadiusPxSx2 = {
  borderRadius: 2,
  px: 2.5,
  fontWeight: 700,
} as const;
const LibIuhButtonContainedBorderRadiusPx2 = styled(LibIuhButton)(({ theme }) => theme.unstable_sx(buttonContainedBorderRadiusPxSx2)) as typeof LibIuhButton;
const typographyCaptionFontWeightDisplaySx = { fontWeight: 600, display: "block", mb: 0.5 } as const;
const buttonTextTextTransformFontSizeSx = { textTransform: "none", fontSize: "0.78rem", minWidth: "auto", flexShrink: 0 } as const;

export default function ProfilePage() {
  const { updateUser } = useAuth();
  const { toast } = useToast();
  const [user, setUser] = useState<UserPublic | null>(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    full_name: "",
    phone: "",
    permanent_address: "",
  });

  const [savingProfile, setSavingProfile] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [trustAssessment, setTrustAssessment] = useState<PatronTrustAssessment | null>(null);

  useEffect(() => {
    if (String(user?.role || "").toLowerCase() === "patron") {
      api.getMyTrust().then(setTrustAssessment).catch(() => setTrustAssessment(null));
    }
  }, [user?.role]);

  const [passData, setPassData] = useState({ old_password: "", new_password: "", confirm_password: "", code: "" });
  const [passStep, setPassStep] = useState<"form" | "otp">("form");
  const [changingPass, setChangingPass] = useState(false);
  const [passResendCooldown, setPassResendCooldown] = useState(0);
  const [showOldPass, setShowOldPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  useEffect(() => {
    if (passResendCooldown <= 0) return;
    const timer = setInterval(() => {
      setPassResendCooldown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [passResendCooldown]);

  const [emailData, setEmailData] = useState({ new_email: "", code: "" });
  const [emailStep, setEmailStep] = useState<"request" | "verify">("request");
  const [emailLoading, setEmailLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  const showNotice = (severity: "success" | "error" | "warning" | "info", message: string) => {
    toast(message, severity);
  };

  useEffect(() => { fetchProfile(); }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const data = await api.getCurrentUser();
      setUser(data);
      if (data.avatar_url) {
        updateUser({ avatar_url: data.avatar_url, full_name: data.full_name });
      }
      setFormData({
        full_name: data.full_name || "",
        phone: (data as any).phone || "",
        permanent_address: (data as any).permanentAddress || (data as any).permanent_address || "",
      });
    } catch {
      showNotice("error", "Không thể tải thông tin cá nhân");
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return showNotice("error", "Vui lòng chọn file ảnh");
    if (file.size > 5 * 1024 * 1024) return showNotice("error", "Kích thước ảnh tối đa 5MB");
    try {
      setUploadingAvatar(true);
      const result = await api.uploadAvatar(file);
      setUser((prev) => prev ? { ...prev, avatar_url: result.avatarUrl } : prev);
      updateUser({ avatar_url: result.avatarUrl });
      showNotice("success", "Cập nhật ảnh đại diện thành công!");
    } catch (error: any) {
      showNotice("error", getErrorMessage(error) || "Upload ảnh thất bại");
    } finally {
      setUploadingAvatar(false);
      if (avatarInputRef.current) avatarInputRef.current.value = "";
    }
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSavingProfile(true);
      await api.updateProfile(formData);
      showNotice("success", "Cập nhật hồ sơ thành công!");
      fetchProfile();
    } catch (error: any) {
      showNotice("error", getErrorMessage(error) || "Cập nhật thất bại");
    } finally {
      setSavingProfile(false);
    }
  };

  const calculatePasswordStrength = (pwd: string) => {
    let score = 0;
    if (pwd.length >= 8) score += 25;
    if (pwd.length >= 10) score += 15;
    if (/[A-Z]/.test(pwd)) score += 20;
    if (/[a-z]/.test(pwd)) score += 20;
    if (/[0-9]/.test(pwd)) score += 20;
    return Math.min(100, score);
  };

  const getPasswordStrengthLabel = (score: number) => {
    if (score < 40) return { label: "Yếu", color: "error" as const };
    if (score < 80) return { label: "Trung bình", color: "warning" as const };
    return { label: "Mạnh", color: "success" as const };
  };

  const handleRequestPasswordOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passData.old_password) return showNotice("error", "Vui lòng nhập mật khẩu hiện tại");
    if (!passData.new_password) return showNotice("error", "Vui lòng nhập mật khẩu mới");
    if (passData.new_password !== passData.confirm_password) {
      return showNotice("error", "Mật khẩu xác nhận không trùng khớp");
    }
    if (passData.old_password === passData.new_password) {
      return showNotice("error", "Mật khẩu mới không được trùng với mật khẩu hiện tại");
    }
    if (passData.new_password.length < 8) {
      return showNotice("error", "Mật khẩu mới phải có tối thiểu 8 ký tự");
    }
    if (!/[A-Z]/.test(passData.new_password)) {
      return showNotice("error", "Mật khẩu mới phải có ít nhất 1 chữ cái in hoa (A-Z)");
    }
    if (!/[a-z]/.test(passData.new_password)) {
      return showNotice("error", "Mật khẩu mới phải có ít nhất 1 chữ cái in thường (a-z)");
    }
    if (!/[0-9]/.test(passData.new_password)) {
      return showNotice("error", "Mật khẩu mới phải có ít nhất 1 chữ số (0-9)");
    }

    try {
      setChangingPass(true);
      await api.requestPasswordChangeOtp({
        old_password: passData.old_password,
        new_password: passData.new_password,
      });
      showNotice("success", "Đã gửi mã xác thực OTP về email của bạn");
      setPassResendCooldown(60);
      setPassStep("otp");
    } catch (error: any) {
      showNotice("error", getErrorMessage(error) || "Không thể gửi mã OTP đổi mật khẩu");
    } finally {
      setChangingPass(false);
    }
  };

  const handleResendPasswordOtp = async () => {
    if (passResendCooldown > 0) return;
    try {
      setChangingPass(true);
      await api.requestPasswordChangeOtp({
        old_password: passData.old_password,
        new_password: passData.new_password,
      });
      showNotice("success", "Đã gửi lại mã OTP mới về email của bạn");
      setPassResendCooldown(60);
      setPassData((prev) => ({ ...prev, code: "" }));
    } catch (error: any) {
      showNotice("error", getErrorMessage(error) || "Không thể gửi lại OTP");
    } finally {
      setChangingPass(false);
    }
  };

  const handleConfirmPasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passData.code || passData.code.length !== 6) {
      return showNotice("error", "Vui lòng nhập đủ 6 số mã OTP");
    }
    try {
      setChangingPass(true);
      await api.changePassword({
        code: passData.code,
        otp: passData.code,
        new_password: passData.new_password,
      });
      showNotice("success", "Đổi mật khẩu thành công! Tài khoản của bạn đã được bảo vệ.");
      setShowPasswordModal(false);
      setPassData({ old_password: "", new_password: "", confirm_password: "", code: "" });
      setPassStep("form");
      setPassResendCooldown(0);
    } catch (error: any) {
      showNotice("error", getErrorMessage(error) || "Xác thực OTP đổi mật khẩu thất bại");
    } finally {
      setChangingPass(false);
    }
  };

  const requestEmailOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!emailData.new_email) return showNotice("error", "Vui lòng nhập email mới");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailData.new_email)) {
      return showNotice("error", "Địa chỉ email không hợp lệ");
    }
    if (emailData.new_email.toLowerCase() === user?.email?.toLowerCase()) {
      return showNotice("error", "Email mới không được trùng với email hiện tại");
    }
    try {
      setEmailLoading(true);
      await api.requestEmailChangeOtp({ new_email: emailData.new_email });
      showNotice("success", "Đã gửi mã OTP đến email mới");
      setResendCooldown(60);
      setEmailStep("verify");
    } catch (error: any) {
      showNotice("error", getErrorMessage(error) || "Không thể gửi OTP");
    } finally {
      setEmailLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0 || !emailData.new_email) return;
    try {
      setEmailLoading(true);
      await api.requestEmailChangeOtp({ new_email: emailData.new_email });
      showNotice("success", "Đã gửi lại mã OTP mới");
      setResendCooldown(60);
      setEmailData((prev) => ({ ...prev, code: "" }));
    } catch (error: any) {
      showNotice("error", getErrorMessage(error) || "Không thể gửi lại OTP");
    } finally {
      setEmailLoading(false);
    }
  };

  const verifyEmailOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!emailData.code || emailData.code.length !== 6) {
      return showNotice("error", "Vui lòng nhập đủ 6 chữ số mã OTP");
    }
    try {
      setEmailLoading(true);
      await api.verifyAndChangeEmail({ new_email: emailData.new_email, code: emailData.code, otp: emailData.code });
      showNotice("success", "Đổi email thành công!");
      setShowEmailModal(false);
      setEmailData({ new_email: "", code: "" });
      setEmailStep("request");
      setResendCooldown(0);
      fetchProfile();
    } catch (error: any) {
      showNotice("error", getErrorMessage(error) || "Xác thực thất bại");
    } finally {
      setEmailLoading(false);
    }
  };

  const roleMeta = (role?: string) => {
    if (role === "admin") return { label: "Quản trị viên", color: LIB_IUH_COLORS.warning, bg: "rgba(212,175,55,0.12)" };
    if (role === "staff") return { label: "Nhân viên", color: LIB_IUH_COLORS.text, bg: "rgba(10,37,64,0.08)" };
    return { label: "Độc giả", color: LIB_IUH_COLORS.primary, bg: "rgba(48, 79, 254,0.08)" };
  };

  if (loading) {
    return <LibIuhLoadingOverlay message="Đang tải hồ sơ..." />;
  }

  const role = roleMeta(user?.role);

  return (
    <LibIuhStack spacing={3}>
      <LibIuhPageHeader
        title="Hồ sơ cá nhân"
        subtitle="Quản lý thông tin cá nhân và bảo mật tài khoản"
        icon={PersonIcon}
      />
<LibIuhPageBody>

      <LibIuhGrid container spacing={3}>
        <LibIuhGrid size={{ xs: 12, md: 4 }}>
          <LibIuhStack spacing={3}>
            <LibIuhDashboardCard>
              <LibIuhStack spacing={2} sx={stackAlignItemsTextAlignSx}>
                <LibIuhBox
                  onClick={() => avatarInputRef.current?.click()}
                  sx={boxPositionCursorSx}
                >
                  <input ref={avatarInputRef} type="file" accept="image/*" hidden onChange={handleAvatarUpload} />
                  <LibIuhAvatarUser
                    user={user}
                    size={112}
                    border="4px solid rgba(255,255,255,0.85)"
                    sx={avatarUserFontSizeSx}
                  />
                  <LibIuhBox
                    className="avatar-overlay"
                    sx={boxPositionInsetSx}
                  >
                    {uploadingAvatar ? <LibIuhCircularProgress size={28} sx={circularProgressColorSx} /> : <CameraAltIcon sx={cameraAltIconColorFontSizeSx} />}
                  </LibIuhBox>
                </LibIuhBox>

                <LibIuhBoldText variant="h6">
                  {user?.full_name || "Chưa cập nhật"}
                </LibIuhBoldText>
                <LibIuhChip
                  label={role.label}
                  size="small"
                  sx={{
                    fontWeight: 700,
                    color: role.color,
                    bgcolor: role.bg,
                    border: "1px solid",
                    borderColor: role.color,
                  }}
                />

                <LibIuhStack spacing={1} sx={stackWidthPtSx}>
                  <LibIuhStack direction="row" spacing={1} sx={stackAlignItemsOverflowSx}>
                    <EmailIcon sx={emailIconFontSizeColorSx} />
                    <LibIuhTypography variant="body2" color="text.secondary" noWrap>{user?.email}</LibIuhTypography>
                  </LibIuhStack>
                  {(user as any)?.phone ? (
                    <LibIuhCenteredStack direction="row" spacing={1}>
                      <PhoneIcon sx={emailIconFontSizeColorSx} />
                      <LibIuhTypography variant="body2" color="text.secondary">{(user as any).phone}</LibIuhTypography>
                    </LibIuhCenteredStack>
                  ) : null}
                  {(user as any)?.studentCode ? (
                    <LibIuhCenteredStack direction="row" spacing={1}>
                      <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFlexShrinkSx}>MSSV:</LibIuhTypography>
                      <LibIuhMonospaceText variant="body2">{(user as any).studentCode}</LibIuhMonospaceText>
                    </LibIuhCenteredStack>
                  ) : null}
                </LibIuhStack>
              </LibIuhStack>
            </LibIuhDashboardCard>

            <LibIuhDashboardCard title="Bảo mật tài khoản">
              <LibIuhStack spacing={1}>
                <LibIuhButtonOutlinedJustifyContentBorderRadius
                  fullWidth variant="outlined" startIcon={<AtSignIcon />}
                  onClick={() => setShowEmailModal(true)}
                >
                  Đổi Email
                </LibIuhButtonOutlinedJustifyContentBorderRadius>
                <LibIuhButtonOutlinedJustifyContentBorderRadius
                  fullWidth variant="outlined" startIcon={<KeyIcon />}
                  onClick={() => setShowPasswordModal(true)}
                >
                  Đổi Mật Khẩu
                </LibIuhButtonOutlinedJustifyContentBorderRadius>
              </LibIuhStack>
            </LibIuhDashboardCard>
          </LibIuhStack>
        </LibIuhGrid>

        <LibIuhGrid size={{ xs: 12, md: 8 }}>
          <LibIuhStack spacing={3}>
            {trustAssessment && <PatronTrustMeter assessment={trustAssessment} />}

            <PatronDebtSection
              patronName={user?.full_name || ""}
              studentCode={(user as any)?.studentCode || (user as any)?.student_code || ""}
              onNotice={(type, msg) => showNotice(type, msg)}
            />

            <LibIuhDashboardCard title="Thông tin cơ bản">
              <form onSubmit={handleProfileUpdate}>
                <LibIuhStack spacing={2.5}>
                  <LibIuhGrid container spacing={2.5}>
                    <LibIuhGrid size={{ xs: 12, sm: 6 }}>
                      <LibIuhTextField
                        label="Họ và tên" fullWidth value={formData.full_name}
                        onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                        placeholder="Nguyễn Văn A"
                      />
                    </LibIuhGrid>
                    <LibIuhGrid size={{ xs: 12, sm: 6 }}>
                      <LibIuhTextField label="Email" fullWidth value={user?.email || ""} disabled helperText='Dùng nút "Đổi Email" để thay đổi' />
                    </LibIuhGrid>
                    <LibIuhGrid size={{ xs: 12 }}>
                      <LibIuhTextField
                        label="Số điện thoại" fullWidth value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="0912 345 678"
                      />
                    </LibIuhGrid>
                    <LibIuhGrid size={{ xs: 12 }}>
                      <LibIuhTextField
                        label="Địa chỉ thường trú" fullWidth value={formData.permanent_address}
                        onChange={(e) => setFormData({ ...formData, permanent_address: e.target.value })}
                        placeholder="12 Nguyễn Văn Bảo, Gò Vấp, TP.HCM"
                      />
                    </LibIuhGrid>
                  </LibIuhGrid>
                  <LibIuhStack direction="row" sx={stackJustifyContentPtSx}>
                    <LibIuhButton type="submit" variant="contained" disabled={savingProfile} startIcon={savingProfile ? <LibIuhCircularProgress size={16} color="inherit" /> : <CheckIcon />} sx={buttonContainedBorderRadiusFontWeightSx}>
                      {savingProfile ? "Đang lưu..." : "Lưu thay đổi"}
                    </LibIuhButton>
                  </LibIuhStack>
                </LibIuhStack>
              </form>
            </LibIuhDashboardCard>
          </LibIuhStack>
        </LibIuhGrid>
      </LibIuhGrid>

      {/* Secure Password Change Modal (2-Step Verification) */}
      <LibIuhDialog
        open={showPasswordModal}
        onClose={() => {
          if (!changingPass) {
            setShowPasswordModal(false);
            setPassStep("form");
            setPassData({ old_password: "", new_password: "", confirm_password: "", code: "" });
            setPassResendCooldown(0);
          }
        }}
        maxWidth="xs"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: 3.5,
              overflow: "hidden",
              boxShadow: (th) =>
                th.palette.mode === "dark"
                  ? "0 20px 45px rgba(0, 0, 0, 0.6)"
                  : "0 20px 45px rgba(10, 37, 64, 0.16)",
            },
          },
        }}
      >
        {/* Modal Header */}
        <LibIuhBox
          sx={boxLayoutSx}
        >
          <LibIuhBox
            sx={{
              width: 48,
              height: 48,
              borderRadius: 1,
              display: "grid",
              placeItems: "center",
              bgcolor: (th) =>
                th.palette.mode === "dark"
                  ? "rgba(212, 175, 55, 0.15)"
                  : "rgba(10, 37, 64, 0.08)",
              color: (th) =>
                th.palette.mode === "dark" ? LIB_IUH_LEGACY_COLORS["#F59E0B"] : "primary.main",
              flexShrink: 0,
            }}
          >
            {passStep === "form" ? (
              <KeyIcon sx={keyIconFontSizeSx} />
            ) : (
              <ShieldIcon sx={keyIconFontSizeSx} />
            )}
          </LibIuhBox>

          <LibIuhBox sx={boxFlexPrSx}>
            <LibIuhTypography variant="h6" sx={typographyH6FontWeightLineHeightSx}>
              {passStep === "form" ? "Đổi Mật Khẩu" : "Xác Thực Mã OTP"}
            </LibIuhTypography>
            <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionDisplayMtSx}>
              {passStep === "form"
                ? "Bảo mật tài khoản 2 lớp qua mã xác nhận gửi về email"
                : "Nhập mã gồm 6 số đã được gửi qua email"}
            </LibIuhTypography>
          </LibIuhBox>

          <LibIuhIconButtonPositionRight
            size="small"
            disabled={changingPass}
            onClick={() => {
              setShowPasswordModal(false);
              setPassStep("form");
              setPassData({ old_password: "", new_password: "", confirm_password: "", code: "" });
              setPassResendCooldown(0);
            }}
          >
            <CloseIcon fontSize="small" />
          </LibIuhIconButtonPositionRight>
        </LibIuhBox>

        {/* 2-Step Progress Indicator */}
        <LibIuhBox sx={boxPxPtSx}>
          <LibIuhCenteredStack direction="row" spacing={1}>
            <LibIuhBox
              sx={boxFlexHeightSx}
            />
            <LibIuhBox
              sx={{
                flex: 1,
                height: 4,
                borderRadius: 2,
                bgcolor: passStep === "otp" ? "primary.main" : "action.disabledBackground",
                transition: "background-color 0.3s ease",
              }}
            />
          </LibIuhCenteredStack>
          <LibIuhStack direction="row" sx={stackJustifyContentMtSx}>
            <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx}>
              1. Mật khẩu mới
            </LibIuhTypography>
            <LibIuhTypography
              variant="caption"
              sx={{
                fontWeight: passStep === "otp" ? 700 : 500,
                color: passStep === "otp" ? "primary.main" : "text.secondary",
                fontSize: "0.7rem",
              }}
            >
              2. Xác thực OTP
            </LibIuhTypography>
          </LibIuhStack>
        </LibIuhBox>

        <LibIuhDialogContent sx={dialogContentPxPtSx}>
          {passStep === "form" ? (
            <form onSubmit={handleRequestPasswordOtp}>
              <LibIuhStack spacing={2.2}>
                <LibIuhTextField
                  label="Mật khẩu hiện tại"
                  type={showOldPass ? "text" : "password"}
                  fullWidth
                  required
                  autoFocus
                  value={passData.old_password}
                  onChange={(e) => setPassData({ ...passData, old_password: e.target.value })}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <LibIuhInputAdornment position="start">
                          <LockIcon fontSize="small" sx={lockIconColorSx} />
                        </LibIuhInputAdornment>
                      ),
                      endAdornment: (
                        <LibIuhInputAdornment position="end">
                          <LibIuhIconButton size="small" onClick={() => setShowOldPass(!showOldPass)} edge="end">
                            {showOldPass ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                          </LibIuhIconButton>
                        </LibIuhInputAdornment>
                      ),
                      sx: { borderRadius: 2.5 },
                    },
                  }}
                />

                <LibIuhTextField
                  label="Mật khẩu mới"
                  type={showNewPass ? "text" : "password"}
                  fullWidth
                  required
                  value={passData.new_password}
                  onChange={(e) => setPassData({ ...passData, new_password: e.target.value })}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <LibIuhInputAdornment position="start">
                          <KeyIcon fontSize="small" sx={lockIconColorSx} />
                        </LibIuhInputAdornment>
                      ),
                      endAdornment: (
                        <LibIuhInputAdornment position="end">
                          <LibIuhIconButton size="small" onClick={() => setShowNewPass(!showNewPass)} edge="end">
                            {showNewPass ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                          </LibIuhIconButton>
                        </LibIuhInputAdornment>
                      ),
                      sx: { borderRadius: 2.5 },
                    },
                  }}
                />

                {/* Password Strength Indicator */}
                {passData.new_password && (
                  <LibIuhBox sx={boxMtSx}>
                    {(() => {
                      const strength = calculatePasswordStrength(passData.new_password);
                      const meta = getPasswordStrengthLabel(strength);
                      return (
                        <LibIuhBox>
                          <LibIuhStack direction="row" sx={stackJustifyContentMbSx}>
                            <LibIuhTypography variant="caption" color="text.secondary">Độ an toàn mật khẩu:</LibIuhTypography>
                            <LibIuhBoldText variant="caption" color={`${meta.color}.main`}>
                              {meta.label}
                            </LibIuhBoldText>
                          </LibIuhStack>
                          <LibIuhLinearProgress
                            variant="determinate"
                            value={strength}
                            color={meta.color}
                            sx={linearProgressDeterminateHeightBorderRadiusSx}
                          />
                        </LibIuhBox>
                      );
                    })()}

                    {/* Requirements checklist */}
                    <LibIuhStack direction="row" spacing={0.8} sx={stackFlexWrapMtSx}>
                      <LibIuhChip
                        size="small"
                        icon={<CheckCircleIcon sx={checkCircleIconFontSizeSx} />}
                        label="≥ 8 ký tự"
                        color={passData.new_password.length >= 8 ? "success" : "default"}
                        variant={passData.new_password.length >= 8 ? "filled" : "outlined"}
                        sx={chipFontSizeHeightSx}
                      />
                      <LibIuhChip
                        size="small"
                        icon={<CheckCircleIcon sx={checkCircleIconFontSizeSx} />}
                        label="Chữ hoa & thường"
                        color={/[A-Z]/.test(passData.new_password) && /[a-z]/.test(passData.new_password) ? "success" : "default"}
                        variant={/[A-Z]/.test(passData.new_password) && /[a-z]/.test(passData.new_password) ? "filled" : "outlined"}
                        sx={chipFontSizeHeightSx}
                      />
                      <LibIuhChip
                        size="small"
                        icon={<CheckCircleIcon sx={checkCircleIconFontSizeSx} />}
                        label="Số (0-9)"
                        color={/[0-9]/.test(passData.new_password) ? "success" : "default"}
                        variant={/[0-9]/.test(passData.new_password) ? "filled" : "outlined"}
                        sx={chipFontSizeHeightSx}
                      />
                    </LibIuhStack>
                  </LibIuhBox>
                )}

                <LibIuhTextField
                  label="Xác nhận mật khẩu mới"
                  type={showConfirmPass ? "text" : "password"}
                  fullWidth
                  required
                  value={passData.confirm_password}
                  onChange={(e) => setPassData({ ...passData, confirm_password: e.target.value })}
                  error={Boolean(passData.confirm_password && passData.new_password !== passData.confirm_password)}
                  helperText={
                    passData.confirm_password && passData.new_password !== passData.confirm_password
                      ? "Mật khẩu xác nhận không khớp"
                      : ""
                  }
                  slotProps={{
                    input: {
                      startAdornment: (
                        <LibIuhInputAdornment position="start">
                          <CheckIcon fontSize="small" sx={lockIconColorSx} />
                        </LibIuhInputAdornment>
                      ),
                      endAdornment: (
                        <LibIuhInputAdornment position="end">
                          <LibIuhIconButton size="small" onClick={() => setShowConfirmPass(!showConfirmPass)} edge="end">
                            {showConfirmPass ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                          </LibIuhIconButton>
                        </LibIuhInputAdornment>
                      ),
                      sx: { borderRadius: 2.5 },
                    },
                  }}
                />

                <LibIuhStack direction="row" spacing={1.5} sx={stackJustifyContentPtSx2}>
                  <LibIuhButton
                    variant="outlined"
                    onClick={() => setShowPasswordModal(false)}
                    disabled={changingPass}
                  >
                    Hủy
                  </LibIuhButton>
                  <LibIuhButton
                    type="submit"
                    variant="contained"
                    disabled={
                      changingPass ||
                      !passData.old_password ||
                      !passData.new_password ||
                      passData.new_password !== passData.confirm_password ||
                      passData.new_password.length < 8
                    }
                    endIcon={changingPass ? <LibIuhCircularProgress size={16} color="inherit" /> : <ArrowForwardIcon fontSize="small" />}
                    sx={buttonContainedBorderRadiusPxSx}
                  >
                    {changingPass ? "Đang xử lý..." : "Tiếp tục"}
                  </LibIuhButton>
                </LibIuhStack>
              </LibIuhStack>
            </form>
          ) : (
            <form onSubmit={handleConfirmPasswordChange}>
              <LibIuhStack spacing={2.5}>
                {/* Email info card */}
                <LibIuhBox
                  sx={{
                    p: 1.5,
                    borderRadius: 1,
                    bgcolor: (th) =>
                      th.palette.mode === "dark"
                        ? "rgba(56, 189, 248, 0.08)"
                        : "rgba(10, 37, 64, 0.04)",
                    border: "1px solid",
                    borderColor: (th) =>
                      th.palette.mode === "dark"
                        ? "rgba(56, 189, 248, 0.2)"
                        : "rgba(10, 37, 64, 0.15)",
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                  }}
                >
                  <EmailIcon color="primary" />
                  <LibIuhFlexibleBox>
                    <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionDisplayFontSizeSx}>
                      Mã OTP xác thực đã được gửi đến email:
                    </LibIuhTypography>
                    <LibIuhTypography
                      variant="body2"
                      sx={typographyBody2FontWeightWhiteSpaceSx}
                    >
                      {user?.email || "Email của bạn"}
                    </LibIuhTypography>
                  </LibIuhFlexibleBox>
                </LibIuhBox>

                {/* 6-slot OTP Input */}
                <LibIuhBox sx={boxTextAlignPySx}>
                  <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2MbFontSizeSx}>
                    Nhập mã PIN 6 số để xác thực đổi mật khẩu:
                  </LibIuhTypography>

                  <LibIuhOtpPinInput
                    length={6}
                    value={passData.code}
                    onChange={(code) => setPassData((prev) => ({ ...prev, code }))}
                    disabled={changingPass}
                    autoFocus
                  />
                </LibIuhBox>

                {/* Resend Cooldown Section */}
                <LibIuhBox
                  sx={boxLayoutSx2}
                >
                  {passResendCooldown > 0 ? (
                    <LibIuhChip
                      icon={<AccessTimeIcon sx={accessTimeIconFontSizeSx} />}
                      label={`Gửi lại mã sau ${passResendCooldown}s`}
                      size="small"
                      variant="outlined"
                      sx={chipOutlinedFontWeightFontSizeSx}
                    />
                  ) : (
                    <LibIuhButton
                      size="small"
                      variant="text"
                      startIcon={<RefreshIcon sx={refreshIconFontSizeSx} />}
                      onClick={handleResendPasswordOtp}
                      disabled={changingPass}
                      sx={buttonTextTextTransformFontWeightSx}
                    >
                      Chưa nhận được mã? Gửi lại
                    </LibIuhButton>
                  )}
                </LibIuhBox>

                {/* Actions */}
                <LibIuhStack direction="row" spacing={1.5} sx={stackJustifyContentPtSx3}>
                  <LibIuhButton
                    variant="outlined"
                    startIcon={<ArrowBackIcon fontSize="small" />}
                    onClick={() => setPassStep("form")}
                    disabled={changingPass}
                  >
                    Quay lại
                  </LibIuhButton>
                  <LibIuhButtonContainedBorderRadiusPx2
                    type="submit"
                    variant="contained"
                    disabled={changingPass || passData.code.length !== 6}
                    startIcon={
                      changingPass ? (
                        <LibIuhCircularProgress size={16} color="inherit" />
                      ) : (
                        <CheckIcon fontSize="small" />
                      )
                    }
                  >
                    {changingPass ? "Đang xác thực..." : "Xác thực & Đổi"}
                  </LibIuhButtonContainedBorderRadiusPx2>
                </LibIuhStack>
              </LibIuhStack>
            </form>
          )}
        </LibIuhDialogContent>
      </LibIuhDialog>

      {/* Email Change Modal */}
      <LibIuhDialog
        open={showEmailModal}
        onClose={() => {
          if (!emailLoading) {
            setShowEmailModal(false);
            setEmailStep("request");
            setEmailData({ new_email: "", code: "" });
            setResendCooldown(0);
          }
        }}
        maxWidth="xs"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: 3.5,
              overflow: "hidden",
              boxShadow: (th) =>
                th.palette.mode === "dark"
                  ? "0 20px 45px rgba(0, 0, 0, 0.6)"
                  : "0 20px 45px rgba(10, 37, 64, 0.16)",
            },
          },
        }}
      >
        {/* Modal Header */}
        <LibIuhBox
          sx={boxLayoutSx}
        >
          <LibIuhBox
            sx={{
              width: 48,
              height: 48,
              borderRadius: 1,
              display: "grid",
              placeItems: "center",
              bgcolor: (th) =>
                th.palette.mode === "dark"
                  ? "rgba(56, 189, 248, 0.12)"
                  : "rgba(48, 79, 254, 0.08)",
              color: (th) =>
                th.palette.mode === "dark" ? LIB_IUH_LEGACY_COLORS["#38BDF8"] : "primary.main",
              flexShrink: 0,
            }}
          >
            {emailStep === "request" ? (
              <AtSignIcon sx={keyIconFontSizeSx} />
            ) : (
              <MarkEmailReadIcon sx={keyIconFontSizeSx} />
            )}
          </LibIuhBox>

          <LibIuhBox sx={boxFlexPrSx}>
            <LibIuhTypography variant="h6" sx={typographyH6FontWeightLineHeightSx}>
              {emailStep === "request" ? "Đổi Địa Chỉ Email" : "Xác Thực Mã OTP"}
            </LibIuhTypography>
            <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionDisplayMtSx}>
              {emailStep === "request"
                ? "Bảo mật tài khoản qua mã OTP gửi về hòm thư mới"
                : "Nhập mã gồm 6 số đã được gửi qua email"}
            </LibIuhTypography>
          </LibIuhBox>

          <LibIuhIconButtonPositionRight
            size="small"
            disabled={emailLoading}
            onClick={() => {
              setShowEmailModal(false);
              setEmailStep("request");
              setEmailData({ new_email: "", code: "" });
              setResendCooldown(0);
            }}
          >
            <CloseIcon fontSize="small" />
          </LibIuhIconButtonPositionRight>
        </LibIuhBox>

        {/* Step Progress Bar */}
        <LibIuhBox sx={boxPxPtSx}>
          <LibIuhCenteredStack direction="row" spacing={1}>
            <LibIuhBox
              sx={boxFlexHeightSx}
            />
            <LibIuhBox
              sx={{
                flex: 1,
                height: 4,
                borderRadius: 2,
                bgcolor: emailStep === "verify" ? "primary.main" : "action.disabledBackground",
                transition: "background-color 0.3s ease",
              }}
            />
          </LibIuhCenteredStack>
          <LibIuhStack direction="row" sx={stackJustifyContentMtSx}>
            <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx}>
              1. Địa chỉ email
            </LibIuhTypography>
            <LibIuhTypography
              variant="caption"
              sx={{
                fontWeight: emailStep === "verify" ? 700 : 500,
                color: emailStep === "verify" ? "primary.main" : "text.secondary",
                fontSize: "0.7rem",
              }}
            >
              2. Xác thực OTP
            </LibIuhTypography>
          </LibIuhStack>
        </LibIuhBox>

        <LibIuhDialogContent sx={dialogContentPxPtSx}>
          {emailStep === "request" ? (
            <form onSubmit={requestEmailOtp}>
              <LibIuhStack spacing={2.5}>
                <LibIuhBox
                  sx={{
                    p: 2,
                    borderRadius: 1,
                    bgcolor: (th) =>
                      th.palette.mode === "dark"
                        ? "rgba(255, 255, 255, 0.03)"
                        : "rgba(10, 37, 64, 0.03)",
                    border: "1px dashed",
                    borderColor: "divider",
                  }}
                >
                  <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontWeightDisplaySx}>
                    Email hiện tại:
                  </LibIuhTypography>
                  <LibIuhBoldText variant="body2">
                    {user?.email || "Chưa thiết lập"}
                  </LibIuhBoldText>
                </LibIuhBox>

                <LibIuhTextField
                  label="Email mới"
                  type="email"
                  fullWidth
                  required
                  autoFocus
                  value={emailData.new_email}
                  onChange={(e) => setEmailData({ ...emailData, new_email: e.target.value.trim() })}
                  placeholder="email_moi@example.com"
                  slotProps={{
                    input: {
                      startAdornment: (
                        <LibIuhInputAdornment position="start">
                          <EmailIcon fontSize="small" sx={lockIconColorSx} />
                        </LibIuhInputAdornment>
                      ),
                      sx: { borderRadius: 2.5 },
                    },
                  }}
                  helperText="Mã OTP gồm 6 chữ số sẽ được gửi vào hòm thư này để xác minh"
                />

                <LibIuhStack direction="row" spacing={1.5} sx={stackJustifyContentPtSx2}>
                  <LibIuhButton
                    variant="outlined"
                    onClick={() => setShowEmailModal(false)}
                    disabled={emailLoading}
                  >
                    Hủy
                  </LibIuhButton>
                  <LibIuhButtonContainedBorderRadiusPx2
                    type="submit"
                    variant="contained"
                    disabled={emailLoading || !emailData.new_email}
                    endIcon={emailLoading ? <LibIuhCircularProgress size={16} color="inherit" /> : <ArrowForwardIcon fontSize="small" />}
                  >
                    {emailLoading ? "Đang gửi..." : "Gửi mã OTP"}
                  </LibIuhButtonContainedBorderRadiusPx2>
                </LibIuhStack>
              </LibIuhStack>
            </form>
          ) : (
            <form onSubmit={verifyEmailOtp}>
              <LibIuhStack spacing={2.5}>
                {/* Destination Email Info Card */}
                <LibIuhBox
                  sx={{
                    p: 1.5,
                    borderRadius: 1,
                    bgcolor: (th) =>
                      th.palette.mode === "dark"
                        ? "rgba(56, 189, 248, 0.08)"
                        : "rgba(48, 79, 254, 0.04)",
                    border: "1px solid",
                    borderColor: (th) =>
                      th.palette.mode === "dark"
                        ? "rgba(56, 189, 248, 0.2)"
                        : "rgba(48, 79, 254, 0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1,
                  }}
                >
                  <LibIuhBox>
                    <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionDisplayFontSizeSx}>
                      Mã xác nhận đã gửi đến:
                    </LibIuhTypography>
                    <LibIuhTypography
                      variant="body2"
                      sx={typographyBody2FontWeightWhiteSpaceSx}
                    >
                      {emailData.new_email}
                    </LibIuhTypography>
                  </LibIuhBox>
                  <LibIuhButton
                    size="small"
                    variant="text"
                    startIcon={<EditIcon sx={refreshIconFontSizeSx} />}
                    onClick={() => {
                      setEmailStep("request");
                      setEmailData((prev) => ({ ...prev, code: "" }));
                    }}
                    sx={buttonTextTextTransformFontSizeSx}
                  >
                    Đổi
                  </LibIuhButton>
                </LibIuhBox>

                {/* 6-slot OTP Input Component */}
                <LibIuhBox sx={boxTextAlignPySx}>
                  <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2MbFontSizeSx}>
                    Nhập mã PIN 6 số để xác thực:
                  </LibIuhTypography>

                  <LibIuhOtpPinInput
                    length={6}
                    value={emailData.code}
                    onChange={(code) => setEmailData((prev) => ({ ...prev, code }))}
                    disabled={emailLoading}
                    autoFocus
                  />
                </LibIuhBox>

                {/* Resend Cooldown Section */}
                <LibIuhBox
                  sx={boxLayoutSx2}
                >
                  {resendCooldown > 0 ? (
                    <LibIuhChip
                      icon={<AccessTimeIcon sx={accessTimeIconFontSizeSx} />}
                      label={`Gửi lại mã sau ${resendCooldown}s`}
                      size="small"
                      variant="outlined"
                      sx={chipOutlinedFontWeightFontSizeSx}
                    />
                  ) : (
                    <LibIuhButton
                      size="small"
                      variant="text"
                      startIcon={<RefreshIcon sx={refreshIconFontSizeSx} />}
                      onClick={handleResendOtp}
                      disabled={emailLoading}
                      sx={buttonTextTextTransformFontWeightSx}
                    >
                      Chưa nhận được mã? Gửi lại
                    </LibIuhButton>
                  )}
                </LibIuhBox>

                {/* Action Buttons */}
                <LibIuhStack direction="row" spacing={1.5} sx={stackJustifyContentPtSx3}>
                  <LibIuhButton
                    variant="outlined"
                    startIcon={<ArrowBackIcon fontSize="small" />}
                    onClick={() => setEmailStep("request")}
                    disabled={emailLoading}
                  >
                    Quay lại
                  </LibIuhButton>
                  <LibIuhButtonContainedBorderRadiusPx2
                    type="submit"
                    variant="contained"
                    disabled={emailLoading || emailData.code.length !== 6}
                    startIcon={
                      emailLoading ? (
                        <LibIuhCircularProgress size={16} color="inherit" />
                      ) : (
                        <CheckIcon fontSize="small" />
                      )
                    }
                  >
                    {emailLoading ? "Đang xác thực..." : "Xác thực & Lưu"}
                  </LibIuhButtonContainedBorderRadiusPx2>
                </LibIuhStack>
              </LibIuhStack>
            </form>
          )}
        </LibIuhDialogContent>
      </LibIuhDialog>
    </LibIuhPageBody>
</LibIuhStack>
  );
}
