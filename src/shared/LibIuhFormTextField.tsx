"use client";


import { LibIuhTextField } from "@/shared/primitives";
import { Controller, Control, FieldValues, Path } from "react-hook-form";
import type { SxProps } from "@mui/material";
import { styled } from "@mui/material/styles";

const LibIuhFormInput = styled(LibIuhTextField)(({ theme }) =>
  theme.unstable_sx({ "& .MuiOutlinedInput-root": { borderRadius: 2 } }),
);

interface FormTextFieldProps<T extends FieldValues> {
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

export default function LibIuhFormTextField<T extends FieldValues>({
  name,
  control,
  label,
  rules,
  fullWidth = true,
  disabled = false,
  type,
  multiline,
  rows,
  size = "small",
  sx,
}: FormTextFieldProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <LibIuhFormInput
          {...field}
          label={label}
          type={type}
          fullWidth={fullWidth}
          disabled={disabled}
          multiline={multiline}
          rows={rows}
          size={size}
          error={!!fieldState.error}
          helperText={fieldState.error?.message}
          sx={sx}
        />
      )}
    />
  );
}
