"use client";



import { LIB_IUH_COLORS } from "@/constants/colors";
import { LibIuhAvatar, LibIuhBox, LibIuhButtonBase, LibIuhChip, LibIuhDivider, LibIuhDrawer, LibIuhIconButton, LibIuhList, LibIuhListItemButton, LibIuhListItemIcon, LibIuhListItemText, LibIuhStack, LibIuhTooltip, LibIuhTypography, LibIuhFlexibleBox } from "@/shared/primitives";
import { useState } from "react";
import { styled } from "@mui/material/styles";
import { LIB_IUH_DESIGN as D } from "@/constants/design";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useMediaQuery, useTheme } from "@mui/material";
import { useAuth } from "@/lib/auth-context";
import { usePermission } from "@/lib/permission-context";
import LibIuhAvatarUser from "@/shared/LibIuhAvatarUser";
import LogoutIcon from "@mui/icons-material/LogoutOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import BarChartIcon from "@mui/icons-material/BarChartOutlined";
import AssistantIcon from "@mui/icons-material/SupportAgentOutlined";
import BookIcon from "@mui/icons-material/MenuBookOutlined";
import BookPlusIcon from "@mui/icons-material/BookmarkAddOutlined";
import BookReturnIcon from "@mui/icons-material/AssignmentReturnOutlined";
import CalendarIcon from "@mui/icons-material/CalendarMonthOutlined";
import DashboardIcon from "@mui/icons-material/DashboardOutlined";
import DoorIcon from "@mui/icons-material/DoorFrontOutlined";
import FaceIcon from "@mui/icons-material/FaceRetouchingNaturalOutlined";
import HistoryIcon from "@mui/icons-material/HistoryOutlined";
import LibraryIcon from "@mui/icons-material/LocalLibraryOutlined";
import MapIcon from "@mui/icons-material/MapOutlined";
import SearchIcon from "@mui/icons-material/SearchOutlined";
import ShieldIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import UserCheckIcon from "@mui/icons-material/HowToRegOutlined";
import UsersIcon from "@mui/icons-material/GroupsOutlined";
import SettingsIcon from "@mui/icons-material/SettingsOutlined";
import DynamicFormOutlinedIcon from "@mui/icons-material/DynamicFormOutlined";
import VisibilityIcon from "@mui/icons-material/VisibilityOutlined";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ActiveUserIcon from "@mui/icons-material/PersonPinCircleOutlined";

const stackHeightSx = { height: "100%" } as const;
const boxPxPySx = { px: 2.5, py: 3 } as const;
const buttonBaseWidthJustifyContentSx = { width: "100%", justifyContent: "flex-start", borderRadius: 2 } as const;
const stackAlignItemsPySx = { alignItems: "center", py: 0.5 } as const;
const boxHeightWidthSx = {
  height: 38,
  width: "auto",
  maxWidth: 190,
  objectFit: "contain",
} as const;
const dividerMxSx = { mx: 1.5 } as const;
const stackFlexMinHeightSx = { flex: 1, minHeight: 0, px: { md: 1, lg: "1.0416667vw", xl: 2.5 }, pb: 2, overflowY: "auto" } as const;
const boxPSx = { p: 1.25 } as const;
const stackAlignItemsPxSx = {
  alignItems: "center",
  px: 1,
  py: 0.75,
  borderRadius: 2,
  cursor: "pointer",
  transition: "background-color 0.15s ease",
  "&:hover": { bgcolor: "action.hover" },
} as const;
const typographyBody2FontWeightFontSizeSx = {
  fontWeight: 700,
  fontSize: 14,
  color: "text.primary",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
} as const;
const iconButtonOpacitySx = { opacity: 0.7, "&:hover": { opacity: 1 } } as const;
const logoutIconFontSizeSx = { fontSize: 16 } as const;
const iconButtonPositionTopSx = {
  position: "fixed",
  top: 12,
  left: 12,
  zIndex: 1400,
  bgcolor: "background.paper",
  boxShadow: "0 2px 8px rgba(30,96,145,0.12)",
  border: "1px solid",
  borderColor: "divider",
} as const;

const drawerWidth = D.sidebar.desktopWidth;
const mobileDrawerWidth = D.sidebar.mobileWidth;

