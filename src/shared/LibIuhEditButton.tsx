"use client";

import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import type { ButtonProps } from "@mui/material/Button";
import { LibIuhButton } from "./primitives";

export default function LibIuhEditButton({
  children,
  startIcon = <EditOutlinedIcon />,
  ...props
}: ButtonProps) {
  return (
    <LibIuhButton {...props} variant="contained" color="primary" data-appearance="solid" startIcon={startIcon}>
      {children ?? "Chỉnh sửa thông tin"}
    </LibIuhButton>
  );
}
