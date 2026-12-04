"use client";




import { LibIuhPaper, LibIuhTypography, LibIuhBox, LibIuhStack } from "@/shared/primitives";

const stackAlignItemsJustifyContentSx = {
  alignItems: "center",
  justifyContent: "space-between",
  px: 2.5,
  py: 1.5,
  borderBottom: 1,
  borderColor: "divider",
  bgcolor: "action.hover",
  flexWrap: "wrap",
  gap: 1,
} as const;
const typographyH6FontWeightColorSx = { fontWeight: 700, color: "text.primary" } as const;
const typographyBody2MtSx = { mt: 0.3 } as const;
const boxFlexShrinkSx = { flexShrink: 0 } as const;
const boxLayoutSx = {
  p: 2,
  width: "100%",
  display: "flex",
  alignItems: "stretch",
} as const;
interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  height?: number;
  actions?: React.ReactNode;
  sx?: object;
}

export default function LibIuhChartCard({
  title,
  subtitle,
  children,
  height = 300,
  actions,
  sx,
}: ChartCardProps) {
  return (
    <LibIuhPaper
      variant="outlined"
      sx={{
        borderRadius: 1,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        ...sx,
      }}
    >
      <LibIuhStack
        direction="row"
        spacing={1.5}
        sx={stackAlignItemsJustifyContentSx}
      >
        <LibIuhBox>
          <LibIuhTypography variant="h6" sx={typographyH6FontWeightColorSx}>
            {title}
          </LibIuhTypography>
          {subtitle && (
            <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2MtSx}>
              {subtitle}
            </LibIuhTypography>
          )}
        </LibIuhBox>
        {actions && <LibIuhBox sx={boxFlexShrinkSx}>{actions}</LibIuhBox>}
      </LibIuhStack>
      <LibIuhBox
        style={{
          flex: 1,
          height,
          minHeight: height,
        }}
        sx={boxLayoutSx}
      >
        {children}
      </LibIuhBox>
    </LibIuhPaper>
  );
}