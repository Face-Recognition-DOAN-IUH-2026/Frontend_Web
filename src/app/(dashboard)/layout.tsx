"use client";
import ScrollToTop from "@/app/_components/ScrollToTop";


  import { LibIuhAppBar, LibIuhAvatar, LibIuhBadge, LibIuhBox, LibIuhChip, LibIuhCircularProgress, LibIuhIconButton, LibIuhToolbar, LibIuhTooltip, LibIuhTypography, LibIuhButton, LibIuhBoldText, LibIuhCenteredStack } from "@/shared/primitives";
  import { useEffect, useMemo, useState } from "react";
  import { useRouter } from "next/navigation";
  import { useAuth } from "@/lib/auth-context";
  import LibIuhTopbar from "@/shared/LibIuhTopbar";
  import LibIuhSidebar from "@/shared/LibIuhSidebar";




import { PermissionProvider, usePermission } from "@/lib/permission-context";
import { usePathname } from "next/navigation";

import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

const boxFlexDisplaySx = { flex: 1, display: "grid", placeItems: "center", minHeight: 300 } as const;
const boxLayoutSx = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  p: 4,
  textAlign: "center",
  bgcolor: "background.paper",
  borderRadius: 1,
  border: 1,
  borderColor: "divider",
  my: "auto",
} as const;
const avatarWidthHeightSx = {
  width: 56,
  height: 56,
  bgcolor: "error.light",
  color: "error.main",
  mb: 2,
} as const;
const typographyBody1MbMaxWidthSx = { mb: 3, maxWidth: 500 } as const;
const buttonContainedTextTransformBorderRadiusSx = { textTransform: "none", borderRadius: 2 } as const;
const boxMinHeightBgcolorSx = { minHeight: "100vh", bgcolor: "background.default", display: "grid", placeItems: "center" } as const;
const boxDisplayMinHeightSx = { display: "flex", minHeight: "100vh", bgcolor: "background.default" } as const;
const boxFlexMinWidthSx = { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" } as const;
const boxFlexDisplaySx2 = { flex: 1, display: "flex", flexDirection: "column", p: { xs: 2, md: 2.5 } } as const;

function DashboardGuard({ children }: { children: React.ReactNode }) {
  const { canAccessPage, loading, permissions } = usePermission();
  const pathname = usePathname();
  const router = useRouter();

  const isPatron = permissions?.role?.toLowerCase() === "patron";
  const isAllowed =
    canAccessPage(pathname) &&
    !(isPatron && pathname === "/dashboard" && !permissions?.isCustom);
  const fallbackPage = isPatron
    ? "/patron-enroll"
    : permissions?.allowedPages?.[0] || "/dashboard";

  useEffect(() => {
    if (!loading && permissions && !isAllowed && fallbackPage && fallbackPage !== pathname) {
      router.replace(fallbackPage);
    }
  }, [loading, permissions, isAllowed, fallbackPage, pathname, router]);

  if (loading && !permissions) {
    return (
      <LibIuhBox sx={boxFlexDisplaySx}>
        <LibIuhCircularProgress size={32} />
      </LibIuhBox>
    );
  }

  if (!isAllowed) {
    return (
      <LibIuhBox
        sx={boxLayoutSx}
      >
        <LibIuhAvatar
          sx={avatarWidthHeightSx}
        >
          <LockOutlinedIcon fontSize="large" />
        </LibIuhAvatar>
        <LibIuhBoldText variant="h5" color="error.main" gutterBottom>
          Truy cập bị từ chối (403 Forbidden)
        </LibIuhBoldText>
        <LibIuhTypography variant="body1" color="text.secondary" sx={typographyBody1MbMaxWidthSx}>
          Tài khoản của bạn chưa được cấp quyền truy cập trang này (<code>{pathname}</code>). Vui lòng liên hệ Quản trị viên để được cấp quyền.
        </LibIuhTypography>
        <LibIuhButton
          variant="contained"
          onClick={() => router.replace(fallbackPage)}
          sx={buttonContainedTextTransformBorderRadiusSx}
        >
          {fallbackPage === "/borrow" ? "Về trang Tự mượn sách" : "Quay lại trang được phép"}
        </LibIuhButton>
      </LibIuhBox>
    );
  }

  return <>{children}</>;
}

function DashboardShell({ user, children }: { user: any; children: React.ReactNode }) {
  const { permissions } = usePermission();
  const isSinglePageKiosk =
    permissions?.dashboardMode === "kiosk_borrow" ||
    (permissions?.allowedPages?.length === 1 &&
      (permissions.allowedPages[0] === "/kiosk-borrow" ||
        permissions.allowedPages[0] === "/borrow"));

  return (
    <LibIuhBox sx={boxDisplayMinHeightSx}>
      {!isSinglePageKiosk && <LibIuhSidebar />}
      <LibIuhBox sx={boxFlexMinWidthSx}>
        <LibIuhTopbar user={user} />
        <LibIuhBox component="main" sx={boxFlexDisplaySx2}>
          <DashboardGuard>{children}</DashboardGuard>
        </LibIuhBox>
      </LibIuhBox>
      <ScrollToTop />
    </LibIuhBox>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <LibIuhBox sx={boxMinHeightBgcolorSx}>
        <LibIuhCenteredStack spacing={2}>
          <LibIuhCircularProgress color="primary" />
          <LibIuhTypography variant="body2" color="text.secondary">Đang tải...</LibIuhTypography>
        </LibIuhCenteredStack>
      </LibIuhBox>
    );
  }

  if (!isAuthenticated) return null;

  return (
    <PermissionProvider>
      <DashboardShell user={user}>{children}</DashboardShell>
    </PermissionProvider>
  );
}
