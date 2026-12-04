
import { LibIuhBox, LibIuhButton, LibIuhCircularProgress, LibIuhTypography, LibIuhInlineRow } from "@/shared/primitives";

import useHold from "@/lib/hooks/useHold";

const boxPositionDisplaySx = { position: "relative", display: "inline-flex" } as const;

interface HoldButtonProps {
  onHoldComplete: () => void;
  duration?: number;
  children: React.ReactNode;
  disabled?: boolean;
  color?: "primary" | "success" | "error" | "warning";
}

export default function HoldButton({ onHoldComplete, duration = 1000, children, disabled, color = "primary" }: HoldButtonProps) {
  const { holding, progress, onStart, onEnd } = useHold({ onHoldComplete, duration });

  return (
    <LibIuhBox sx={boxPositionDisplaySx}>
      <LibIuhButton
        variant="contained"
        color={color}
        disabled={disabled}
        onMouseDown={onStart}
        onMouseUp={onEnd}
        onMouseLeave={onEnd}
        onTouchStart={onStart}
        onTouchEnd={onEnd}
        sx={{
          minWidth: 160,
          position: "relative",
          transition: "none",
          ...(holding && { bgcolor: `${color}.dark` }),
        }}
      >
        {holding ? (
          <LibIuhInlineRow>
            <LibIuhCircularProgress size={18} color="inherit" variant="determinate" value={progress * 100} />
            <LibIuhTypography variant="button">Giữ để xác nhận</LibIuhTypography>
          </LibIuhInlineRow>
        ) : children}
      </LibIuhButton>
    </LibIuhBox>
  );
}
