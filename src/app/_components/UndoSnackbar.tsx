
import { LibIuhButton, LibIuhSnackbar, LibIuhTypography, LibIuhBox, LibIuhLinearProgress } from "@/shared/primitives";

import UndoIcon from "@mui/icons-material/Undo";

const boxLayoutSx = {
  bgcolor: "grey.900",
  color: "common.white",
  borderRadius: 2,
  boxShadow: 6,
  px: 2.5,
  py: 1.5,
  minWidth: 360,
  display: "flex",
  alignItems: "center",
  gap: 2,
} as const;
const boxFlexSx = { flex: 1 } as const;
const boxLayoutSx2 = { display: "flex", alignItems: "center", gap: 1, mt: 0.5 } as const;
const linearProgressDeterminateFlexHeightSx = {
  flex: 1,
  height: 4,
  borderRadius: 2,
  bgcolor: "grey.700",
  "& .MuiLinearProgress-bar": { bgcolor: "primary.light" },
} as const;
const typographyCaptionColorMinWidthSx = { color: "grey.400", minWidth: 24, textAlign: "right" } as const;
const buttonTextColorWhiteSpaceSx = { color: "primary.light", whiteSpace: "nowrap", fontWeight: 600 } as const;

interface UndoSnackbarProps {
  open: boolean;
  message: string;
  countdown: number;
  onUndo: () => void;
  onClose?: () => void;
}

export default function UndoSnackbar({ open, message, countdown, onUndo, onClose }: UndoSnackbarProps) {
  return (
    <LibIuhSnackbar
      open={open}
      autoHideDuration={null}
      onClose={onClose}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
    >
      <LibIuhBox
        sx={boxLayoutSx}
      >
        <LibIuhBox sx={boxFlexSx}>
          <LibIuhTypography variant="body2">{message}</LibIuhTypography>
          <LibIuhBox sx={boxLayoutSx2}>
            <LibIuhLinearProgress
              variant="determinate"
              value={(countdown / 5) * 100}
              sx={linearProgressDeterminateFlexHeightSx}
            />
            <LibIuhTypography variant="caption" sx={typographyCaptionColorMinWidthSx}>
              {countdown}s
            </LibIuhTypography>
          </LibIuhBox>
        </LibIuhBox>
        <LibIuhButton
          variant="text"
          size="small"
          startIcon={<UndoIcon />}
          onClick={onUndo}
          sx={buttonTextColorWhiteSpaceSx}
        >
          Hoàn tác
        </LibIuhButton>
      </LibIuhBox>
    </LibIuhSnackbar>
  );
}
