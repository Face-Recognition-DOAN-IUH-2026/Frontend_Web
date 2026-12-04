"use client";




import { LibIuhBox, LibIuhCircularProgress, LibIuhStack, LibIuhTypography } from "@/shared/primitives";

const stackAlignItemsJustifyContentSx = {
  alignItems: "center",
  justifyContent: "center",
  py: 8,
  minHeight: 200,
} as const;
interface LoadingOverlayProps {
  loading?: boolean;
  message?: string;
  children?: React.ReactNode;
}

export default function LibIuhLoadingOverlay({ loading = true, message, children }: LoadingOverlayProps) {
  if (!loading) return <>{children}</>;

  return (
    <LibIuhStack
      spacing={1.5}
      sx={stackAlignItemsJustifyContentSx}
    >
      <LibIuhCircularProgress />
      {message && (
        <LibIuhTypography variant="body2" color="text.secondary">
          {message}
        </LibIuhTypography>
      )}
    </LibIuhStack>
  );
}