const LibIuhSidebarSectionTitle = styled(LibIuhTypography)(({ theme }) => ({
  fontSize: D.fontSize.caption, fontWeight: D.fontWeight.semiBold, lineHeight: "18px",
  letterSpacing: 0, color: theme.palette.mode === "dark" ? LIB_IUH_COLORS.darkSecondary : LIB_IUH_COLORS.muted,
  display: "block", padding: "24px 0 12px", margin: 0,
}));
const LibIuhSidebarNavItem = styled(LibIuhListItemButton)(({ theme }) => ({
  "&&": {
    height: D.sidebar.itemHeight, minHeight: D.sidebar.itemHeight, padding: 12, gap: 12,
    borderRadius: D.radius, margin: 0, color: theme.palette.text.secondary,
    "& .MuiListItemIcon-root": { minWidth: 24, width: 24, color: theme.palette.primary.main },
    "& .MuiSvgIcon-root": { fontSize: D.sidebar.iconSize },
    "& .MuiListItemText-root": { margin: 0, minWidth: 0 },
    "& .MuiTypography-root": { fontSize: D.fontSize.body, fontWeight: D.fontWeight.bold, lineHeight: "24px", color: "inherit" },
    "&:hover": { backgroundColor: theme.palette.action.hover },
    "&.Mui-selected": {
      backgroundColor: theme.palette.primary.main, color: theme.palette.primary.contrastText,
      "& .MuiListItemIcon-root": { color: theme.palette.primary.contrastText },
      "&:hover": { backgroundColor: theme.palette.primary.dark },
    },
  },
})) as typeof LibIuhListItemButton;

const libraryItems = [
  { href: "/dashboard", label: "Bảng điều khiển", icon: DashboardIcon },
  { href: "/patrons", label: "Quản lý bạn đọc", icon: UsersIcon },
  { href: "/active", label: "Quản lý ra vào", icon: ActiveUserIcon },
  { href: "/gate", label: "Cổng kiểm soát Kiosk", icon: DoorIcon },
  { href: "/history", label: "Lịch sử ra vào", icon: HistoryIcon },
  { href: "/library/vr-tour", label: "Tham quan 3D Thư viện", icon: MapIcon },
];

const circulationItems = [
  { href: "/borrow", label: "Quản lý phiếu mượn", icon: BookPlusIcon },
  { href: "/return", label: "Quầy trả sách", icon: BookReturnIcon },
  { href: "/books", label: "Quản lý sách", icon: LibraryIcon },
];

const staffItems = [
  { href: "/staff-schedules", label: "Lịch", icon: CalendarIcon },
];

const aiItems = [
  { href: "/enroll", label: "Đăng ký khuôn mặt", icon: FaceIcon },
  { href: "/verify", label: "Xác thực khuôn mặt (1:1)", icon: UserCheckIcon },
  { href: "/identify", label: "Nhận diện bạn đọc (1:N)", icon: SearchIcon },
  { href: "/liveness", label: "Kiểm tra thực thể sống", icon: VisibilityIcon },
];

const staffAiItems = [
  { href: "/ai-assistant", label: "Trợ lý AI Thư viện", icon: AssistantIcon },
];

interface SidebarNavItem {
  href: string;
  label: string;
  icon: any;
  permission?: string;
}

const adminItems: SidebarNavItem[] = [
  { href: "/dashboard/admin", label: "Quản trị người dùng", icon: ShieldIcon, permission: "admin:users" },
  { href: "/dynamic-admin", label: "Phân quyền & Vai trò", icon: DynamicFormOutlinedIcon, permission: "admin:settings" },
  { href: "/knowledge-base", label: "Kho tri thức RAG (AI)", icon: BookIcon, permission: "admin:settings" },
  { href: "/settings", label: "Cài đặt hệ thống", icon: SettingsIcon, permission: "admin:settings" },
  { href: "/stats", label: "Báo cáo & Thống kê", icon: BarChartIcon, permission: "admin:stats" },
];

function NavSection({
  title, items, onClose,
}: {
  title: string;
  items: Array<{ href: string; label: string; icon: any }>;
  onClose?: () => void;
}) {
  const pathname = usePathname();
  return <LibIuhBox>
    <LibIuhSidebarSectionTitle variant="overline">{title}</LibIuhSidebarSectionTitle>
    <LibIuhList disablePadding>
      {items.map(item => {
        const Icon = item.icon;
        const selected = item.href === "/dashboard" ? pathname === item.href : pathname.startsWith(item.href);
        return <LibIuhSidebarNavItem key={item.href} component={Link} href={item.href}
          selected={selected} aria-current={selected ? "page" : undefined} onClick={onClose}>
          <LibIuhListItemIcon><Icon /></LibIuhListItemIcon>
          <LibIuhListItemText primary={<LibIuhTypography noWrap title={item.label}>{item.label}</LibIuhTypography>} />
        </LibIuhSidebarNavItem>;
      })}
    </LibIuhList>
  </LibIuhBox>;
}

