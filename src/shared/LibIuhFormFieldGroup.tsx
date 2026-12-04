"use client";


import { LibIuhBox, LibIuhDivider, LibIuhStack, LibIuhTypography } from "@/shared/primitives";
import { ReactNode } from "react";

const typographySubtitle2FontWeightColorSx = { fontWeight: 700, color: "text.secondary" } as const;


interface FormFieldGroupProps {
  title?: string;
  children: ReactNode;
  divider?: boolean;
}

export default function LibIuhFormFieldGroup({ title, children, divider = false }: FormFieldGroupProps) {
  return (
    <LibIuhStack spacing={2}>
      {title && (
        <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightColorSx}>
          {title}
        </LibIuhTypography>
      )}
      <LibIuhStack spacing={2}>{children}</LibIuhStack>
      {divider && <LibIuhDivider />}
    </LibIuhStack>
  );
}
