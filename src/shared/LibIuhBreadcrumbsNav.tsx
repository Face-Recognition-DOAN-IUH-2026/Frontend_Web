"use client";



import { LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhBox, LibIuhTypography } from "@/shared/primitives";
import React from "react";
import { LIB_IUH_COLORS } from "@/constants/colors";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Breadcrumbs, useTheme } from "@mui/material";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";

const boxMtSx = { mt: 0.25 } as const;
const homeOutlinedIconFontSizeSx = { fontSize: 15 } as const;

const ROUTE_NAME_MAP: Record<string, string> = {
  dashboard: "Tổng quan thư viện",
  books: "Danh sách đầu sách",
  patrons: "Quản lý bạn đọc",
  active: "Bạn đọc đang có mặt",
  borrow: "Quầy mượn sách",
  return: "Quầy trả sách",
  gate: "Cổng kiểm soát Kiosk",
  "staff-schedules": "Lịch trực thủ thư",
  history: "Nhật ký vào ra & Mượn trả",
  "vr-tour": "Tham quan 3D Thư viện",
  stats: "Báo cáo & Thống kê",
  admin: "Quản trị người dùng",
  "dynamic-admin": "Phân quyền & Vai trò",
  settings: "Cài đặt hệ thống",
  "ai-assistant": "Trợ lý AI Thủ thư",
  enroll: "Đăng ký khuôn mặt",
  verify: "Xác thực khuôn mặt (1:1)",
  identify: "Nhận diện bạn đọc (1:N)",
  liveness: "Kiểm tra thực thể sống",
  profile: "Hồ sơ & Tài khoản cá nhân",
  notifications: "Trung tâm thông báo",
};

export function LibIuhBreadcrumbsNav({ currentLabel, labels }: { currentLabel?: string; labels?: Readonly<Record<string, string>> } = {}) {
  const pathname = usePathname();
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  // Split pathname into segments
  const segments = pathname.split("/").filter(Boolean);

  // If on root dashboard, don't overwhelm with redundant breadcrumbs
  if (segments.length === 0 || (segments.length === 1 && segments[0] === "dashboard")) {
    return null;
  }

  return (
    <LibIuhBox sx={boxMtSx}>
      <Breadcrumbs
        separator={<NavigateNextIcon sx={{ fontSize: 14, color: isDark ? LIB_IUH_LEGACY_COLORS["#64748B"] : LIB_IUH_LEGACY_COLORS["#94A3B8"] }} />}
        aria-label="breadcrumb"
      >
        <Link
          href="/dashboard"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            textDecoration: "none",
            color: isDark ? LIB_IUH_COLORS.darkSecondary : LIB_IUH_COLORS.text,
            fontSize: 16,
            fontWeight: 500,
            fontFamily: "'Wix Madefor Display', sans-serif",
          }}
        >
          <HomeOutlinedIcon sx={homeOutlinedIconFontSizeSx} />
          <span>Bảng điều khiển</span>
        </Link>

        {segments.map((seg, idx) => {
          const isLast = idx === segments.length - 1;
          const href = "/" + segments.slice(0, idx + 1).join("/");
          const title = (isLast ? currentLabel : undefined) ?? labels?.[href] ?? (ROUTE_NAME_MAP[seg] || decodeURIComponent(seg));

          if (isLast) {
            return (
              <LibIuhTypography
                key={href}
                aria-current="page"
                sx={{
                  fontSize: 16,
                  fontWeight: 500,
                  fontFamily: "'Wix Madefor Display', sans-serif",
                  color: isDark ? LIB_IUH_COLORS.darkSecondary : LIB_IUH_COLORS.muted,
                }}
              >
                {title}
              </LibIuhTypography>
            );
          }

          return (
            <Link
              key={href}
              href={href}
              style={{
                textDecoration: "none",
                color: isDark ? LIB_IUH_COLORS.darkSecondary : LIB_IUH_COLORS.text,
                fontSize: 16,
                fontWeight: 500,
                fontFamily: "'Wix Madefor Display', sans-serif",
              }}
            >
              {title}
            </Link>
          );
        })}
      </Breadcrumbs>
    </LibIuhBox>
  );
}

export default LibIuhBreadcrumbsNav;
