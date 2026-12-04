"use client";
import LibIuhPageBody from "./LibIuhPageBody";



import { LibIuhStack, LibIuhBox, LibIuhTypography, LibIuhPaper, LibIuhDivider } from "@/shared/primitives";
import { ReactNode } from "react";

const stackAlignItemsJustifyContentSx = {
  alignItems: "center",
  justifyContent: "space-between",
  p: 2,
  minHeight: 96,
  borderBottom: 1,
  borderColor: "divider",
  bgcolor: "background.paper",
  flexWrap: "wrap",
  gap: 1,
} as const;
const stackAlignItemsMinWidthSx = { alignItems: "center", minWidth: 0 } as const;
const boxColorFontSizeSx = { color: "primary.main", fontSize: 24 } as const;
const typographyH5FontWeightColorSx = { fontWeight: 600, color: "text.primary" } as const;
const typographyBody2MtSx = { mt: 0.3 } as const;
const boxFlexShrinkSx = { flexShrink: 0 } as const;

interface SectionLayoutProps {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  kpiCards?: ReactNode;
  navigation?: ReactNode;
  sx?: object;
}

export default function LibIuhSectionLayout({
  title,
  subtitle,
  icon,
  actions,
  children,
  kpiCards,
  navigation,
  sx,
}: SectionLayoutProps) {
  return (
    <LibIuhStack spacing={2.5} sx={{ minWidth: 0, ...sx }}>
      <LibIuhStack
        data-page-box="header"
        direction="row"
        spacing={1.5}
        sx={stackAlignItemsJustifyContentSx}
      >
        <LibIuhStack direction="row" spacing={1} sx={stackAlignItemsMinWidthSx}>
          {icon && (
            <LibIuhBox sx={boxColorFontSizeSx}>{icon}</LibIuhBox>
          )}
          <LibIuhBox>
            <LibIuhTypography variant="h5" sx={typographyH5FontWeightColorSx}>
              {title}
            </LibIuhTypography>
            {subtitle && (
              <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2MtSx}>
                {subtitle}
              </LibIuhTypography>
            )}
          </LibIuhBox>
        </LibIuhStack>
        {actions && <LibIuhBox sx={boxFlexShrinkSx}>{actions}</LibIuhBox>}
      </LibIuhStack>

      <LibIuhPageBody>
        {navigation}
        {kpiCards}
        <LibIuhBox>{children}</LibIuhBox>
      </LibIuhPageBody>
    </LibIuhStack>
  );
}