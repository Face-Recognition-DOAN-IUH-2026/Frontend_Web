'use client';


import { LibIuhBox, LibIuhButton, LibIuhTypography, LibIuhBoldText } from "@/shared/primitives";
import { useEffect } from 'react';

import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined';

const boxLayoutSx = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '100vh',
  p: 3,
  textAlign: 'center',
  bgcolor: 'background.default',
} as const;
const errorOutlineIconFontSizeColorSx = { fontSize: 64, color: 'error.main', mb: 2 } as const;
const typographyMbMaxWidthSx = { mb: 3, maxWidth: 400 } as const;

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Route error:', error);
  }, [error]);

  return (
    <LibIuhBox
      sx={boxLayoutSx}
    >
      <ErrorOutlineIcon sx={errorOutlineIconFontSizeColorSx} />
      <LibIuhBoldText variant="h5" gutterBottom>
        Đã xảy ra lỗi
      </LibIuhBoldText>
      <LibIuhTypography color="text.secondary" sx={typographyMbMaxWidthSx}>
        {error.message || 'Không thể tải trang. Vui lòng thử lại.'}
      </LibIuhTypography>
      <LibIuhButton variant="contained" onClick={reset}>
        Thử lại
      </LibIuhButton>
    </LibIuhBox>
  );
}
