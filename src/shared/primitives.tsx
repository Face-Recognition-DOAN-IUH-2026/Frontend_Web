"use client";
import { createContext, forwardRef, useContext } from "react";
import type { TableBodyProps, TableCellProps, TableHeadProps } from "@mui/material";
import { libIuhTableContent } from "./table-content";
import { styled } from "@mui/material/styles";
import { Box, Stack, Button, IconButton, ButtonBase, Paper, Card, CardContent, CardActions, CardHeader, Typography, TextField, OutlinedInput, InputLabel, InputAdornment, FormControl, FormControlLabel, FormHelperText, Select, MenuItem, Checkbox, Radio, RadioGroup, Switch, Chip, Tabs, Tab, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TablePagination, TableSortLabel, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Divider, Avatar, AvatarGroup, Badge, Tooltip, Alert, AlertTitle, Snackbar, LinearProgress, CircularProgress, Skeleton, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Drawer, AppBar, Toolbar, Menu, Popover, Pagination, Autocomplete, Accordion, AccordionSummary, AccordionDetails, Link, Slider, ToggleButton, ToggleButtonGroup, Grid, Container } from "@mui/material";
import { LIB_IUH_COLORS as C, LIB_IUH_FONT_FAMILY } from "@/constants/colors";
import { LIB_IUH_DESIGN as D } from "@/constants/design";
import { libIuhButtonStyles, libIuhTableStyles, libIuhTableCellStyles, libIuhTableHeadStyles, libIuhTablePaginationStyles } from "./lib-iuh-styles";

// Preserve the MUI polymorphic API, refs, slots and generic props.
export const LibIuhBox = styled(Box, { name: "LibIuhBox", slot: "Root" })({minWidth: 0}) as typeof Box;
export const LibIuhStack = styled(Stack, { name: "LibIuhStack", slot: "Root" })({ minWidth: 0 }) as typeof Stack;
export const LibIuhButton = styled(Button, { name: "LibIuhButton", slot: "Root" })(({ theme }) => libIuhButtonStyles(theme)) as typeof Button;
export const LibIuhIconButton = styled(IconButton, { name: "LibIuhIconButton", slot: "Root" })({ "&&": { borderRadius: D.radius, boxShadow: "none", "&:hover, &:focus-visible, &:active": { boxShadow: "none" } } }) as typeof IconButton;
export const LibIuhButtonBase = styled(ButtonBase, { name: "LibIuhButtonBase", slot: "Root" })({}) as typeof ButtonBase;
export const LibIuhPaper = styled(Paper, { name: "LibIuhPaper", slot: "Root" })(({ theme }) => ({ backgroundImage: "none", borderColor: theme.palette.divider, "&&": { boxShadow: "none", borderRadius: D.radius, "&:hover": { boxShadow: "none" } } })) as typeof Paper;
export const LibIuhCard = styled(Card, { name: "LibIuhCard", slot: "Root" })(({ theme }) => ({ backgroundImage: "none", borderColor: theme.palette.divider, "&&": { boxShadow: "none", borderRadius: D.radius, "&:hover": { boxShadow: "none" } } })) as typeof Card;
export const LibIuhCardContent = styled(CardContent, { name: "LibIuhCardContent", slot: "Root" })({}) as typeof CardContent;
export const LibIuhCardActions = styled(CardActions, { name: "LibIuhCardActions", slot: "Root" })({}) as typeof CardActions;
export const LibIuhCardHeader = styled(CardHeader, { name: "LibIuhCardHeader", slot: "Root" })({}) as typeof CardHeader;
export const LibIuhTypography = styled(Typography, { name: "LibIuhTypography", slot: "Root" })({
  fontFamily: LIB_IUH_FONT_FAMILY,
  "&.MuiTypography-body1": { fontSize: D.fontSize.body, lineHeight: 1.5 },
  "&.MuiTypography-body2": { fontSize: D.fontSize.small, lineHeight: 1.5 },
  "&.MuiTypography-caption": { fontSize: D.fontSize.caption, lineHeight: 1.5 },
  "&.MuiTypography-overline": { fontSize: D.fontSize.caption, lineHeight: 1.5, fontWeight: D.fontWeight.semiBold, letterSpacing: 0 },
  "&.MuiTypography-h5, &.MuiTypography-h4": { fontSize: D.fontSize.title, lineHeight: 1.5 },
  "&.MuiTypography-h6": { fontSize: D.fontSize.subtitle, lineHeight: 1.5 },
}) as typeof Typography;
export const LibIuhCenteredStack = styled(LibIuhStack)({ alignItems: "center" }) as typeof Stack;
export const LibIuhSpacedStack = styled(LibIuhCenteredStack)({ justifyContent: "space-between" }) as typeof Stack;
export const LibIuhStartAlignedStack = styled(LibIuhStack)({ alignItems: "flex-start" }) as typeof Stack;
export const LibIuhFlexibleBox = styled(LibIuhBox)({ flex: 1 }) as typeof Box;
export const LibIuhBoldText = styled(LibIuhTypography)({ fontWeight: D.fontWeight.bold }) as typeof Typography;
export const LibIuhSemiboldText = styled(LibIuhTypography)({ fontWeight: D.fontWeight.semiBold }) as typeof Typography;
export const LibIuhMonospaceText = styled(LibIuhTypography)({ fontFamily: "monospace" }) as typeof Typography;