export default function LibIuhSidebar() {
  const { user, logout } = useAuth();
  const theme = useTheme();
  const router = useRouter();
  const role = user?.role || "staff";
  const isAdminOrStaff = role === "admin" || role === "staff";

  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleClose = () => setMobileOpen(false);

  const isDark = theme.palette.mode === "dark";

  const { canAccessPage } = usePermission();

  const visibleLibraryItems = libraryItems.filter((item) => canAccessPage(item.href));
  const visibleCirculationItems = circulationItems.filter((item) => canAccessPage(item.href));
  const visibleStaffItems = staffItems.filter((item) => canAccessPage(item.href));
  const visibleStaffAiItems = staffAiItems.filter((item) => canAccessPage(item.href));
  const visibleAiItems = aiItems.filter((item) => canAccessPage(item.href));
  const visibleAdminItems = adminItems.filter((item) => canAccessPage(item.href));

  const drawerContent = (
    <LibIuhStack sx={stackHeightSx}>
      {/* ── Logo / Brand ─────────────────────────────────── */}
      <LibIuhBox sx={boxPxPySx}>
        <LibIuhButtonBase
          component={Link}
          href="/dashboard"
          onClick={handleClose}
          sx={buttonBaseWidthJustifyContentSx}
        >
          <LibIuhStack direction="row" spacing={1.5} sx={stackAlignItemsPySx}>
            <LibIuhBox
              component="img"
              src={isDark ? "/logo-white.png" : "/logo.png"}
              alt="IUH Logo"
              sx={boxHeightWidthSx}
            />
          </LibIuhStack>
        </LibIuhButtonBase>
      </LibIuhBox>

      <LibIuhDivider sx={dividerMxSx} />

      {/* ── Navigation ───────────────────────────────────── */}
      <LibIuhStack
        spacing={0}
        sx={stackFlexMinHeightSx}
      >
        {visibleLibraryItems.length > 0 && (
          <NavSection title="TỔNG QUAN" items={visibleLibraryItems} onClose={handleClose} />
        )}
        {visibleCirculationItems.length > 0 && (
          <NavSection title="THƯ VIỆN" items={visibleCirculationItems} onClose={handleClose} />
        )}
        {visibleStaffItems.length > 0 && (
          <NavSection title="LỊCH TRỰC" items={visibleStaffItems} onClose={handleClose} />
        )}
        {visibleStaffAiItems.length > 0 && (
          <NavSection title="TRỢ LÝ AI" items={visibleStaffAiItems} onClose={handleClose} />
        )}
        {visibleAiItems.length > 0 && (
          <NavSection title="NHẬN DIỆN" items={visibleAiItems} onClose={handleClose} />
        )}
        {visibleAdminItems.length > 0 && (
          <NavSection title="QUẢN TRỊ" items={visibleAdminItems} onClose={handleClose} />
        )}
      </LibIuhStack>

      <LibIuhDivider sx={dividerMxSx} />

      {/* ── User footer ──────────────────────────────────── */}
      <LibIuhBox sx={boxPSx}>
        <LibIuhStack
          direction="row"
          spacing={1}
          sx={stackAlignItemsPxSx}
          onClick={() => router.push("/profile")}
        >
          <LibIuhAvatarUser user={user} size={34} />
          <LibIuhFlexibleBox>
            <LibIuhTypography
              variant="body2"
              sx={typographyBody2FontWeightFontSizeSx}
            >
              {user?.full_name || user?.email?.split("@")[0] || "Thủ thư"}
            </LibIuhTypography>
            <LibIuhChip
              label={role === "admin" ? "QUẢN TRỊ VIÊN" : "THỦ THƯ TRỰC"}
              size="small"
              sx={{
                height: 18,
                fontSize: 12,
                fontWeight: 700,
                bgcolor: role === "admin" ? LIB_IUH_COLORS.primary : LIB_IUH_COLORS.primaryLight,
                color: role === "admin" ? LIB_IUH_COLORS.white : LIB_IUH_COLORS.primary,
                border: "none",
                borderRadius: "2px",
                "& .MuiChip-label": { px: 0.75 },
              }}
            />
          </LibIuhFlexibleBox>
          <LibIuhTooltip title="Đăng xuất">
            <LibIuhIconButton
              onClick={(e) => { e.stopPropagation(); logout(); }}
              size="small"
              color="error"
              sx={iconButtonOpacitySx}
            >
              <LogoutIcon sx={logoutIconFontSizeSx} />
            </LibIuhIconButton>
          </LibIuhTooltip>
        </LibIuhStack>
      </LibIuhBox>
    </LibIuhStack>
  );

  if (isMobile) {
    return (
      <>
        <LibIuhIconButton
          onClick={() => setMobileOpen(true)}
          sx={iconButtonPositionTopSx}
        >
          <MenuIcon />
        </LibIuhIconButton>
        <LibIuhDrawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleClose}
          ModalProps={{ keepMounted: true }}
          sx={{
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              borderRadius: 0,
              boxShadow: "none",
              width: mobileDrawerWidth,
              bgcolor: "background.paper",
              color: "text.primary",
              borderRight: "1px solid", borderColor: "divider",
            },
          }}
        >
          {drawerContent}
        </LibIuhDrawer>
      </>
    );
  }

  return (
    <LibIuhDrawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
              borderRadius: 0,
              boxShadow: "none",
          bgcolor: "background.paper",
          color: "text.primary",
          borderRight: "1px solid", borderColor: "divider",
        },
      }}
    >
      {drawerContent}
    </LibIuhDrawer>
  );
}
