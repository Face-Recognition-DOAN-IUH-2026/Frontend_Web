"use client";

import { styled } from "@mui/material/styles";
import { LibIuhTextField, LibIuhInputAdornment, LibIuhIconButton } from "@/shared/primitives";
import { LIB_IUH_COLORS as C } from "@/constants/colors";
import { LIB_IUH_DESIGN as D } from "@/constants/design";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";

const LibIuhSearchInput = styled(LibIuhTextField)(({ theme }) => ({
  width: "100%",
  minWidth: 0,
  maxWidth: "none",
  flex: "1 1 0%",
  "& .MuiOutlinedInput-root": {
    minHeight: D.search.height,
    paddingInline: D.search.horizontalPadding,
    backgroundColor: theme.palette.background.paper,
    borderRadius: D.radius,
  },
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: theme.palette.mode === "dark" ? theme.palette.divider : C.border,
  },
  "& .MuiOutlinedInput-input": {
    paddingBlock: D.search.verticalPadding,
    fontSize: D.fontSize.body,
    lineHeight: "24px",
  },
  "& .MuiInputAdornment-positionStart": {
    marginRight: D.search.iconGap,
    color: theme.palette.mode === "dark" ? theme.palette.text.secondary : C.tableSecondary,
  },
}));

const LibIuhSearchIcon = styled(SearchIcon)({ fontSize: D.search.iconSize });

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  onClear?: () => void;
  size?: "small" | "medium";
  className?: string;
}

export default function LibIuhSearchField({
  value,
  onChange,
  placeholder = "Tìm kiếm...",
  onClear,
  size = "small",
  className,
}: SearchFieldProps) {
  return (
    <LibIuhSearchInput
      className={className}
      fullWidth
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      size={size}
      slotProps={{
        input: {
          startAdornment: (
            <LibIuhInputAdornment position="start">
              <LibIuhSearchIcon />
            </LibIuhInputAdornment>
          ),
          endAdornment: value ? (
            <LibIuhInputAdornment position="end">
              <LibIuhIconButton aria-label="X?a t?m ki?m" size="small" onClick={onClear || (() => onChange(""))}>
                <ClearIcon fontSize="small" />
              </LibIuhIconButton>
            </LibIuhInputAdornment>
          ) : undefined,
        },
      }}
    />
  );
}
