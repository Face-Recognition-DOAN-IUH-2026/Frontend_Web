"use client";

import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { LIB_IUH_FONT_FAMILY } from "@/constants/colors";
import { LIB_IUH_DESIGN as D } from "@/constants/design";

export const LibIuhTypography = styled(Typography, { name: "LibIuhTypography", slot: "Root" })({
  fontFamily: LIB_IUH_FONT_FAMILY,
  "&.MuiTypography-body1": { fontSize: D.fontSize.body, lineHeight: 1.5 },
  "&.MuiTypography-body2": { fontSize: D.fontSize.small, lineHeight: 1.5 },
  "&.MuiTypography-caption": { fontSize: D.fontSize.caption, lineHeight: 1.5 },
  "&.MuiTypography-overline": { fontSize: D.fontSize.caption, lineHeight: 1.5, fontWeight: D.fontWeight.semiBold, letterSpacing: 0 },
  "&.MuiTypography-h5, &.MuiTypography-h4": { fontSize: D.fontSize.title, lineHeight: 1.5 },
  "&.MuiTypography-h6": { fontSize: D.fontSize.subtitle, lineHeight: 1.5 },
}) as typeof Typography;

export default LibIuhTypography;
