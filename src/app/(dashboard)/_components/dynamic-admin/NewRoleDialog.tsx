"use client";


import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import { LibIuhButton, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogTitle, LibIuhStack, LibIuhTextField } from "@/shared/primitives";
import React from "react";
import { useTheme } from "@mui/material";

const dialogTitleFontFamilyFontWeightSx = { fontFamily: "'Wix Madefor Display', sans-serif", fontWeight: 700 } as const;
const stackMtSx = { mt: 1 } as const;
const dialogActionsPSx = { p: 2 } as const;

export interface NewRoleDialogProps {
  open: boolean;
  onClose: () => void;
  newRoleName: string;
  setNewRoleName: (val: string) => void;
  newRoleLabel: string;
  setNewRoleLabel: (val: string) => void;
  onCreate: () => void;
}

export function NewRoleDialog({
  open,
  onClose,
  newRoleName,
  setNewRoleName,
  newRoleLabel,
  setNewRoleLabel,
  onCreate,
}: NewRoleDialogProps) {
  const theme = useTheme();

  return (
    <LibIuhDialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      slotProps={{ paper: { sx: { borderRadius: "4px" } } }}
    >
      <LibIuhDialogTitle sx={dialogTitleFontFamilyFontWeightSx}>
        Thêm Nhóm Chức vụ Mới
      </LibIuhDialogTitle>
      <LibIuhDialogContent>
        <LibIuhStack spacing={2} sx={stackMtSx}>
          <LibIuhTextField
            label="Mã chức vụ (Key)"
            placeholder="vd: tro_ly, thu_thu_kho, kiem_ke"
            value={newRoleName}
            onChange={(e) => setNewRoleName(e.target.value)}
            fullWidth
            size="small"
            helperText="Viết thường không dấu, dùng để nhận diện nội bộ hệ thống"
            slotProps={{ input: { sx: { fontFamily: "'JetBrains Mono', monospace" } } }}
          />
          <LibIuhTextField
            label="Tên gọi chức vụ / vị trí"
            placeholder="vd: Thủ thư quản lý kho, Trợ lý thư viện, Cán bộ kiểm kê"
            value={newRoleLabel}
            onChange={(e) => setNewRoleLabel(e.target.value)}
            fullWidth
            size="small"
            helperText="Tên gọi hiển thị thân thiện trên thẻ nhân viên và phân quyền"
          />
        </LibIuhStack>
      </LibIuhDialogContent>
      <LibIuhDialogActions sx={dialogActionsPSx}>
        <LibIuhButton onClick={onClose}>
          Hủy bỏ
        </LibIuhButton>
        <LibIuhButton variant="contained" color="primary" data-appearance="solid" onClick={onCreate} disabled={!newRoleName.trim()} sx={{
            textTransform: "none",
            borderRadius: "4px",
            bgcolor: theme.palette.primary.main,
            "&:hover": { bgcolor: theme.palette.primary.dark },
          }} startIcon={<AddOutlinedIcon />}
        >Th?m m?i chức vụ</LibIuhButton>
      </LibIuhDialogActions>
    </LibIuhDialog>
  );
}
