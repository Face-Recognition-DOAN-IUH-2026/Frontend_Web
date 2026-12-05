import type { SxProps, Theme } from "@mui/material";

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
