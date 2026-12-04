"use client";




import { LibIuhButton, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogTitle, LibIuhCircularProgress, LibIuhTypography } from "@/shared/primitives";

const dialogTitleFontWeightSx = { fontWeight: 700 } as const;
const dialogActionsPxPbSx = { px: 3, pb: 2.5 } as const;
interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
  severity?: "error" | "warning" | "info";
}

export default function LibIuhConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Xác nhận",
  cancelLabel = "Hủy",
  onConfirm,
  onCancel,
  loading = false,
  severity = "error",
}: ConfirmDialogProps) {
  return (
    <LibIuhDialog open={open} onClose={onCancel} maxWidth="xs" fullWidth>
      <LibIuhDialogTitle sx={dialogTitleFontWeightSx}>{title}</LibIuhDialogTitle>
      <LibIuhDialogContent>
        <LibIuhTypography variant="body2">{message}</LibIuhTypography>
      </LibIuhDialogContent>
      <LibIuhDialogActions sx={dialogActionsPxPbSx}>
        <LibIuhButton onClick={onCancel} color="inherit" disabled={loading}>
          {cancelLabel}
        </LibIuhButton>
        <LibIuhButton
          onClick={onConfirm}
          color={severity}
          variant="contained"
          disabled={loading}
          startIcon={loading ? <LibIuhCircularProgress size={16} color="inherit" /> : undefined}
        >
          {confirmLabel}
        </LibIuhButton>
      </LibIuhDialogActions>
    </LibIuhDialog>
  );
}
