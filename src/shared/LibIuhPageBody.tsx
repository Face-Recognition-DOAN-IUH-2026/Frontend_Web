"use client";
import type { BoxProps } from "@mui/material/Box";
import { styled } from "@mui/material/styles";
import { LibIuhBox } from "./primitives";

const LibIuhPageBodyRoot = styled(LibIuhBox)(({ theme }) => ({
  display: "flex", flexDirection: "column", gap: 20, padding: 20, minWidth: 0, width: "100%", boxSizing: "border-box",
  backgroundColor: theme.palette.background.paper, border: "1px solid " + theme.palette.divider,
  "& > *": { minWidth: 0 },
  [theme.breakpoints.down("sm")]: { padding: 12, gap: 16 },
}));
export default function LibIuhPageBody(props: BoxProps) {
  return <LibIuhPageBodyRoot data-page-box="body" {...props} />;
}
