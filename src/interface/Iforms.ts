import type { ReactNode } from "react";
import type { FieldValues, Path, Control } from "react-hook-form";
import type { SxProps } from "@mui/material";

export interface FormFieldGroupProps {
  title?: string;
  children: ReactNode;
  divider?: boolean;
}

export interface SelectOption {
  value: string | number;
  label: string;
}

export interface FormSelectProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  options: SelectOption[];
  rules?: Record<string, any>;
  fullWidth?: boolean;
  disabled?: boolean;
  size?: "small" | "medium";
}

export interface FormTextFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  rules?: Record<string, any>;
  fullWidth?: boolean;
  disabled?: boolean;
  type?: string;
  multiline?: boolean;
  rows?: number;
  size?: "small" | "medium";
  sx?: SxProps;
}
