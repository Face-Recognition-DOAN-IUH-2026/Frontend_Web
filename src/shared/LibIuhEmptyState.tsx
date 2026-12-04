"use client";



import { LibIuhBox, LibIuhStack, LibIuhTypography, LibIuhSemiboldText } from "@/shared/primitives";
import InboxOutlinedIcon from "@mui/icons-material/InboxOutlined";
import { ReactNode } from "react";

const stackAlignItemsJustifyContentSx = {
  alignItems: "center",
  justifyContent: "center",
  py: 8,
  px: 3,
  textAlign: "center",
} as const;
const boxWidthHeightSx = {
  width: 56,
  height: 56,
  borderRadius: 2,
  bgcolor: "action.hover",
  display: "grid",
  placeItems: "center",
  color: "text.secondary",
} as const;
const typographyBody2MaxWidthSx = { maxWidth: 360 } as const;

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export default function LibIuhEmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <LibIuhStack
      spacing={1.5}
      sx={stackAlignItemsJustifyContentSx}
    >
      <LibIuhBox
        sx={boxWidthHeightSx}
      >
        {icon || <InboxOutlinedIcon fontSize="large" />}
      </LibIuhBox>
      <LibIuhSemiboldText variant="h6">
        {title}
      </LibIuhSemiboldText>
      {description && (
        <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2MaxWidthSx}>
          {description}
        </LibIuhTypography>
      )}
      {action}
    </LibIuhStack>
  );
}
