"use client";

import { alpha, styled } from "@mui/material/styles";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import {
  LibIuhAlert,
  LibIuhBox,
  LibIuhButton,
  LibIuhDialog,
  LibIuhDialogActions,
  LibIuhDialogContent,
  LibIuhDialogTitle,
  LibIuhListItem,
  LibIuhListItemIcon,
  LibIuhPaper,
  LibIuhStack,
  LibIuhTypography,
} from "./primitives";

export const LibIuhScheduleDialog = {
  Root: styled(LibIuhDialog)(({ theme }) => theme.unstable_sx({
    "& .MuiDialog-paper": {
      borderRadius: 3,
      bgcolor: "background.paper",
      backgroundImage: "none",
    },
  })),
  Header: styled(LibIuhDialogTitle)(({ theme }) =>
    theme.unstable_sx({ m: 0, p: 2.5, display: "flex", alignItems: "center", justifyContent: "space-between" }),
  ),
  HeaderGroup: styled(LibIuhStack)(({ theme }) =>
    theme.unstable_sx({ alignItems: "center" }),
  ),
  HeaderIcon: styled(LibIuhBox)(({ theme }) =>
    theme.unstable_sx({
      width: 38,
      height: 38,
      borderRadius: 2,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      bgcolor: alpha(theme.palette.primary.main, 0.1),
      color: "primary.main",
    }),
  ),
  Heading: styled(LibIuhTypography)(({ theme }) =>
    theme.unstable_sx({ fontWeight: 800, fontSize: "1.1rem" }),
  ),
  Content: styled(LibIuhDialogContent)(({ theme }) =>
    theme.unstable_sx({ p: 2.5 }),
  ),
  SummaryPanel: styled(LibIuhPaper)(({ theme }) =>
    theme.unstable_sx({
      p: 2,
      borderRadius: 2.5,
      bgcolor: theme.palette.mode === "dark" ? alpha(theme.palette.background.default, 0.6) : alpha(theme.palette.action.hover, 0.3),
    }),
  ),
  Comparison: styled(LibIuhStack)(({ theme }) =>
    theme.unstable_sx({ alignItems: "center", justifyContent: "space-around" }),
  ),
  Summary: styled(LibIuhBox)(({ theme }) =>
    theme.unstable_sx({ textAlign: "center" }),
  ),
  SummaryCaption: styled(LibIuhTypography)(({ theme }) =>
    theme.unstable_sx({ fontWeight: 700, color: "text.secondary", textTransform: "uppercase" }),
  ),
  SourceDate: styled(LibIuhTypography)(({ theme }) =>
    theme.unstable_sx({ fontWeight: 800, color: "primary.main" }),
  ),
  ComparisonArrow: styled(ArrowForwardRoundedIcon)(({ theme }) =>
    theme.unstable_sx({ color: "text.secondary", transform: { xs: "rotate(90deg)", sm: "none" } }),
  ),
  TargetDate: styled(LibIuhTypography)(({ theme }) =>
    theme.unstable_sx({ fontWeight: 800, color: "secondary.main" }),
  ),
  Feedback: styled(LibIuhAlert)(({ theme }) =>
    theme.unstable_sx({ borderRadius: 2 }),
  ),
  SelectionBar: styled(LibIuhStack)(({ theme }) =>
    theme.unstable_sx({ justifyContent: "space-between", alignItems: { sm: "center" } }),
  ),
  OptionLabel: styled(LibIuhTypography)(({ theme }) =>
    theme.unstable_sx({ fontWeight: 600, fontSize: "0.85rem" }),
  ),
  SelectionButton: styled(LibIuhButton)(({ theme }) =>
    theme.unstable_sx({ textTransform: "none", fontWeight: 600 }),
  ),
  Loading: styled(LibIuhBox)(({ theme }) =>
    theme.unstable_sx({ py: 6, display: "flex", flexDirection: "column", alignItems: "center", gap: 1.5 }),
  ),
  EmptyPanel: styled(LibIuhPaper)(({ theme }) =>
    theme.unstable_sx({ p: 4, textAlign: "center", borderRadius: 2 }),
  ),
  EmptyHeading: styled(LibIuhTypography)(({ theme }) =>
    theme.unstable_sx({ fontWeight: 700, color: "text.secondary" }),
  ),
  ScrollPanel: styled(LibIuhPaper)(({ theme }) =>
    theme.unstable_sx({
      maxHeight: 340,
      overflowY: "auto",
      borderRadius: 2,
      borderColor: "divider",
    }),
  ),
  SelectionRow: styled(LibIuhListItem)(({ theme }) =>
    theme.unstable_sx({
      py: 1,
      px: 1.5,
      "&[data-state=selected]": { bgcolor: alpha(theme.palette.primary.main, 0.03) },
      "&[data-state=skipped]": {
        opacity: 0.5,
        bgcolor: alpha(theme.palette.action.disabledBackground, 0.1),
      },
    }),
  ),
  SelectionIcon: styled(LibIuhListItemIcon)(({ theme }) =>
    theme.unstable_sx({ minWidth: 36 }),
  ),
  RowContent: styled(LibIuhBox)(({ theme }) =>
    theme.unstable_sx({ flex: 1, minWidth: 0 }),
  ),
  RowHeading: styled(LibIuhStack)(({ theme }) =>
    theme.unstable_sx({ alignItems: "center", flexWrap: "wrap" }),
  ),
  RowTitle: styled(LibIuhTypography)(({ theme }) =>
    theme.unstable_sx({ fontWeight: 700 }),
  ),
  Tag: styled(LibIuhTypography)(({ theme }) =>
    theme.unstable_sx({ px: 0.8, py: 0.2, borderRadius: 1, bgcolor: "action.hover", fontWeight: 600 }),
  ),
  RowDetails: styled(LibIuhStack)(({ theme }) =>
    theme.unstable_sx({ alignItems: "center", mt: 0.25 }),
  ),
  Warning: styled(LibIuhBox)(({ theme }) =>
    theme.unstable_sx({ display: "inline-flex", alignItems: "center", gap: 0.5, color: "warning.main" }),
  ),
  WarningIcon: styled(WarningAmberRoundedIcon)(({ theme }) =>
    theme.unstable_sx({ fontSize: 13 }),
  ),
  WarningLabel: styled(LibIuhTypography)(({ theme }) =>
    theme.unstable_sx({ fontWeight: 700, fontSize: "0.68rem" }),
  ),
  Footer: styled(LibIuhDialogActions)(({ theme }) =>
    theme.unstable_sx({ p: 2, px: 2.5, justifyContent: "space-between" }),
  ),
  CancelButton: styled(LibIuhButton)(({ theme }) =>
    theme.unstable_sx({ borderRadius: 2 }),
  ),
  ConfirmButton: styled(LibIuhButton)(({ theme }) =>
    theme.unstable_sx({
      borderRadius: 2,
      fontWeight: 700,
      bgcolor: "primary.main",
      "&:hover": { bgcolor: "primary.dark" },
    }),
  ),
  ConfirmIcon: styled(ContentCopyRoundedIcon)(({ theme }) =>
    theme.unstable_sx({ fontSize: 18 }),
  ),
};
