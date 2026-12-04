"use client";


import { LibIuhBox, LibIuhCircularProgress, LibIuhTypography } from "@/shared/primitives";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/lib/auth-context";

const boxLayoutSx = {
  minHeight: "100vh",
  bgcolor: "grey.900",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
} as const;
const boxLayoutSx2 = { display: "flex", flexDirection: "column", alignItems: "center", gap: 2 } as const;
const circularProgressColorSx = { color: "primary.light" } as const;

export default function KioskLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, isLoading, mounted, router]);

  if (!mounted || isLoading) {
    return (
      <LibIuhBox
        sx={boxLayoutSx}
      >
        <LibIuhBox sx={boxLayoutSx2}>
          <LibIuhCircularProgress size={40} sx={circularProgressColorSx} />
          <LibIuhTypography variant="body2" color="grey.400">
            Đang tải...
          </LibIuhTypography>
        </LibIuhBox>
      </LibIuhBox>
    );
  }

  if (!isAuthenticated) return null;

  return <>{children}</>;
}
