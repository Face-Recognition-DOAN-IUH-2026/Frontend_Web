"use client";




import type { ViewToggleProps } from "@/interface/Inavigation";
export type { ViewToggleProps } from "@/interface/Inavigation";
import { LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhToggleButton, LibIuhToggleButtonGroup, LibIuhTooltip } from "@/shared/primitives";
import { styled } from "@mui/material/styles";
import ViewModuleIcon from "@mui/icons-material/ViewModuleOutlined";
import ViewListIcon from "@mui/icons-material/ViewListOutlined";

const LibIuhViewToggleGroup = styled(LibIuhToggleButtonGroup)(({ theme }) =>
  theme.unstable_sx({
    "& .MuiToggleButton-root": {
      px: 1.2,
      py: 0.5,
      border: "1px solid",
      borderColor: "divider",
      borderRadius: "20px !important",
      textTransform: "none",
      color: "text.secondary",
      "&.Mui-selected": {
        bgcolor: "primary.main",
        color: LIB_IUH_LEGACY_COLORS["#FFF"],
        "&:hover": { bgcolor: "primary.dark" },
      },
    },
  }),
);

export default function LibIuhViewToggle({ value, onChange }: ViewToggleProps) {
  return (
    <LibIuhViewToggleGroup
      value={value}
      exclusive
      onChange={(_, v) => { if (v) onChange(v); }}
      size="small"
    >
      <LibIuhTooltip title="Dạng lưới">
        <LibIuhToggleButton value="grid"><ViewModuleIcon fontSize="small" /></LibIuhToggleButton>
      </LibIuhTooltip>
      <LibIuhTooltip title="Danh sách">
        <LibIuhToggleButton value="list"><ViewListIcon fontSize="small" /></LibIuhToggleButton>
      </LibIuhTooltip>
    </LibIuhViewToggleGroup>
  );
}
