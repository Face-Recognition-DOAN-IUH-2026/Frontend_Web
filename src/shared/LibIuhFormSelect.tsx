"use client";


import type { SelectOption, FormSelectProps } from "@/interface/Iforms";
import { LibIuhTextField, LibIuhMenuItem } from "@/shared/primitives";
import { Controller, Control, FieldValues, Path } from "react-hook-form";

const textFieldAppearanceSx = { "& .MuiOutlinedInput-root": { borderRadius: 2 } } as const;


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
