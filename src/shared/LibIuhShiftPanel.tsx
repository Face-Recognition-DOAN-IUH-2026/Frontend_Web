"use client";

import { styled } from "@mui/material/styles";
import LoginIcon from "@mui/icons-material/LoginOutlined";
import { LIB_IUH_COLORS } from "@/constants/colors";
import {
  LibIuhAlert,
  LibIuhBox,
  LibIuhButton,
  LibIuhChip,
  LibIuhPaper,
  LibIuhStack,
  LibIuhTypography,
} from "./primitives";

export const LibIuhShiftPanel = {
  Surface: styled(LibIuhPaper)(({ theme }) =>
    theme.unstable_sx({
      borderRadius: 1,
      p: 2,
      bgcolor: "background.paper",
      borderColor: "divider",
      height: "auto",
      flex: "none",
      boxShadow: theme.palette.mode === "dark"
          ? "0 4px 20px rgba(0, 0, 0, 0.25)"
          : "0 2px 10px rgba(0, 0, 0, 0.03)",
    }),
  ),
  Header: styled(LibIuhStack)(({ theme }) =>
    theme.unstable_sx({
      alignItems: { xs: "flex-start", sm: "center" },
      justifyContent: "space-between",
      mb: 1.5,
      "&[data-collapsed=true]": { mb: 0 },
    }),
  ),
  HeaderGroup: styled(LibIuhStack)(({ theme }) =>
    theme.unstable_sx({ alignItems: "center" }),
  ),
  IconBox: styled(LibIuhBox)(({ theme }) =>
    theme.unstable_sx({
      width: 36,
      height: 36,
      borderRadius: 2,
      bgcolor: "rgba(48, 79, 254, 0.08)",
      color: LIB_IUH_COLORS.primary,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    }),
  ),
  TitleIcon: styled(LoginIcon)(({ theme }) =>
    theme.unstable_sx({ fontSize: 20 }),
  ),
  Title: styled(LibIuhTypography)(({ theme }) =>
    theme.unstable_sx({ fontWeight: 700, lineHeight: 1.2 }),
  ),
  Count: styled(LibIuhChip)(({ theme }) =>
    theme.unstable_sx({
      height: 20,
      fontSize: "0.68rem",
      fontWeight: 700,
      bgcolor: "action.hover",
      color: "text.secondary",
      border: "1px solid transparent",
      "&[data-has-shifts=true]": {
        bgcolor: "rgba(48, 79, 254, 0.1)",
        color: LIB_IUH_COLORS.primary,
        borderColor: "rgba(48, 79, 254, 0.2)",
      },
    }),
  ),
  Subtitle: styled(LibIuhTypography)(({ theme }) =>
    theme.unstable_sx({ display: "block", mt: 0.25 }),
  ),
  HeaderActions: styled(LibIuhStack)(({ theme }) =>
    theme.unstable_sx({ alignItems: "center", alignSelf: { xs: "flex-end", sm: "center" } }),
  ),
  ErrorAlert: styled(LibIuhAlert)(({ theme }) =>
    theme.unstable_sx({ borderRadius: 2, mb: 1.5 }),
  ),
  Loading: styled(LibIuhStack)(({ theme }) =>
    theme.unstable_sx({ alignItems: "center", py: 1.5 }),
  ),
  Empty: styled(LibIuhBox)(({ theme }) =>
    theme.unstable_sx({
      p: 1.5,
      borderRadius: 2,
      bgcolor: (theme.palette.mode === "dark" ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.02)"),
      border: "1px dashed",
      borderColor: "divider",
      textAlign: "center",
    }),
  ),
  List: styled(LibIuhStack)(({ theme }) =>
    theme.unstable_sx({ pt: 0.5 }),
  ),
  Shift: styled(LibIuhBox)(({ theme }) =>
    theme.unstable_sx({
      p: 2,
      borderRadius: 1,
      border: 1,
      borderColor: "divider",
      bgcolor: "background.paper",
      display: "flex",
      flexWrap: "wrap",
      gap: 2,
      alignItems: "center",
      justifyContent: "space-between",
    }),
  ),
  ShiftDetails: styled(LibIuhBox)(({ theme }) =>
    theme.unstable_sx({ minWidth: 200 }),
  ),
  ShiftHeader: styled(LibIuhStack)(({ theme }) =>
    theme.unstable_sx({ alignItems: "center", flexWrap: "wrap" }),
  ),
  ShiftTitle: styled(LibIuhTypography)(({ theme }) =>
    theme.unstable_sx({ fontWeight: 700 }),
  ),
  Status: styled(LibIuhChip)(({ theme }) =>
    theme.unstable_sx({ height: 20, fontSize: "0.65rem", fontWeight: 700 }),
  ),
  Attendance: styled(LibIuhTypography)(({ theme }) =>
    theme.unstable_sx({ display: "block", mt: 0.5 }),
  ),
  Warning: styled(LibIuhTypography)(({ theme }) =>
    theme.unstable_sx({ display: "block", mt: 0.5, color: "warning.main" }),
  ),
  ActionButton: styled(LibIuhButton)(({ theme }) =>
    theme.unstable_sx({ borderRadius: 2, fontWeight: 700, "& .MuiButton-startIcon > .MuiSvgIcon-root": { fontSize: 16 } }),
  ),
  UnavailableButton: styled(LibIuhButton)(({ theme }) =>
    theme.unstable_sx({ borderRadius: 2, "& .MuiButton-startIcon > .MuiSvgIcon-root": { fontSize: 16 } }),
  ),
};
