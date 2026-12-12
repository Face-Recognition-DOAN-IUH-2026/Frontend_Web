import type { Theme } from "@mui/material/styles";
import { LIB_IUH_COLORS as C, LIB_IUH_FONT_FAMILY } from "@/constants/colors";
import { LIB_IUH_DESIGN as D } from "@/constants/design";

/** Stronger than page sx so shared controls retain the reviewed Figma measurements. */
export const libIuhButtonStyles = (theme: Theme) => ({
  "&&&&[data-appearance=solid].MuiButton-containedPrimary:not(.Mui-disabled)": {
    backgroundColor: theme.palette.primary.main, color: theme.palette.primary.contrastText,
    border: "none", backgroundImage: "none", boxShadow: "none",
    "&:hover": { backgroundColor: theme.palette.primary.dark },
  },
  "&&&&[data-appearance=solid].MuiButton-containedWarning:not(.Mui-disabled)": {
    backgroundColor: C.orange, color: C.white,
    border: "none", backgroundImage: "none", boxShadow: "none",
    "&:hover": { backgroundColor: C.orangeDark },
  },
  "&&": {
    fontFamily: LIB_IUH_FONT_FAMILY,
    fontSize: D.button.fontSize,
    fontWeight: D.button.fontWeight,
    lineHeight: `${D.button.lineHeight}px`,
    letterSpacing: 0,
    textTransform: "none" as const,
    borderRadius: D.radius,
    minHeight: D.button.height,
    height: D.button.height,
    whiteSpace: "nowrap" as const,
    padding: D.button.padding,
    backgroundImage: "none",
    boxShadow: "none",
    "&:hover, &:focus, &:focus-visible, &:active, &.Mui-focusVisible": {
      boxShadow: "none", transform: "none", backgroundImage: "none",
    },
    "&:focus-visible": { outline: "2px solid " + theme.palette.primary.main, outlineOffset: 2 },
    "&.MuiButton-containedPrimary": {
      backgroundColor: theme.palette.primary.main, color: theme.palette.primary.contrastText,
      "&:hover": { backgroundColor: theme.palette.primary.dark },
    },
    "&.MuiButton-outlinedPrimary": {
      color: theme.palette.primary.main, border: "1px solid " + theme.palette.primary.main,
      backgroundColor: "transparent", padding: "7px 11px",
    },
    "&.MuiButton-containedWarning:not(.Mui-disabled)": {
      color: C.white,
      "& .MuiButton-startIcon, & .MuiButton-endIcon, & .MuiSvgIcon-root": { color: "inherit" },
    },
    "& .MuiButton-startIcon, & .MuiButton-endIcon": { margin: 0 },
    "& .MuiButton-startIcon": { marginRight: 8 },
    "& .MuiButton-endIcon": { marginLeft: 8 },
    "& .MuiButton-startIcon > *:nth-of-type(1), & .MuiButton-endIcon > *:nth-of-type(1)": {
      fontSize: D.button.iconSize,
    },
    "&.Mui-disabled": {
      color: theme.palette.action.disabled,
      backgroundColor: theme.palette.action.disabledBackground,
      borderColor: theme.palette.divider,
      boxShadow: "none",
    },
  },
});

export const libIuhTableCellStyles = (theme: Theme) => ({
  fontFamily: LIB_IUH_FONT_FAMILY,
  fontSize: D.table.fontSize,
  fontWeight: D.fontWeight.medium,
  lineHeight: "1.43",
  letterSpacing: "0.17px",
  padding: "4px 16px",
  borderBottom: "1px solid " + theme.palette.divider,
  color: theme.palette.mode === "dark" ? C.darkText : C.heading,
  boxShadow: "none",
});

export const libIuhTableHeadStyles = (theme: Theme) => ({
  "& .MuiTableRow-root": { height: D.table.headerHeight },
  "& .MuiTableCell-head .MuiCheckbox-root": { width: 24, height: 24, padding: 0, verticalAlign: "top" as const },
  "& .MuiTableCell-head": {
    height: D.table.headerHeight,
    padding: "7px 16px",
    whiteSpace: "nowrap" as const,
    fontFamily: LIB_IUH_FONT_FAMILY,
    fontSize: D.fontSize.body,
    fontWeight: D.fontWeight.semiBold,
    lineHeight: "24px",
    letterSpacing: "0.17px",
    textTransform: "none" as const,
    color: theme.palette.mode === "dark" ? C.darkText : C.heading,
    backgroundColor: theme.palette.mode === "dark" ? C.darkBorder : C.tableHeader,
    borderRight: "1px solid " + theme.palette.divider,
    borderBottom: "1px solid " + theme.palette.divider,
    boxShadow: "none",
  },
});

