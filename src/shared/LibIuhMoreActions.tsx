"use client";

import { useId, useState, type ReactNode } from "react";
import { styled } from "@mui/material/styles";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import AutorenewOutlinedIcon from "@mui/icons-material/AutorenewOutlined";
import RestoreFromTrashOutlinedIcon from "@mui/icons-material/RestoreFromTrashOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import { LIB_IUH_COLORS as C } from "@/constants/colors";
import MoreVertOutlinedIcon from "@mui/icons-material/MoreVertOutlined";
import { LibIuhIconButton, LibIuhMenu, LibIuhMenuItem, LibIuhListItemIcon, LibIuhListItemText } from "./primitives";

export interface LibIuhRowAction {
  key: string;
  label: string;
  icon?: ReactNode;
  onClick: () => void;
  disabled?: boolean;
  hidden?: boolean;
  danger?: boolean;
}
const LibIuhActionsMenu = styled(LibIuhMenu)(({ theme }) => ({
  "& .MuiPaper-root": { border: "1px solid " + theme.palette.divider, borderRadius: 4, boxShadow: "none", backgroundColor: theme.palette.background.paper },
  "& .MuiMenu-list": { padding: "16px 20px", display: "flex", flexDirection: "column", gap: 16 },
  "& .MuiMenuItem-root": { padding: 0, minHeight: 24, gap: 12, fontSize: 16, fontWeight: 600, lineHeight: "24px", color: theme.palette.mode === "dark" ? C.darkText : C.heading },
  "& .MuiListItemIcon-root": { minWidth: 24, color: "inherit" },
  "& .MuiSvgIcon-root": { fontSize: 24 },
  "& .MuiListItemText-root": { margin: 0 },
  "& .MuiListItemText-primary": { fontSize: 16, fontWeight: 600, lineHeight: "24px" },
}));
const LibIuhActionItem = styled(LibIuhMenuItem)(({ theme }) => ({
  "&[data-tone=danger]": { color: theme.palette.error.main },
  "&&[data-tone=edit]": { color: C.orange },
}));
export default function LibIuhMoreActions({ actions, label = "Thao tác" }: { actions: LibIuhRowAction[]; label?: string }) {
  const id = useId();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const visibleActions = actions.filter(action => !action.hidden);
  const icons: Record<string, ReactNode> = { view: <VisibilityOutlinedIcon />, edit: <EditOutlinedIcon />, delete: <DeleteOutlineOutlinedIcon />, renew: <AutorenewOutlinedIcon />, restore: <RestoreFromTrashOutlinedIcon />, exit: <LogoutOutlinedIcon /> };
  return <>
    <LibIuhIconButton aria-label={label} aria-haspopup="menu" aria-expanded={!!anchor}
      aria-controls={anchor ? id : undefined} disabled={!visibleActions.length} size="small"
      onClick={event => { event.stopPropagation(); setAnchor(event.currentTarget); }}>
      <MoreVertOutlinedIcon />
    </LibIuhIconButton>
    <LibIuhActionsMenu id={id} anchorEl={anchor} open={!!anchor} onClose={() => setAnchor(null)}
      onClick={event => event.stopPropagation()} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      transformOrigin={{ vertical: "top", horizontal: "right" }}>
      {visibleActions.map(action => <LibIuhActionItem key={action.key} disabled={action.disabled}
        data-tone={action.danger ? "danger" : action.key === "edit" ? "edit" : undefined}
        onClick={event => { event.stopPropagation(); setAnchor(null); action.onClick(); }}>
        {(action.icon || icons[action.key]) && <LibIuhListItemIcon>{action.icon || icons[action.key]}</LibIuhListItemIcon>}
        <LibIuhListItemText primary={action.label} />
      </LibIuhActionItem>)}
    </LibIuhActionsMenu>
  </>;
}
