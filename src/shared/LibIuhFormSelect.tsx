"use client";


import { LibIuhTextField, LibIuhMenuItem } from "@/shared/primitives";
import { Controller, Control, FieldValues, Path } from "react-hook-form";

const textFieldAppearanceSx = { "& .MuiOutlinedInput-root": { borderRadius: 2 } } as const;


interface SelectOption {
  value: string | number;
  label: string;
}

interface FormSelectProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  options: SelectOption[];
  rules?: Record<string, any>;
  fullWidth?: boolean;
  disabled?: boolean;
  size?: "small" | "medium";
}

export default function LibIuhFormSelect<T extends FieldValues>({
  name,
  control,
  label,
  options,
  rules,
  fullWidth = true,
  disabled = false,
  size = "small",
}: FormSelectProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <LibIuhTextField
          {...field}
          select
          label={label}
          fullWidth={fullWidth}
          disabled={disabled}
          size={size}
          error={!!fieldState.error}
          helperText={fieldState.error?.message}
          sx={textFieldAppearanceSx}
        >
          {options.map((opt) => (
            <LibIuhMenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </LibIuhMenuItem>
          ))}
        </LibIuhTextField>
      )}
    />
  );
}