export const LibIuhTextField = styled(TextField, { name: "LibIuhTextField", slot: "Root" })(({ theme }) => ({ "& .MuiOutlinedInput-root": { borderRadius: D.radius, fontSize: D.fontSize.body }, "& .MuiInputBase-input::placeholder": { color: C.muted, opacity: 1 }, "& .MuiInputBase-input": { fontWeight: D.fontWeight.regular } })) as typeof TextField;
export const LibIuhOutlinedInput = Object.assign(styled(OutlinedInput, { name: "LibIuhOutlinedInput", slot: "Root" })({}), { muiName: OutlinedInput.muiName }) as typeof OutlinedInput;
export const LibIuhInputLabel = styled(InputLabel, { name: "LibIuhInputLabel", slot: "Root" })({}) as typeof InputLabel;
export const LibIuhInputAdornment = styled(InputAdornment, { name: "LibIuhInputAdornment", slot: "Root" })({}) as typeof InputAdornment;
export const LibIuhFormControl = styled(FormControl, { name: "LibIuhFormControl", slot: "Root" })({}) as typeof FormControl;
export const LibIuhFormControlLabel = styled(FormControlLabel, { name: "LibIuhFormControlLabel", slot: "Root" })({}) as typeof FormControlLabel;
export const LibIuhFormHelperText = styled(FormHelperText, { name: "LibIuhFormHelperText", slot: "Root" })({}) as typeof FormHelperText;
export const LibIuhSelect = Object.assign(styled(Select, { name: "LibIuhSelect", slot: "Root" })({}), { muiName: Select.muiName }) as typeof Select;
export const LibIuhMenuItem = styled(MenuItem, { name: "LibIuhMenuItem", slot: "Root" })({}) as typeof MenuItem;
export const LibIuhCheckbox = styled(Checkbox, { name: "LibIuhCheckbox", slot: "Root" })({}) as typeof Checkbox;
export const LibIuhRadio = styled(Radio, { name: "LibIuhRadio", slot: "Root" })({}) as typeof Radio;
export const LibIuhRadioGroup = styled(RadioGroup, { name: "LibIuhRadioGroup", slot: "Root" })({}) as typeof RadioGroup;
export const LibIuhSwitch = styled(Switch, { name: "LibIuhSwitch", slot: "Root" })({}) as typeof Switch;
export const LibIuhChip = styled(Chip, { name: "LibIuhChip", slot: "Root" })({ borderRadius: D.radius, fontWeight: D.fontWeight.medium, fontSize: D.fontSize.small }) as typeof Chip;
export const LibIuhTabs = styled(Tabs, { name: "LibIuhTabs", slot: "Root" })(({ theme }) => ({ minHeight: 52, borderBottom: "1px solid " + theme.palette.divider, "& .MuiTabs-indicator": { height: 2, backgroundColor: theme.palette.text.secondary } })) as typeof Tabs;
export const LibIuhTab = styled(Tab, { name: "LibIuhTab", slot: "Root" })({ "&&": { minHeight: 52, textTransform: "uppercase", fontFamily: LIB_IUH_FONT_FAMILY, fontSize: D.fontSize.body, fontWeight: D.fontWeight.semiBold, letterSpacing: "0.4px" } }) as typeof Tab;
export const LibIuhTable = styled(Table, { name: "LibIuhTable", slot: "Root" })(({ theme }) => libIuhTableStyles(theme)) as typeof Table;
const LibIuhTableBodyRoot = styled(TableBody, { name: "LibIuhTableBody", slot: "Root" })({}) as typeof TableBody;
const LibIuhTableCellRoot = styled(TableCell, { name: "LibIuhTableCell", slot: "Root" })(({ theme }) => libIuhTableCellStyles(theme)) as typeof TableCell;
export const LibIuhTableContainer = styled(TableContainer, { name: "LibIuhTableContainer", slot: "Root" })(({ theme }) => ({ "&&": { border: "1px solid " + theme.palette.divider, borderRadius: 0, boxShadow: "none" } })) as typeof TableContainer;
const LibIuhTableHeadRoot = styled(TableHead, { name: "LibIuhTableHead", slot: "Root" })(({ theme }) => libIuhTableHeadStyles(theme)) as typeof TableHead;
const LibIuhTableBodyContext = createContext(false);
export const LibIuhTableBody = forwardRef<HTMLTableSectionElement, TableBodyProps>(function LibIuhTableBody(props, ref) {
  return <LibIuhTableBodyContext.Provider value={true}><LibIuhTableBodyRoot {...props} ref={ref} /></LibIuhTableBodyContext.Provider>;
}) as typeof TableBody;
export const LibIuhTableHead = forwardRef<HTMLTableSectionElement, TableHeadProps>(function LibIuhTableHead(props, ref) {
  return <LibIuhTableBodyContext.Provider value={false}><LibIuhTableHeadRoot {...props} ref={ref} /></LibIuhTableBodyContext.Provider>;
}) as typeof TableHead;
export const LibIuhTableCell = forwardRef<HTMLTableCellElement, TableCellProps>(function LibIuhTableCell({ children, ...props }, ref) {
  const inBody = useContext(LibIuhTableBodyContext);
  const isControl = props.padding === "checkbox" || (props as Record<string, unknown>)["data-column-role"] === "actions";
  return <LibIuhTableCellRoot {...props} ref={ref}>{inBody && props.variant !== "head" && !isControl ? libIuhTableContent(children) : children}</LibIuhTableCellRoot>;
}) as typeof TableCell;
export const LibIuhTableRow = styled(TableRow, { name: "LibIuhTableRow", slot: "Root" })({ "&.MuiTableRow-root": { height: D.table.rowHeight }, "&.MuiTableRow-head": { height: D.table.headerHeight } }) as typeof TableRow;
export const LibIuhTablePagination = styled(TablePagination, { name: "LibIuhTablePagination", slot: "Root" })(({ theme }) => libIuhTablePaginationStyles(theme)) as typeof TablePagination;
export const LibIuhTableSortLabel = styled(TableSortLabel, { name: "LibIuhTableSortLabel", slot: "Root" })({}) as typeof TableSortLabel;
export const LibIuhDialog = styled(Dialog, { name: "LibIuhDialog", slot: "Root" })({ "& .MuiDialog-paper": { borderRadius: 8, backgroundImage: "none" } }) as typeof Dialog;
export const LibIuhDialogTitle = styled(DialogTitle, { name: "LibIuhDialogTitle", slot: "Root" })({ fontSize: 20, fontWeight: 600, padding: "20px 24px" }) as typeof DialogTitle;
export const LibIuhDialogContent = styled(DialogContent, { name: "LibIuhDialogContent", slot: "Root" })({}) as typeof DialogContent;
export const LibIuhDialogContentText = styled(DialogContentText, { name: "LibIuhDialogContentText", slot: "Root" })({}) as typeof DialogContentText;
export const LibIuhDialogActions = styled(DialogActions, { name: "LibIuhDialogActions", slot: "Root" })({ padding: "16px 24px", gap: 8 }) as typeof DialogActions;
export const LibIuhDivider = styled(Divider, { name: "LibIuhDivider", slot: "Root" })({}) as typeof Divider;
export const LibIuhAvatar = styled(Avatar, { name: "LibIuhAvatar", slot: "Root" })({}) as typeof Avatar;
export const LibIuhAvatarGroup = styled(AvatarGroup, { name: "LibIuhAvatarGroup", slot: "Root" })({}) as typeof AvatarGroup;
export const LibIuhBadge = styled(Badge, { name: "LibIuhBadge", slot: "Root" })({}) as typeof Badge;
export const LibIuhTooltip = styled(Tooltip, { name: "LibIuhTooltip", slot: "Root" })({}) as typeof Tooltip;
export const LibIuhAlert = styled(Alert, { name: "LibIuhAlert", slot: "Root" })({}) as typeof Alert;
export const LibIuhAlertTitle = styled(AlertTitle, { name: "LibIuhAlertTitle", slot: "Root" })({}) as typeof AlertTitle;
export const LibIuhSnackbar = styled(Snackbar, { name: "LibIuhSnackbar", slot: "Root" })({}) as typeof Snackbar;
export const LibIuhLinearProgress = styled(LinearProgress, { name: "LibIuhLinearProgress", slot: "Root" })({}) as typeof LinearProgress;
export const LibIuhCircularProgress = styled(CircularProgress, { name: "LibIuhCircularProgress", slot: "Root" })({}) as typeof CircularProgress;
export const LibIuhSkeleton = styled(Skeleton, { name: "LibIuhSkeleton", slot: "Root" })({}) as typeof Skeleton;
export const LibIuhList = styled(List, { name: "LibIuhList", slot: "Root" })({}) as typeof List;
export const LibIuhListItem = styled(ListItem, { name: "LibIuhListItem", slot: "Root" })({}) as typeof ListItem;
export const LibIuhListItemButton = styled(ListItemButton, { name: "LibIuhListItemButton", slot: "Root" })({}) as typeof ListItemButton;
export const LibIuhListItemIcon = styled(ListItemIcon, { name: "LibIuhListItemIcon", slot: "Root" })({}) as typeof ListItemIcon;
export const LibIuhListItemText = styled(ListItemText, { name: "LibIuhListItemText", slot: "Root" })({}) as typeof ListItemText;
export const LibIuhDrawer = styled(Drawer, { name: "LibIuhDrawer", slot: "Root" })(({ theme }) => ({ "& .MuiDrawer-paper": { backgroundColor: theme.palette.background.paper, color: theme.palette.text.primary, backgroundImage: "none" } })) as typeof Drawer;
export const LibIuhAppBar = styled(AppBar, { name: "LibIuhAppBar", slot: "Root" })(({ theme }) => ({ backgroundColor: theme.palette.background.paper, color: theme.palette.text.primary, boxShadow: "none" })) as typeof AppBar;
export const LibIuhToolbar = styled(Toolbar, { name: "LibIuhToolbar", slot: "Root" })({ minHeight: 68 }) as typeof Toolbar;
export const LibIuhMenu = styled(Menu, { name: "LibIuhMenu", slot: "Root" })({}) as typeof Menu;
export const LibIuhPopover = styled(Popover, { name: "LibIuhPopover", slot: "Root" })({}) as typeof Popover;
export const LibIuhPagination = styled(Pagination, { name: "LibIuhPagination", slot: "Root" })({}) as typeof Pagination;
export const LibIuhAutocomplete = styled(Autocomplete, { name: "LibIuhAutocomplete", slot: "Root" })({}) as typeof Autocomplete;
export const LibIuhAccordion = styled(Accordion, { name: "LibIuhAccordion", slot: "Root" })({}) as typeof Accordion;
export const LibIuhAccordionSummary = styled(AccordionSummary, { name: "LibIuhAccordionSummary", slot: "Root" })({}) as typeof AccordionSummary;
export const LibIuhAccordionDetails = styled(AccordionDetails, { name: "LibIuhAccordionDetails", slot: "Root" })({}) as typeof AccordionDetails;
export const LibIuhLink = styled(Link, { name: "LibIuhLink", slot: "Root" })({}) as typeof Link;
export const LibIuhSlider = styled(Slider, { name: "LibIuhSlider", slot: "Root" })({}) as typeof Slider;
export const LibIuhToggleButton = styled(ToggleButton, { name: "LibIuhToggleButton", slot: "Root" })({}) as typeof ToggleButton;
export const LibIuhToggleButtonGroup = styled(ToggleButtonGroup, { name: "LibIuhToggleButtonGroup", slot: "Root" })({}) as typeof ToggleButtonGroup;
export const LibIuhGrid = styled(Grid, { name: "LibIuhGrid", slot: "Root" })({}) as typeof Grid;
export const LibIuhContainer = styled(Container, { name: "LibIuhContainer", slot: "Root" })({}) as typeof Container;


