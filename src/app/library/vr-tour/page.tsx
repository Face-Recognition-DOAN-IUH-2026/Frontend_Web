'use client';



import { LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhBox, LibIuhCircularProgress, LibIuhTypography, LibIuhBoldText } from "@/shared/primitives";
import React from 'react';
import dynamic from 'next/dynamic';

const boxLayoutSx = {
  width: "100vw",
  height: "100vh",
  bgcolor: LIB_IUH_LEGACY_COLORS["#020617"],
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
} as const;

const circularProgressColorMbSx = { color: "primary.light", mb: 2 } as const;
const typographyBody2ColorMtSx = { color: "grey.500", mt: 0.5 } as const;
const boxWidthHeightSx = { width: "100vw", height: "100vh", overflow: "hidden", bgcolor: "common.black" } as const;


const LibIuhVRViewer = dynamic(() => import('@/shared/LibIuhVRViewer'), {
  ssr: false,
  loading: () => (
    <LibIuhBox
      sx={boxLayoutSx}
    >
      <LibIuhCircularProgress size={48} sx={circularProgressColorMbSx} />
      <LibIuhBoldText variant="h6" color="common.white">
        Đang tải không gian tham quan 3D...
      </LibIuhBoldText>
      <LibIuhTypography variant="body2" sx={typographyBody2ColorMtSx}>
        Vui lòng chờ trong giây lát
      </LibIuhTypography>
    </LibIuhBox>
  ),
});

export default function VRTourPage() {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <LibIuhBox
        sx={boxLayoutSx}
      >
        <LibIuhCircularProgress size={48} sx={circularProgressColorMbSx} />
        <LibIuhBoldText variant="h6" color="common.white">
          Đang tải không gian tham quan 3D...
        </LibIuhBoldText>
        <LibIuhTypography variant="body2" sx={typographyBody2ColorMtSx}>
          Vui lòng chờ trong giây lát
        </LibIuhTypography>
      </LibIuhBox>
    );
  }

  return (
    <LibIuhBox component="main" sx={boxWidthHeightSx}>
      <LibIuhVRViewer />
    </LibIuhBox>
  );
}
