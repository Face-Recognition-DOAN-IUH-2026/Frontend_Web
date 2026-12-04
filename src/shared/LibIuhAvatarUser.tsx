"use client";



import { LIB_IUH_COLORS } from "@/constants/colors";
import { LibIuhAvatar, LibIuhStack, LibIuhTypography, LibIuhFlexibleBox, LibIuhBlockText } from "@/shared/primitives";
import { useState } from "react";
import { type SxProps, type Theme } from "@mui/material";
import { initials } from "@/lib/utils";

const stackAlignItemsMinWidthSx = { alignItems: "center", minWidth: 0 } as const;
const typographyBody2FontWeightLineHeightSx = { fontWeight: 700, lineHeight: 1.3 } as const;
const typographyCaptionTextTransformDisplaySx = { textTransform: "capitalize", display: "block" } as const;


export interface AvatarUserProps {
  user?: {
    full_name?: string | null;
    fullName?: string | null;
    name?: string | null;
    email?: string | null;
    avatar_url?: string | null;
    avatarUrl?: string | null;
    role?: string | null;
  } | null;
  name?: string | null;
  email?: string | null;
  avatarUrl?: string | null;
  role?: string | null;
  size?: number;
  showName?: boolean;
  showRole?: boolean;
  border?: boolean | string;
  sx?: SxProps<Theme>;
  className?: string;
  onClick?: () => void;
}

export default function LibIuhAvatarUser({
  user,
  name,
  email,
  avatarUrl,
  role,
  size = 36,
  showName = false,
  showRole = false,
  border = false,
  sx,
  className,
  onClick,
}: AvatarUserProps) {
  const [imgError, setImgError] = useState(false);

  const displayName =
    user?.full_name ||
    user?.fullName ||
    user?.name ||
    name ||
    user?.email ||
    email?.split("@")[0] ||
    "User";

  const rawUrl = user?.avatar_url || user?.avatarUrl || avatarUrl;
  const effectiveAvatarUrl = imgError ? undefined : rawUrl || undefined;
  const effectiveRole = (user?.role || role || "").toLowerCase();

  const fallbackBackground = LIB_IUH_COLORS.primary;

  const borderStyle =
    typeof border === "string"
      ? border
      : border
      ? "2px solid rgba(255,255,255,0.85)"
      : "none";

  const avatarNode = (
    <LibIuhAvatar
      src={effectiveAvatarUrl}
      slotProps={{
        img: {
          onError: () => setImgError(true),
        },
      }}
      className={className}
      onClick={onClick}
      sx={{
        width: size,
        height: size,
        background: effectiveAvatarUrl ? "transparent" : fallbackBackground,
        color: LIB_IUH_COLORS.white,
        fontWeight: 700,
        fontSize: size >= 32 ? 16 : 14,
        boxShadow: "none",
        border: borderStyle,
        flexShrink: 0,
        cursor: onClick ? "pointer" : "inherit",
        ...sx,
      }}
    >
      {initials(displayName)}
    </LibIuhAvatar>
  );

  if (!showName) {
    return avatarNode;
  }

  return (
    <LibIuhStack direction="row" spacing={1.25} sx={stackAlignItemsMinWidthSx}>
      {avatarNode}
      <LibIuhFlexibleBox>
        <LibIuhTypography variant="body2" sx={typographyBody2FontWeightLineHeightSx} noWrap>
          {displayName}
        </LibIuhTypography>
        {showRole && effectiveRole ? (
          <LibIuhTypography
            variant="caption"
            color="text.secondary"
            sx={typographyCaptionTextTransformDisplaySx}
            noWrap
          >
            {effectiveRole === "admin"
              ? "Quản trị viên"
              : effectiveRole === "staff"
              ? "Nhân viên"
              : "Độc giả"}
          </LibIuhTypography>
        ) : email || user?.email ? (
          <LibIuhBlockText variant="caption" color="text.secondary" noWrap>
            {email || user?.email}
          </LibIuhBlockText>
        ) : null}
      </LibIuhFlexibleBox>
    </LibIuhStack>
  );
}
