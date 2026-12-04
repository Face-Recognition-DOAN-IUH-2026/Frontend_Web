"use client";


import { LibIuhSemiboldChip } from "@/shared/primitives";
import { ChipProps } from "@mui/material";
import { statusLabel, statusColor } from "@/lib/utils";

interface StatusChipProps {
  status: string;
  size?: ChipProps["size"];
}

export default function LibIuhStatusChip({ status, size = "small" }: StatusChipProps) {
  const color = statusColor(status);
  const label = statusLabel(status);

  return (
    <LibIuhSemiboldChip
      label={label}
      color={color === "default" ? "default" : color}
      size={size}
      variant="filled"
    />
  );
}
