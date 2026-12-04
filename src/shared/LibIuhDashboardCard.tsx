"use client";


import { LibIuhCard, LibIuhCardContent, LibIuhStack, LibIuhTypography, LibIuhSemiboldText, LibIuhSpacedStack } from "@/shared/primitives";
import type { SxProps, Theme } from "@mui/material";
import { styled } from "@mui/material/styles";
import { ReactNode } from "react";

const LibIuhDashboardCardSurface = styled(LibIuhCard)({
  display: "flex",
  flexDirection: "column",
  height: "100%",
});

const LibIuhDashboardCardHeader = styled(LibIuhSpacedStack)(({ theme }) => ({
  padding: theme.spacing(2, 2, 1),
}));

const LibIuhDashboardCardContent = styled(LibIuhCardContent)(({ theme }) => ({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  paddingInline: theme.spacing(2),
  paddingBottom: theme.spacing(2),
  '&[data-flush="true"]': {
    padding: 0,
    "&:last-child": { paddingBottom: 0 },
  },
}));

interface DashboardCardProps {
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  children?: ReactNode;
  noPadding?: boolean;
  sx?: SxProps<Theme>;
}

export default function LibIuhDashboardCard({
  title,
  subtitle,
  actions,
  children,
  noPadding = false,
  sx,
}: DashboardCardProps) {
  return (
    <LibIuhDashboardCardSurface variant="outlined" sx={sx}>
      {(title || actions) && (
        <LibIuhDashboardCardHeader direction="row">
          <LibIuhStack>
            {title && (
              <LibIuhSemiboldText variant="h6">
                {title}
              </LibIuhSemiboldText>
            )}
            {subtitle && (
              <LibIuhTypography variant="caption" color="text.secondary">
                {subtitle}
              </LibIuhTypography>
            )}
          </LibIuhStack>
          {actions && <LibIuhStack direction="row" spacing={0.5}>{actions}</LibIuhStack>}
        </LibIuhDashboardCardHeader>
      )}
      <LibIuhDashboardCardContent data-flush={noPadding}>
        {children}
      </LibIuhDashboardCardContent>
    </LibIuhDashboardCardSurface>
  );
}
