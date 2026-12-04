"use client";

import { alpha, styled } from "@mui/material/styles";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhChip, LibIuhStack, LibIuhTypography } from "./primitives";

export interface LibIuhLegendItem {
  label: string;
  color: string;
  bgLight: string;
  bgDark: string;
  borderLight: string;
  borderDark: string;
}

const LegendLayout = styled(LibIuhStack)(({ theme }) => theme.unstable_sx({
  alignItems: "center",
  flexWrap: "wrap",
  gap: 1,
}));

const LegendHeading = styled(LibIuhStack)(({ theme }) => theme.unstable_sx({
  alignItems: "center",
  mr: 0.5,
  color: "text.secondary",
  "& .MuiSvgIcon-root": { fontSize: 16 },
}));

const LegendLabel = styled(LibIuhTypography)({
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.6px",
  fontSize: "0.72rem",
});

const LegendChip = styled(LibIuhChip, {
  shouldForwardProp: (prop) => prop !== "item",
})<{ item: LibIuhLegendItem }>(({ theme, item }) => {
  const isDark = theme.palette.mode === "dark";

  return theme.unstable_sx({
    height: 24,
    fontSize: "0.74rem",
    fontWeight: 700,
    bgcolor: isDark ? item.bgDark : item.bgLight,
    color: isDark ? LIB_IUH_LEGACY_COLORS["#FFF"] : "text.primary",
    border: `1px solid ${isDark ? item.borderDark : item.borderLight}`,
    borderRadius: "6px",
    transition: "all 0.2s ease",
    "&:hover": {
      bgcolor: alpha(item.color, isDark ? 0.25 : 0.18),
      borderColor: item.color,
    },
    "& .MuiChip-icon": {
      width: 8,
      height: 8,
      borderRadius: "50%",
      bgcolor: item.color,
      boxShadow: `0 0 6px ${alpha(item.color, 0.6)}`,
      ml: "4px !important",
    },
  });
});

export default function LibIuhStatusLegend({
  label,
  items,
}: {
  label: string;
  items: readonly LibIuhLegendItem[];
}) {
  return (
    <LegendLayout direction="row" spacing={1.5}>
      <LegendHeading direction="row" spacing={0.75}>
        <InfoOutlinedIcon />
        <LegendLabel variant="caption">{label}</LegendLabel>
      </LegendHeading>
      {items.map((item) => (
        <LegendChip key={item.label} item={item} size="small" icon={<span />} label={item.label} />
      ))}
    </LegendLayout>
  );
}
