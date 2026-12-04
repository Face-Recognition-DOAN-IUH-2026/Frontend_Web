"use client";


import { LibIuhBox, LibIuhIconButton, LibIuhMenu, LibIuhMenuItem, LibIuhListItemIcon, LibIuhListItemText, LibIuhTooltip } from "@/shared/primitives";
import { useState, useCallback } from "react";

import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import type { StaffScheduleAssignment, StaffShift } from "@/lib/types";
import AssignmentCard from "./AssignmentCard";
import { styled } from "@mui/material/styles";

const boxDisplayFlexDirectionSx = { display: "flex", flexDirection: "column", gap: 0.5 } as const;
const iconButtonWidthPySx = {
  width: "100%",
  py: 0.25,
  borderRadius: 1,
  border: "1px dashed",
  borderColor: "divider",
  "&:hover": { borderColor: "primary.main", bgcolor: "rgba(99,102,241,0.05)", color: "primary.main" },
  color: "text.disabled",
} as const;
const LibIuhIconButtonWidthPy = styled(LibIuhIconButton)(({ theme }) => theme.unstable_sx(iconButtonWidthPySx)) as typeof LibIuhIconButton;
const addIconFontSizeSx = { fontSize: 14 } as const;
const menuItemColorSx = { color: "error.main" } as const;
const deleteIconFontSizeColorSx = { fontSize: 18, color: "error.main" } as const;

interface TimetableCellProps {
  assignments: StaffScheduleAssignment[];
  date?: string;
  shiftId?: string;
  isAdmin?: boolean;
  onCellClick?: (date: string, shiftId: string) => void;
  onDeleteAssignment?: (id: string) => void;
  shift?: StaffShift | null;
}

function isUnderstaffed(assignments: StaffScheduleAssignment[], shift?: StaffShift | null): boolean {
  if (!shift?.minStaff) return false;
  const activeCount = assignments.filter(a => a.status !== "cancelled" && a.status !== "completed").length;
  return activeCount < shift.minStaff;
}

export default function TimetableCell({
  assignments, date, shiftId, isAdmin, onCellClick, onDeleteAssignment, shift,
}: TimetableCellProps) {
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  const [menuAssignment, setMenuAssignment] = useState<StaffScheduleAssignment | null>(null);
  const under = isUnderstaffed(assignments, shift);
  const canAdmin = isAdmin && date && shiftId && onCellClick;

  const handleContextMenu = useCallback((e: React.MouseEvent<HTMLElement>, assignment: StaffScheduleAssignment) => {
    e.preventDefault();
    e.stopPropagation();
    setMenuAssignment(assignment);
    setMenuAnchor(e.currentTarget);
  }, []);

  const handleClose = useCallback(() => {
    setMenuAnchor(null);
    setMenuAssignment(null);
  }, []);

  if (assignments.length === 0) {
    if (!canAdmin) return null;
    return (
      <LibIuhBox sx={boxDisplayFlexDirectionSx}>
        <LibIuhTooltip title="Thêm nhân viên">
          <LibIuhIconButtonWidthPy
            size="small"
            onClick={() => onCellClick(date!, shiftId!)}
          >
            <AddIcon sx={addIconFontSizeSx} />
          </LibIuhIconButtonWidthPy>
        </LibIuhTooltip>
      </LibIuhBox>
    );
  }

  return (
    <LibIuhBox sx={boxDisplayFlexDirectionSx}>
      {assignments.map((a) => (
        <LibIuhBox
          key={a.id}
          onContextMenu={(e) => isAdmin ? handleContextMenu(e, a) : undefined}
        >
          <AssignmentCard assignment={a} onDelete={onDeleteAssignment} understaffed={under} />
        </LibIuhBox>
      ))}
      {canAdmin ? (
        <LibIuhTooltip title="Thêm nhân viên">
          <LibIuhIconButtonWidthPy
            size="small"
            onClick={() => onCellClick(date!, shiftId!)}
          >
            <AddIcon sx={addIconFontSizeSx} />
          </LibIuhIconButtonWidthPy>
        </LibIuhTooltip>
      ) : null}

      {isAdmin && menuAssignment ? (
        <LibIuhMenu
          open={Boolean(menuAnchor)}
          anchorEl={menuAnchor}
          onClose={handleClose}
          anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
          transformOrigin={{ vertical: "top", horizontal: "left" }}
          slotProps={{ paper: { sx: { minWidth: 180 } } }}
        >
          {onDeleteAssignment ? (
            <LibIuhMenuItem onClick={() => { onDeleteAssignment(menuAssignment.id); handleClose(); }} sx={menuItemColorSx}>
              <LibIuhListItemIcon><DeleteIcon sx={deleteIconFontSizeColorSx} /></LibIuhListItemIcon>
              <LibIuhListItemText>Xóa ca trực</LibIuhListItemText>
            </LibIuhMenuItem>
          ) : null}
        </LibIuhMenu>
      ) : null}
    </LibIuhBox>
  );
}
