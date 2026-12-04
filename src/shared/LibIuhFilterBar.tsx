"use client";

import { alpha, styled } from "@mui/material/styles";
import type { Theme } from "@mui/material/styles";
import TuneRoundedIcon from "@mui/icons-material/TuneRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import ClearRoundedIcon from "@mui/icons-material/ClearRounded";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";
import {
  LibIuhPaper,
  LibIuhStack,
  LibIuhBox,
  LibIuhTypography,
  LibIuhToggleButtonGroup,
  LibIuhDivider,
  LibIuhTextField,
  LibIuhIconButton,
  LibIuhButton,
} from "./primitives";

const getFieldStyles = (theme: Theme) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: 2,
    fontSize: "0.82rem",
    bgcolor: theme.palette.mode === "dark" ? alpha(theme.palette.background.default, 0.5) : "background.paper",
    "&:hover fieldset": {
      borderColor: "primary.main",
    },
  },
});

export const LibIuhFilterBarSurface = styled(LibIuhPaper)(({ theme }) => {
  const isDark = theme.palette.mode === "dark";

  return theme.unstable_sx({
    p: { xs: 1.5, sm: 1.75 },
    borderRadius: 1,
    bgcolor: isDark ? alpha(theme.palette.background.paper, 0.8) : "background.paper",
    backdropFilter: "blur(10px)",
    borderColor: isDark ? alpha(theme.palette.divider, 0.4) : alpha(theme.palette.divider, 0.8),
    boxShadow: isDark
      ? "0 4px 20px rgba(0, 0, 0, 0.25)"
      : "0 2px 12px rgba(0, 0, 0, 0.03)",
  });
});

export const LibIuhFilterBarLayout = styled(LibIuhStack)(({ theme }) =>
  theme.unstable_sx({
    alignItems: { xs: "stretch", lg: "center" },
    justifyContent: "space-between",
  }),
);

export const LibIuhFilterBarStatusSection = styled(LibIuhStack)(({ theme }) =>
  theme.unstable_sx({
    alignItems: { xs: "flex-start", sm: "center" },
    flexWrap: "wrap",
    gap: 1,
  }),
);

export const LibIuhFilterBarHeading = styled(LibIuhStack)(({ theme }) =>
  theme.unstable_sx({ alignItems: "center" }),
);

export const LibIuhFilterBarHeadingIconBox = styled(LibIuhBox)(({ theme }) => {
  const isDark = theme.palette.mode === "dark";

  return theme.unstable_sx({
    width: 32,
    height: 32,
    borderRadius: 1.5,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    bgcolor: alpha(theme.palette.primary.main, isDark ? 0.2 : 0.1),
    color: theme.palette.primary.main,
  });
});

export const LibIuhFilterBarHeadingIcon = styled(TuneRoundedIcon)(({ theme }) =>
  theme.unstable_sx({ fontSize: 18 }),
);

export const LibIuhFilterBarHeadingText = styled(LibIuhTypography)(({ theme }) =>
  theme.unstable_sx({
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    color: "text.secondary",
    fontSize: "0.72rem",
  }),
);

export const LibIuhFilterBarStatusGroup = styled(LibIuhToggleButtonGroup)(({ theme }) => {
  const isDark = theme.palette.mode === "dark";

  return theme.unstable_sx({
    p: 0.5,
    borderRadius: "99px",
    bgcolor: isDark ? alpha(theme.palette.action.hover, 0.5) : alpha(theme.palette.action.hover, 0.8),
    border: `1px solid ${theme.palette.divider}`,
    gap: 0.5,
    "& .MuiToggleButtonGroup-grouped": {
      border: "none!important",
      borderRadius: "99px!important",
      px: { xs: 1.5, sm: 2 },
      py: 0.5,
      textTransform: "none",
      fontWeight: 600,
      fontSize: "0.78rem",
      color: "text.secondary",
      transition: "all 0.2s ease-in-out",
      "&.Mui-selected": {
        bgcolor: `${theme.palette.primary.main}!important`,
        color: "#fff!important",
        boxShadow: `0 2px 8px ${alpha(theme.palette.primary.main, 0.35)}`,
        fontWeight: 700,
      },
      "&:hover": {
        bgcolor: alpha(theme.palette.primary.main, 0.1),
      },
    },
  });
});

export const LibIuhFilterBarDivider = styled(LibIuhDivider)(({ theme }) =>
  theme.unstable_sx({ display: { xs: "none", lg: "block" }, mx: 0.5 }),
);

export const LibIuhFilterBarFieldGroup = styled(LibIuhStack)(({ theme }) =>
  theme.unstable_sx({
    alignItems: { xs: "stretch", sm: "center" },
    flexWrap: "wrap",
    gap: 1.25,
  }),
);

export const LibIuhFilterBarCompactField = styled(LibIuhTextField)(({ theme }) =>
  theme.unstable_sx({ ...getFieldStyles(theme), width: { xs: "100%", sm: 190 } }),
);

export const LibIuhFilterBarSearchIcon = styled(SearchRoundedIcon)(({ theme }) =>
  theme.unstable_sx({ fontSize: 18, color: "text.secondary" }),
);

export const LibIuhFilterBarClearButton = styled(LibIuhIconButton)(({ theme }) =>
  theme.unstable_sx({ p: 0.25 }),
);

export const LibIuhFilterBarClearIcon = styled(ClearRoundedIcon)(({ theme }) =>
  theme.unstable_sx({ fontSize: 15 }),
);

export const LibIuhFilterBarWideField = styled(LibIuhFilterBarCompactField)(({ theme }) =>
  theme.unstable_sx({ width: { xs: "100%", sm: 210 } }),
);

export const LibIuhFilterBarPlaceholder = styled(LibIuhTypography)(({ theme }) =>
  theme.unstable_sx({ color: "text.secondary", fontWeight: 500, fontSize: "0.82rem" }),
);

export const LibIuhFilterBarValue = styled(LibIuhTypography)(({ theme }) =>
  theme.unstable_sx({ fontWeight: 600, fontSize: "0.82rem" }),
);

export const LibIuhFilterBarPlaceIcon = styled(PlaceOutlinedIcon)(({ theme }) =>
  theme.unstable_sx({ fontSize: 18, color: "text.secondary" }),
);

export const LibIuhFilterBarOptionLabel = styled(LibIuhTypography)(({ theme }) =>
  theme.unstable_sx({ fontWeight: 600 }),
);

export const LibIuhFilterBarTimeIcon = styled(AccessTimeRoundedIcon)(({ theme }) =>
  theme.unstable_sx({ fontSize: 18, color: "text.secondary" }),
);

export const LibIuhFilterBarResetButton = styled(LibIuhButton)(({ theme }) =>
  theme.unstable_sx({
    borderRadius: 2,
    textTransform: "none",
    fontWeight: 600,
    fontSize: "0.78rem",
    py: 0.8,
    px: 1.5,
    borderColor: "divider",
    color: "text.secondary",
    whiteSpace: "nowrap",
    "&:hover": {
      borderColor: "primary.main",
      color: "primary.main",
      bgcolor: alpha(theme.palette.primary.main, 0.05),
    },
  }),
);

export const LibIuhFilterBarResetIcon = styled(RestartAltRoundedIcon)(({ theme }) =>
  theme.unstable_sx({ fontSize: 16 }),
);
