"use client";


import { LibIuhAppBar, LibIuhAvatar, LibIuhBadge, LibIuhBox, LibIuhChip, LibIuhCircularProgress, LibIuhIconButton, LibIuhStack, LibIuhToolbar, LibIuhTooltip, LibIuhTypography, LibIuhButton, LibIuhCenteredStack } from "@/shared/primitives";
import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "@mui/material";
import BellIcon from "@mui/icons-material/NotificationsOutlined";
import Brightness6Icon from "@mui/icons-material/Brightness6Outlined";
import DarkModeIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeIcon from "@mui/icons-material/LightModeOutlined";
import { useColorMode } from "@/lib/mui-theme";
import { usePermission } from "@/lib/permission-context";
import api from "@/lib/api-client";
import LibIuhNotificationDropdown from "@/shared/LibIuhNotificationDropdown";
import LibIuhAvatarUser from "@/shared/LibIuhAvatarUser";

const appBarBorderBottomBorderColorSx = {
  borderBottom: 1,
  borderColor: "divider",
  borderTop: 0,
  bgcolor: "background.paper",
  color: "text.primary",
} as const;
const toolbarJustifyContentGapSx = { justifyContent: "space-between", gap: 1.5, minHeight: 68, pl: { xs: 6.5, md: 3 }, pr: { xs: 2, md: 3 } } as const;
const stackLayoutSx = { display: { xs: "none", md: "flex" }, alignItems: "center" } as const;
const typographySubtitle2FontFamilyFontWeightSx = {
  fontFamily: "'Wix Madefor Display', sans-serif",
  fontWeight: 700,
  letterSpacing: "0.02em",
  color: "text.primary",
  fontSize: "0.88rem",
} as const;
const boxPositionSx = { position: "relative" } as const;
const boxDisplayMinWidthSx = { display: { xs: "none", sm: "block" }, minWidth: 0, maxWidth: 160 } as const;
const typographyBody2FontWeightOverflowSx = { fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } as const;
const typographyCaptionTextTransformDisplaySx = { textTransform: "capitalize", display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } as const;

export default function LibIuhTopbar({ user }: { user: any }) {
  const theme = useTheme();
  const pathname = usePathname();
  const { permissions } = usePermission();
  const isKioskMode =
    permissions?.dashboardMode === "kiosk_borrow" || pathname === "/kiosk-borrow";
  const { mode, effectiveMode, preference, reducedMotion, toggleMode } = useColorMode();
  const [bellAnchorEl, setBellAnchorEl] = useState<HTMLElement | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const bellOpen = Boolean(bellAnchorEl);

  const modeIcon = useMemo(() => {
    if (preference === "auto") return <Brightness6Icon fontSize="small" />;
    return preference === "dark" ? <DarkModeIcon fontSize="small" /> : <LightModeIcon fontSize="small" />;
  }, [preference]);

  const modeTooltip = useMemo(() => {
    if (reducedMotion === "reduce") return "Chế độ hiển thị (Đã bật giảm chuyển động)";
    if (preference === "auto") return `Chế độ tự động (${effectiveMode === "dark" ? "Tối" : "Sáng"}) - Nhấn để thay đổi`;
    if (preference === "dark") return "Chế độ tối - Nhấn để chuyển";
    return "Chế độ sáng - Nhấn để chuyển";
  }, [preference, effectiveMode, reducedMotion]);

  useEffect(() => {
    if (isKioskMode) {
      setUnreadCount(0);
      return;
    }
    let mounted = true;

    const fetchCount = async () => {
      try {
        const { count } = await api.getUnreadCount();
        if (mounted) setUnreadCount(count);
      } catch {
        // silently fail
      }
    };

    fetchCount();

    // Poll every 30 seconds as fallback
    const interval = setInterval(fetchCount, 30000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, [isKioskMode]);

  const handleBellClick = (event: React.MouseEvent<HTMLElement>) => {
    if (bellAnchorEl) {
      setBellAnchorEl(null);
    } else {
      setBellAnchorEl(event.currentTarget);
    }
  };

  const handleBellClose = () => {
    setBellAnchorEl(null);
    // Refresh count after closing
    api.getUnreadCount().then(({ count }) => setUnreadCount(count)).catch(() => {});
  };

  return (
    <>
      <LibIuhAppBar
        position="sticky"
        color="default"
        elevation={0}
        sx={appBarBorderBottomBorderColorSx}
      >
        <LibIuhToolbar sx={toolbarJustifyContentGapSx}>
          {/* IUH Academic Branding Title */}
          <LibIuhStack direction="row" spacing={1.5} sx={stackLayoutSx}>
            <LibIuhBox
              sx={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                bgcolor: theme.palette.primary.main,
              }}
            />
            <LibIuhTypography
              variant="subtitle2"
              sx={typographySubtitle2FontFamilyFontWeightSx}
            >
              Thư viện IUH
            </LibIuhTypography>
          </LibIuhStack>

          <LibIuhCenteredStack direction="row" spacing={1.5}>
            {!isKioskMode && (
              <LibIuhBox sx={boxPositionSx}>
                <LibIuhTooltip title="Thông báo">
                  <LibIuhIconButton color="inherit" onClick={handleBellClick}>
                    <LibIuhBadge badgeContent={unreadCount > 0 ? (unreadCount > 99 ? "99+" : unreadCount) : 0} color="error" invisible={unreadCount === 0}>
                      <BellIcon fontSize="small" />
                    </LibIuhBadge>
                  </LibIuhIconButton>
                </LibIuhTooltip>
                <LibIuhNotificationDropdown anchorEl={bellAnchorEl} open={bellOpen} onClose={handleBellClose} />
              </LibIuhBox>
            )}
          <LibIuhTooltip title={modeTooltip} arrow>
            <LibIuhIconButton color="inherit" onClick={toggleMode}>
              {modeIcon}
            </LibIuhIconButton>
          </LibIuhTooltip>
          {isKioskMode ? (
            <LibIuhChip
              label="Trạm tự mượn"
              size="small"
              color="primary"
              variant="outlined"
              sx={{ fontWeight: 700 }}
            />
          ) : (
            <LibIuhStack direction="row" spacing={1.25} sx={{ alignItems: "center", pl: 1.5, borderLeft: `1px solid ${theme.palette.divider}` }}>
              <LibIuhAvatarUser user={user} size={36} />
              <LibIuhBox sx={boxDisplayMinWidthSx}>
                <LibIuhTypography variant="body2" sx={typographyBody2FontWeightOverflowSx}>
                  {user?.full_name || "Admin"}
                </LibIuhTypography>
                <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionTextTransformDisplaySx}>
                  {user?.role || "staff"}
                </LibIuhTypography>
              </LibIuhBox>
            </LibIuhStack>
          )}
        </LibIuhCenteredStack>
      </LibIuhToolbar>
    </LibIuhAppBar>
    </>
  );
}
