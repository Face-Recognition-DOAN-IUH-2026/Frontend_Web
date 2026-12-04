"use client";

import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import type { ButtonProps } from "@mui/material/Button";
import { LibIuhButton } from "./primitives";

export default function LibIuhCreateButton({
  moduleName,
  children,
  startIcon = <AddOutlinedIcon />,
  ...props
}: ButtonProps & { moduleName: string }) {
  return (
    <LibIuhButton {...props} variant="contained" color="primary" data-appearance="solid" startIcon={startIcon}>
      {children ?? `Th?m m?i ${moduleName}`}
    </LibIuhButton>
  );
}