export const libIuhTableStyles = (theme: Theme) => ({
  "&&": {
    fontFamily: LIB_IUH_FONT_FAMILY,
    borderCollapse: "collapse" as const,
    color: theme.palette.mode === "dark" ? C.darkText : C.heading,
    boxShadow: "none",
    "& .MuiTableCell-root": libIuhTableCellStyles(theme),
    ...libIuhTableHeadStyles(theme),
    "& .MuiTableBody-root .MuiTableRow-root": { height: D.table.rowHeight, backgroundColor: theme.palette.background.paper },
    "& .MuiTableBody-root .MuiTableCell-body": { backgroundColor: theme.palette.background.paper },
    "& .MuiTableBody-root .MuiTableRow-hover:hover, & .MuiTableBody-root .MuiTableRow-hover:hover .MuiTableCell-body": { backgroundColor: theme.palette.background.paper },
    "& .MuiTableCell-body .MuiTypography-body1, & .MuiTableCell-body .MuiTypography-body2": {
      fontFamily: LIB_IUH_FONT_FAMILY, fontSize: D.fontSize.body,
      fontWeight: D.fontWeight.medium, lineHeight: "1.43", letterSpacing: "0.17px",
    },
    "& .MuiTableCell-body .MuiTypography-caption": {
      fontFamily: LIB_IUH_FONT_FAMILY, fontSize: D.fontSize.small, fontWeight: D.fontWeight.regular,
      lineHeight: "20px", letterSpacing: "0.17px",
      color: theme.palette.mode === "dark" ? C.darkSecondary : C.tableSecondary,
    },
    "& .MuiTableCell-alignCenter, & .MuiTableCell-alignRight, & .LibIuhTable-numericCell": {
      fontSize: D.table.numericFontSize, fontWeight: D.fontWeight.regular, lineHeight: "20px",
    },
    "& .MuiTableCell-alignCenter .MuiTypography-body2, & .MuiTableCell-alignRight .MuiTypography-body2, & .LibIuhTable-numericCell .MuiTypography-body2": {
      fontSize: D.table.numericFontSize, fontWeight: D.fontWeight.regular, lineHeight: "20px",
    },
    "& .MuiTableCell-head.MuiTableCell-alignCenter, & .MuiTableCell-head.MuiTableCell-alignRight": {
      fontSize: D.fontSize.body, fontWeight: D.fontWeight.semiBold, lineHeight: "24px",
    },
    "& .MuiTableCell-body a": {
      color: theme.palette.primary.main, fontSize: D.fontSize.body,
      fontWeight: D.fontWeight.semiBold, textDecoration: "none",
    },
    "& .MuiTableCell-body .MuiChip-root": {
      fontFamily: LIB_IUH_FONT_FAMILY, borderRadius: D.radius,
      height: 29, fontSize: D.fontSize.small, fontWeight: D.fontWeight.medium, boxShadow: "none",
      "& .MuiChip-label": { padding: "4px 12px" },
    },
    "& .MuiTableCell-body .MuiChip-colorSuccess": {
      color: theme.palette.mode === "dark" ? C.darkSuccess : C.success,
      backgroundColor: theme.palette.mode === "dark" ? C.darkBorder : C.successLight,
    },
    "& .MuiTableCell-body .MuiChip-colorWarning": {
      color: C.warning, backgroundColor: theme.palette.mode === "dark" ? C.darkBorder : C.warningLight,
    },
    "& .MuiTableCell-body .MuiChip-colorError": {
      color: theme.palette.mode === "dark" ? C.darkError : C.error,
      backgroundColor: theme.palette.mode === "dark" ? C.darkBorder : C.errorLight,
    },
    "& .MuiTableCell-body .MuiIconButton-root": {
      width: 32, height: 32, padding: 6, borderRadius: D.radius,
      boxShadow: "none", color: theme.palette.text.secondary,
      "& .MuiSvgIcon-root": { fontSize: 20 },
    },
    "& .MuiTableSortLabel-root": {
      color: "inherit", font: "inherit", height: 24, verticalAlign: "top" as const,
      "& .MuiTableSortLabel-icon": { fontSize: 16, opacity: 1 },
      "&.Mui-active": { color: "inherit" },
    },
    "& .MuiTableRow-hover:hover": { backgroundColor: theme.palette.background.paper },
  },
});

export const libIuhTablePaginationStyles = (theme: Theme) => ({
  "&&": {
    color: theme.palette.text.secondary,
    border: "1px solid " + theme.palette.divider,
    backgroundColor: theme.palette.background.paper,
    marginTop: 0,
    width: "100%",
    boxSizing: "border-box" as const,
    minHeight: D.table.footerHeight,
    "& .MuiTablePagination-toolbar": { minHeight: D.table.footerHeight, padding: "2px 8px 2px 16px", gap: 8 },
    "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows, & .MuiTablePagination-select": {
      fontFamily: LIB_IUH_FONT_FAMILY, fontSize: D.fontSize.caption,
      fontWeight: D.fontWeight.regular, lineHeight: "20px", letterSpacing: "0.4px", margin: 0,
    },
    "& .MuiTablePagination-input": { margin: 0 },
    "& .MuiTablePagination-actions": { marginLeft: 16, display: "flex" },
    [theme.breakpoints.down("sm")]: {
      "& .MuiTablePagination-toolbar": { flexWrap: "wrap" as const, justifyContent: "flex-end", padding: "8px", gap: 8 },
      "& .MuiTablePagination-spacer": { display: "none" },
      "& .MuiTablePagination-selectLabel": { marginRight: "auto" },
      "& .MuiTablePagination-displayedRows": { flexBasis: "calc(100% - 96px)", textAlign: "right" as const },
      "& .MuiTablePagination-actions": { marginLeft: 0 },
    },
    "& .MuiIconButton-root": { width: 40, height: 40, padding: 8, boxShadow: "none", borderRadius: "50%" },
  },
});