// Primary and secondary row text follow the named Figma table styles.
export const LibIuhTablePrimaryText = styled(Typography, { name: "LibIuhTablePrimaryText", slot: "Root" })(({ theme }) => ({
  "&&&&": { fontFamily: LIB_IUH_FONT_FAMILY, fontSize: D.fontSize.body, fontWeight: D.fontWeight.semiBold,
    lineHeight: "1.43", letterSpacing: "0.17px", color: theme.palette.primary.main,
    whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", display: "block" },
})) as typeof Typography;

export {
  CardActionArea as LibIuhCardActionArea,
  Collapse as LibIuhCollapse,
  Fade as LibIuhFade,
  ListItemAvatar as LibIuhListItemAvatar,
  ListSubheader as LibIuhListSubheader,
  Slide as LibIuhSlide,
  Step as LibIuhStep,
  StepButton as LibIuhStepButton,
  StepLabel as LibIuhStepLabel,
  Stepper as LibIuhStepper,
} from "@mui/material";

export const LibIuhBoldTableCell = styled(LibIuhTableCell)({ fontWeight: D.fontWeight.bold }) as typeof LibIuhTableCell;
export const LibIuhSemiboldTableCell = styled(LibIuhTableCell)({ fontWeight: D.fontWeight.semiBold }) as typeof LibIuhTableCell;
export const LibIuhJustifiedStack = styled(LibIuhStack)({ justifyContent: "space-between" }) as typeof LibIuhStack;
export const LibIuhWrappingStack = styled(LibIuhStack)({ alignItems: "center", flexWrap: "wrap" }) as typeof LibIuhStack;
export const LibIuhCompactChip = styled(LibIuhChip)({ fontSize: 11, height: 20 }) as typeof LibIuhChip;
export const LibIuhSemiboldChip = styled(LibIuhChip)({ fontWeight: D.fontWeight.semiBold }) as typeof LibIuhChip;
export const LibIuhBoldChip = styled(LibIuhChip)({ fontWeight: D.fontWeight.bold }) as typeof LibIuhChip;
export const LibIuhBlockText = styled(LibIuhTypography)({ display: "block" }) as typeof LibIuhTypography;
export const LibIuhInlineRow = styled(LibIuhBox)(({ theme }) => ({ display: "flex", alignItems: "center", gap: theme.spacing(1) })) as typeof LibIuhBox;
