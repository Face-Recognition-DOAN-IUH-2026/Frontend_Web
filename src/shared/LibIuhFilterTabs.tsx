"use client";

import { useId, type ReactNode } from "react";
import { styled } from "@mui/material/styles";
import { LibIuhBox, LibIuhTabs, LibIuhTab } from "./primitives";
import { LIB_IUH_COLORS as C } from "@/constants/colors";

const boxLayoutSx = { display: "inline-flex", alignItems: "center", gap: 1, whiteSpace: "nowrap" } as const;

export interface LibIuhFilterOption<Value extends string = string> {
  value: Value;
  label: ReactNode;
  count?: number;
  tone?: "primary" | "success" | "warning" | "error";
  disabled?: boolean;
}
const LibIuhFilterRoot = styled(LibIuhTabs)(({ theme }) => ({
  "&&": { minHeight: 52, width: "100%", backgroundColor: theme.palette.background.paper},
  "& .MuiTabs-list, & .MuiTabs-flexContainer": { minWidth: "100%" },
  "& .MuiTabs-indicator": { height: 2, backgroundColor: theme.palette.text.secondary },
}));
const LibIuhFilterTab = styled(LibIuhTab)(({ theme }) => ({
  "&&&&": { flex: 1, minWidth: "max-content", minHeight: 52, padding: "9px 16px", fontSize: 16, fontWeight: 600,
    lineHeight: "24px", letterSpacing: "0.4px", color: theme.palette.text.primary },
  [theme.breakpoints.down("sm")]: { "&&&&": { flex: "0 0 auto", minWidth: "max-content" } },
}));
const LibIuhFilterCount = styled("span")(({ theme }) => ({
  display: "inline-flex", justifyContent: "center", alignItems: "center",
  minWidth: 28, height: 28, padding: "4px 8px", borderRadius: 99, fontSize: 14, fontWeight: 600, lineHeight: "20px",
  backgroundColor: theme.palette.mode === "dark" ? C.darkBorder : C.primaryLight, color: C.primary,
  '&[data-tone="success"]': { backgroundColor: theme.palette.mode === "dark" ? C.darkBorder : C.successLight, color: C.success },
  '&[data-tone="warning"]': { backgroundColor: theme.palette.mode === "dark" ? C.darkBorder : C.warningLight, color: C.warning },
  '&[data-tone="error"]': { backgroundColor: theme.palette.mode === "dark" ? C.darkBorder : C.errorLight, color: C.error },
}));
export default function LibIuhFilterTabs<Value extends string>({
  value, onChange, options, label = "Lọc dữ liệu", uppercase = true,
}: { value: Value; onChange: (value: Value) => void; options: readonly LibIuhFilterOption<Value>[]; label?: string; uppercase?: boolean }) {
  const id = useId();
  return <LibIuhFilterRoot value={value} onChange={(_, next: Value) => onChange(next)}
    variant="scrollable" scrollButtons="auto" aria-label={label}>
    {options.map(option => <LibIuhFilterTab key={option.value} value={option.value} disabled={option.disabled}
      id={id + "-" + option.value} sx={{ "&&&&&": { textTransform: uppercase ? "uppercase" : "none", fontWeight: uppercase ? 600 : 500, letterSpacing: uppercase ? "0.4px" : 0 } }}
      label={<LibIuhBox component="span" sx={boxLayoutSx}>
        {option.label}
        {option.count != null && <LibIuhFilterCount data-tone={option.tone || "primary"}>{option.count}</LibIuhFilterCount>}
      </LibIuhBox>} />)}
  </LibIuhFilterRoot>;
}
