"use client";
import type { ReactNode } from "react";
import { styled } from "@mui/material/styles";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import { LibIuhBox } from "./primitives";
import { LIB_IUH_COLORS as C } from "@/constants/colors";

const LibIuhQuickInfoRoot = styled(LibIuhBox)({ display: "flex", alignItems: "flex-start", gap: 12, minWidth: 0 });
const LibIuhQuickInfoIcon = styled("span")(({ theme }) => ({ width: 40, height: 40, flexShrink: 0, borderRadius: 99, display: "inline-flex", alignItems: "center", justifyContent: "center", backgroundColor: theme.palette.mode === "dark" ? C.darkBorder : C.quickInfoBackground, color: theme.palette.text.secondary, "& .MuiSvgIcon-root": { fontSize: 16 } }));
const LibIuhQuickInfoContent = styled("div")({ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 4 });
const LibIuhQuickInfoLabel = styled("div")(({ theme }) => ({ fontSize: 14, fontWeight: 400, lineHeight: "21px", color: theme.palette.text.secondary }));
const LibIuhQuickInfoValue = styled("div")(({ theme }) => ({ fontSize: 16, fontWeight: 500, lineHeight: "24px", color: theme.palette.text.primary, overflowWrap: "anywhere" }));

export default function LibIuhQuickInfo({ icon, label, value }: { icon?: ReactNode; label: ReactNode; value: ReactNode }) {
  return <LibIuhQuickInfoRoot data-component="quick-info"><LibIuhQuickInfoIcon aria-hidden="true">{icon || <AddOutlinedIcon />}</LibIuhQuickInfoIcon>
    <LibIuhQuickInfoContent><LibIuhQuickInfoLabel>{label}</LibIuhQuickInfoLabel><LibIuhQuickInfoValue>{value === "" || value == null ? "Chưa cập nhật" : value}</LibIuhQuickInfoValue></LibIuhQuickInfoContent>
  </LibIuhQuickInfoRoot>;
}
