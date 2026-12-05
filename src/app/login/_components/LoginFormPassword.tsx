"use client";



import { LibIuhBox, LibIuhButton, LibIuhCircularProgress, LibIuhIconButton, LibIuhInputAdornment, LibIuhStack, LibIuhTextField } from "@/shared/primitives";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import LoginOutlinedIcon from "@mui/icons-material/LoginOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

const emailOutlinedIconFontSizeColorSx = { fontSize: 20, color: "text.secondary" } as const;
const visibilityOffIconFontSizeSx = { fontSize: 20 } as const;
const boxTextAlignMtSx = { textAlign: "right", mt: -0.5 } as const;
const boxBorderBgcolorSx = {
  border: "none",
  bgcolor: "transparent",
  color: "primary.main",
  cursor: "pointer",
  fontWeight: 600,
  fontSize: "0.85rem",
  transition: "opacity 0.2s",
  "&:hover": { opacity: 0.8, textDecoration: "underline" },
} as const;
const buttonContainedPyFontWeightSx = {
  py: 1.35,
  fontWeight: 700,
  borderRadius: 1,
  boxShadow: "0 4px 14px rgba(48, 79, 254, 0.25)",
} as const;

interface LoginFormPasswordProps {
  email: string;
  setEmail: (val: string) => void;
  password: string;
  setPassword: (val: string) => void;
  showPassword: boolean;
  setShowPassword: (val: boolean) => void;
  onSubmit: (e: React.FormEvent) => void;
  onForgotClick: () => void;
  isLoading: boolean;
}

export default function LoginFormPassword({
  email,
  setEmail,
  password,
  setPassword,
  showPassword,
  setShowPassword,
  onSubmit,
  onForgotClick,
  isLoading,
}: LoginFormPasswordProps) {
  return (
    <LibIuhBox component="form" onSubmit={onSubmit}>
      <LibIuhStack spacing={2.5}>
        <LibIuhTextField
          label="Email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="username"
          required
          fullWidth
          disabled={isLoading}
          slotProps={{
            htmlInput: {
              spellCheck: false,
              enterKeyHint: "next",
            },
            input: {
              startAdornment: (
                <LibIuhInputAdornment position="start">
                  <EmailOutlinedIcon sx={emailOutlinedIconFontSizeColorSx} />
                </LibIuhInputAdornment>
              ),
              sx: { borderRadius: 2.5 },
            },
          }}
        />

        <LibIuhTextField
          label="Mật khẩu"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
          required
          fullWidth
          disabled={isLoading}
          slotProps={{
            htmlInput: {
              enterKeyHint: "done",
            },
            input: {
              startAdornment: (
                <LibIuhInputAdornment position="start">
                  <LockOutlinedIcon sx={emailOutlinedIconFontSizeColorSx} />
                </LibIuhInputAdornment>
              ),
              endAdornment: (
                <LibIuhInputAdornment position="end">
                  <LibIuhIconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                    size="small"
                    aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                  >
                    {showPassword ? <VisibilityOffIcon sx={visibilityOffIconFontSizeSx} /> : <VisibilityIcon sx={visibilityOffIconFontSizeSx} />}
                  </LibIuhIconButton>
                </LibIuhInputAdornment>
              ),
              sx: { borderRadius: 2.5 },
            },
          }}
        />

        {/* Forgot password */}
        <LibIuhBox sx={boxTextAlignMtSx}>
          <LibIuhBox
            component="button"
            type="button"
            onClick={onForgotClick}
            sx={boxBorderBgcolorSx}
          >
            Quên mật khẩu?
          </LibIuhBox>
        </LibIuhBox>

        <LibIuhButton
          type="submit"
          variant="contained"
          startIcon={isLoading ? <LibIuhCircularProgress size={18} color="inherit" /> : <LoginOutlinedIcon />}
          size="large"
          fullWidth
          disabled={isLoading}
          sx={buttonContainedPyFontWeightSx}
        >
          {isLoading ? "Đang đăng nhập..." : "Đăng nhập"}
        </LibIuhButton>
      </LibIuhStack>
    </LibIuhBox>
  );
}
