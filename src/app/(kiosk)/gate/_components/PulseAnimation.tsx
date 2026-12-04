'use client';



import { LibIuhBox } from "@/shared/primitives";
import { keyframes, styled } from "@mui/material/styles";

const pulseAnimation = keyframes`
  0% { transform: scale(1); opacity: 0; }
  50% { opacity: 0.4; }
  100% { transform: scale(1.8); opacity: 0; }
`;

interface PulseAnimationProps {
  color?: 'blue' | 'emerald' | 'red';
  size?: number;
}

const LibIuhPulseFrame = styled(LibIuhBox, { shouldForwardProp: (prop) => prop !== "diameter" })<{ diameter: number }>(({ diameter }) => ({
  position: "relative",
  width: diameter,
  height: diameter,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const LibIuhPulseRing = styled(LibIuhBox)({
  position: "absolute",
  borderRadius: "50%",
  border: "1px solid currentColor",
});

const LibIuhPulseOuterRing = styled(LibIuhPulseRing)({
  inset: 0,
  borderWidth: 2,
  animation: pulseAnimation + " 2s ease-out infinite",
});

const LibIuhPulseMiddleRing = styled(LibIuhPulseRing)({ inset: 8, opacity: 0.4 });
const LibIuhPulseInnerRing = styled(LibIuhPulseRing)({ inset: 16, opacity: 0.6 });

const colors = { blue: "primary.main", emerald: "success.main", red: "error.main" } as const;

export default function PulseAnimation({ color = "blue", size = 120 }: PulseAnimationProps) {
  return (
    <LibIuhPulseFrame diameter={size} color={colors[color]}>
      <LibIuhPulseOuterRing />
      <LibIuhPulseMiddleRing />
      <LibIuhPulseInnerRing />
    </LibIuhPulseFrame>
  );
}
