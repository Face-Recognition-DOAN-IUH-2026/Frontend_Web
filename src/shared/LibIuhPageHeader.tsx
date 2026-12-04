"use client";


import { LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhIconButton, LibIuhStack, LibIuhTooltip, LibIuhTypography, LibIuhCenteredStack } from "@/shared/primitives";
import { ReactNode } from "react";

import LibIuhBreadcrumbsNav from "@/shared/LibIuhBreadcrumbsNav";
import RefreshIcon from "@mui/icons-material/RefreshOutlined";
import type { SvgIconComponent } from "@mui/icons-material";

const stackAlignItemsJustifyContentSx = {
  alignItems: { xs: "stretch", sm: "center" },
  justifyContent: "space-between",
  mb: 0,
  p: 2,
  minHeight: 96,
  height: "auto",
  flexShrink: 0,
  width: "100%",
  bgcolor: "background.paper",
  gap: 2,
  flexWrap: { xs: "nowrap", sm: "wrap" },
} as const;
const typographyH5FontWeightFontSizeSx = { fontWeight: 600, fontSize: 24, lineHeight: 1.5 } as const;
const typographyBody2MtSx = { mt: 0.25 } as const;
const stackAlignItemsFlexShrinkSx = { alignItems: "center", flexShrink: 0, flexWrap: "wrap" } as const;
const iconButtonBorderBorderColorSx = {
  border: "1px solid",
  borderColor: "divider",
  "&:hover": { bgcolor: "action.hover" },
} as const;

interface PageHeaderProps {
  title: string;
  breadcrumbLabel?: string;
  breadcrumbLabels?: Readonly<Record<string, string>>;
  subtitle?: string;
  actions?: ReactNode;
  backHref?: string;
  icon?: SvgIconComponent;
  /** @deprecated gradient variant được bỏ — dùng flat header thực tế hơn */
  gradient?: string;
  gradientIconBg?: string;
  gradientIconColor?: string;
  statBadges?: string;
  onRefresh?: () => void;
}

export default function LibIuhPageHeader({
  title,
  breadcrumbLabel,
  breadcrumbLabels,
  subtitle,
  actions,
  icon: Icon,
  onRefresh,
  statBadges,
}: PageHeaderProps) {

  return (
    <LibIuhStack
      data-page-box="header"
      direction={{ xs: "column", sm: "row" }}
      sx={stackAlignItemsJustifyContentSx}
    >
      <LibIuhCenteredStack direction="row" spacing={1.5}>
        <LibIuhBox>
          <LibIuhTypography variant="h5" sx={typographyH5FontWeightFontSizeSx}>
            {title}
          </LibIuhTypography>
          <LibIuhBreadcrumbsNav currentLabel={breadcrumbLabel} labels={breadcrumbLabels} />
          {(subtitle || statBadges) && (
            <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2MtSx}>
              {statBadges || subtitle}
            </LibIuhTypography>
          )}
        </LibIuhBox>
      </LibIuhCenteredStack>

      <LibIuhStack direction="row" spacing={1} useFlexGap sx={stackAlignItemsFlexShrinkSx}>
        {onRefresh && (
          <LibIuhTooltip title="Tải lại">
            <LibIuhIconButton
              onClick={onRefresh}
              size="small"
              sx={iconButtonBorderBorderColorSx}
            >
              <RefreshIcon fontSize="small" />
            </LibIuhIconButton>
          </LibIuhTooltip>
        )}
        {actions}
      </LibIuhStack>
    </LibIuhStack>
  );
}
