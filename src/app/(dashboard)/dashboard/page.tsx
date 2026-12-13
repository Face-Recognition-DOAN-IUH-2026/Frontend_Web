"use client";



import type { AccessLogPublic } from "@/interface/Iaccess";
import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhChip, LibIuhPaper, LibIuhStack, LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableContainer, LibIuhTableHead, LibIuhTableRow, LibIuhTypography, LibIuhCenteredStack } from "@/shared/primitives";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import LoginIcon from "@mui/icons-material/LoginOutlined";
import LogoutIcon from "@mui/icons-material/LogoutOutlined";
import UserCheckIcon from "@mui/icons-material/HowToRegOutlined";
import UsersIcon from "@mui/icons-material/GroupsOutlined";
import HistoryIcon from "@mui/icons-material/HistoryOutlined";
import MenuBookIcon from "@mui/icons-material/MenuBookOutlined";
import VideocamIcon from "@mui/icons-material/VideocamOutlined";
import { useAuth } from "@/lib/auth-context";
import { usePermission } from "@/lib/permission-context";
import { slideInRight, successPop } from "@/lib/animations";
import LibIuhStatCard from "@/shared/LibIuhStatCard";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import LibIuhLoadingOverlay from "@/shared/LibIuhLoadingOverlay";
import LibIuhLibraryBanner from "@/shared/LibIuhLibraryBanner";
import GreetingBar from "@/app/(dashboard)/_components/dashboard/GreetingBar";
import QuickActionBar from "@/app/(dashboard)/_components/dashboard/QuickActionBar";
import HourlyActivityChart from "@/app/(dashboard)/_components/dashboard/HourlyActivityChart";
import CameraStatusGrid from "@/app/(dashboard)/_components/dashboard/CameraStatusGrid";
import BorrowSummaryCard from "@/app/(dashboard)/_components/dashboard/BorrowSummaryCard";
import LibIuhConditionAttentionSection from "@/shared/LibIuhConditionAttentionSection";
import TodayScheduleCard from "@/app/(dashboard)/_components/dashboard/TodayScheduleCard";
import RecentNotificationsCard from "@/app/(dashboard)/_components/dashboard/RecentNotificationsCard";
import { useDashboardData } from "@/hooks/useDashboardData";

const chipHeightFontSizeSx3 = {
  height: 22,
  fontSize: "0.7rem",
  fontWeight: 700,
  bgcolor: "rgba(239, 68, 68, 0.12)",
  color: LIB_IUH_LEGACY_COLORS["#DC2626"],
  border: "1px solid rgba(239, 68, 68, 0.25)",
} as const;
const chipHeightFontSizeSx4 = {
  height: 22,
  fontSize: "0.7rem",
  fontWeight: 700,
  bgcolor: "rgba(16, 185, 129, 0.14)",
  color: LIB_IUH_LEGACY_COLORS["#059669"],
  border: "1px solid rgba(16, 185, 129, 0.3)",
} as const;
const chipHeightFontSizeSx5 = {
  height: 22,
  fontSize: "0.7rem",
  fontWeight: 700,
  bgcolor: "rgba(245, 158, 11, 0.14)",
  color: LIB_IUH_LEGACY_COLORS["#D97706"],
  border: "1px solid rgba(245, 158, 11, 0.3)",
} as const;
const avatarBgcolorWidthSx = { bgcolor: LIB_IUH_COLORS.primary, width: 42, height: 42, boxShadow: "0 2px 8px rgba(48, 79, 254, 0.35)" } as const;
const historyIconFontSizeColorSx = { fontSize: 24, color: LIB_IUH_LEGACY_COLORS["#FFF"] } as const;
const typographySubtitle1FontWeightColorSx = { fontWeight: 700, color: LIB_IUH_COLORS.primary } as const;
const avatarWidthHeightSx = {
  width: 32,
  height: 32,
  borderRadius: 1.5,
  fontSize: "0.8rem",
  fontWeight: 700,
  bgcolor: "primary.main",
  color: LIB_IUH_LEGACY_COLORS["#FFF"],
} as const;

const chipHeightFontSizeSx = {
  height: 22,
  fontSize: "0.7rem",
  fontWeight: 600,
  bgcolor: "action.hover",
  color: "text.secondary",
} as const;
const chipHeightFontSizeSx2 = {
  height: 22,
  fontSize: "0.7rem",
  bgcolor: "action.hover",
} as const;
const boxLayoutSx = { display: "grid", gridTemplateColumns: { xs: "1fr", xl: "minmax(0, 2.08fr) minmax(320px, 1fr)" }, gap: 2.5, alignItems: "start" } as const;
const boxLayoutSx2 = { display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }, gap: 2 } as const;
const boxLayoutSx3 = { display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1fr" }, gap: 3, alignItems: "stretch" } as const;
const boxLayoutSx4 = { display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" }, gap: 3, alignItems: "stretch" } as const;
const tableContainerMaxHeightOverflowYSx = { maxHeight: 340, overflowY: "auto" } as const;
const tableRowAppearanceSx = { "& .MuiTableCell-head": { fontWeight: 700, bgcolor: "action.hover", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: 0.5, color: "text.secondary", py: 1.25 } } as const;
const tableCellPlSx = { pl: 2.5 } as const;
const tableCellPrSx = { pr: 2.5 } as const;
const tableCellPlFontFamilySx = { pl: 2.5, fontFamily: "'JetBrains Mono', monospace", fontSize: "0.78rem", color: "text.secondary", whiteSpace: "nowrap" } as const;
const typographyBody2FontWeightFontSizeSx = { fontWeight: 700, fontSize: "0.84rem", lineHeight: 1.2 } as const;
const typographyCaptionFontFamilyFontSizeSx = { fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem" } as const;

function formatTime(value?: string) {
  if (!value) return "--:--";
  return new Date(value).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
}

function statusChip(status?: string) {
  if (status === "success" || status === "granted") {
    return (
      <LibIuhChip
        size="small"
        label="Thành công"
        sx={{
          height: 22,
          fontSize: "0.7rem",
          fontWeight: 700,
          bgcolor: "rgba(16, 185, 129, 0.12)",
          color: LIB_IUH_LEGACY_COLORS["#059669"],
          border: "1px solid rgba(16, 185, 129, 0.25)",
          animation: `${successPop} 0.35s ease-out`,
        }}
      />
    );
  }
  if (status === "denied") {
    return (
      <LibIuhChip
        size="small"
        label="Từ chối"
        sx={chipHeightFontSizeSx3}
      />
    );
  }
  return (
    <LibIuhChip
      size="small"
      label={status || "Không rõ"}
      sx={chipHeightFontSizeSx}
    />
  );
}

function accessTypeChip(type?: string) {
  if (type === "entry") {
    return (
      <LibIuhChip
        size="small"
        label="Vào"
        sx={chipHeightFontSizeSx4}
      />
    );
  }
  if (type === "exit") {
    return (
      <LibIuhChip
        size="small"
        label="Ra"
        sx={chipHeightFontSizeSx5}
      />
    );
  }
  return (
    <LibIuhChip
      size="small"
      label={type || "-"}
      sx={chipHeightFontSizeSx2}
    />
  );
}

export default function DashboardPage() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const { can, canAccessPage, permissions } = usePermission();
  const router = useRouter();
  const data = useDashboardData();

  const canSeeBorrows = can("borrows", "read") || can("stats", "read");
  const canSeeBooks = can("books", "read");
  const canSeeSchedules = can("schedules", "read");
  const canSeeAccess = canAccessPage("/active") || canAccessPage("/gate") || canAccessPage("/history");
  const isCompactMode = permissions?.dashboardMode === "compact";

  useEffect(() => {
    if (!isLoading && !isAuthenticated) router.push("/login");
  }, [isLoading, isAuthenticated, router]);

  useEffect(() => {
    if (permissions?.dashboardMode === "kiosk_borrow") {
      router.replace("/kiosk-borrow");
    }
  }, [permissions?.dashboardMode, router]);

  const stats = data.stats;
  const borrowStats = data.borrowStats;
  const cameras = data.cameraStatuses;

  // 1. Góc trên bên trái: Hiện diện thực tế (Active Patrons / Sức chứa phòng đọc)
  const LIBRARY_CAPACITY = 200; // Sức chứa danh định phòng đọc
  const activeCount = stats?.active_patrons ?? 0;
  const occupancyPct = stats?.active_patrons != null
    ? Math.min(100, Math.round((activeCount / LIBRARY_CAPACITY) * 100))
    : undefined;

  // 2. Lưu lượng ra/vào hôm nay & mốc so sánh
  const todayEntries = stats?.today_entries ?? 0;
  const todayExits = stats?.today_exits ?? 0;
  const totalFlow = todayEntries + todayExits;
  const entryPct = totalFlow > 0 ? Math.round((todayEntries / totalFlow) * 100) : undefined;

  // 3. Tình trạng mượn sách & Cảnh báo quá hạn (Tô màu có mục đích)
  const activeBorrows = borrowStats?.active ?? 0;
  const overdueBorrows = borrowStats?.overdue ?? 0;
  const hasOverdue = overdueBorrows > 0;
  const borrowPct = borrowStats?.total && borrowStats.total > 0
    ? Math.min(100, Math.round((activeBorrows / borrowStats.total) * 100))
    : undefined;

  // 4. Trạng thái hạ tầng AI (Camera & Cổng)
  const totalCams = cameras.length;
  const onlineCams = cameras.filter((c) => c.connected && c.running).length;
  const allCamsOnline = totalCams > 0 && onlineCams === totalCams;
  const hasOfflineCams = totalCams > 0 && onlineCams < totalCams;

  if (isLoading || !isAuthenticated) {
    return <LibIuhLoadingOverlay loading message="Đang tải..." />;
  }

  return (
    <LibIuhStack spacing={2.5}>
      {data.error ? <LibIuhAlert severity="warning">{data.error}</LibIuhAlert> : null}

      <LibIuhBox sx={boxLayoutSx}>
<LibIuhStack spacing={2.5}><LibIuhLibraryBanner />
<GreetingBar
        userName={user?.full_name || user?.email || "Admin"}
        onRefresh={data.refresh}
        liveConnected={!!stats}
      />
<QuickActionBar />
<LibIuhBox sx={boxLayoutSx2}>
        {/* Card 1 (Top-Left): Chỉ số sinh mạng tức thì - Đang có mặt & Sức chứa */}
        <LibIuhStatCard
          label="Đang có mặt"
          value={stats?.active_patrons ?? "—"}
          icon={UserCheckIcon}
          gradient={`linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_COLORS.textSecondary} 100%)`}
          pct={occupancyPct}
          delta={occupancyPct != null ? `${occupancyPct}% sức chứa (${activeCount}/${LIBRARY_CAPACITY} chỗ)` : undefined}
          deltaColor={occupancyPct && occupancyPct >= 90 ? "error" : occupancyPct && occupancyPct >= 75 ? "warning" : "default"}
          href="/active"
          index={0}
        />

        {/* Card 2: Lưu lượng check-in hôm nay kèm mốc đối chiếu lượt ra */}
        <LibIuhStatCard
          label="Lượt vào hôm nay"
          value={stats?.today_entries ?? "—"}
          icon={LoginIcon}
          gradient={`linear-gradient(135deg, ${LIB_IUH_COLORS.warning} 0%, ${LIB_IUH_COLORS.warning} 100%)`}
          pct={entryPct}
          delta={stats ? `Đã check-out: ${todayExits} lượt` : undefined}
          deltaColor="default"
          href="/history"
          index={1}
        />

        {/* Card 3: Sách đang mượn - Chỉ dùng đỏ khi có sách quá hạn */}
        <LibIuhStatCard
          label="Sách đang mượn"
          value={borrowStats ? activeBorrows : "—"}
          icon={MenuBookIcon}
          gradient={hasOverdue ? `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_COLORS.primaryDark} 100%)` : `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#475569"]} 0%, ${LIB_IUH_LEGACY_COLORS["#334155"]} 100%)`}
          pct={borrowPct}
          delta={borrowStats ? (hasOverdue ? `⚠ ${overdueBorrows} cuốn quá hạn cần thu hồi` : "✓ 0 quá hạn (Đúng hạn)") : undefined}
          deltaColor={hasOverdue ? "error" : "success"}
          href={hasOverdue ? "/return" : "/books"}
          index={2}
        />

        {/* Card 4: Hạ tầng AI - Xanh lá khi 100% online, Đỏ khi có thiết bị ngắt kết nối */}
        <LibIuhStatCard
          label="Camera & Cổng AI"
          value={totalCams > 0 ? `${onlineCams}/${totalCams} Online` : "—"}
          icon={VideocamIcon}
          gradient={hasOfflineCams ? `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#DC2626"]} 0%, ${LIB_IUH_LEGACY_COLORS["#B91C1C"]} 100%)` : allCamsOnline ? `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#059669"]} 0%, ${LIB_IUH_LEGACY_COLORS["#047857"]} 100%)` : `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#64748B"]} 0%, ${LIB_IUH_LEGACY_COLORS["#475569"]} 100%)`}
          pct={totalCams > 0 ? Math.round((onlineCams / totalCams) * 100) : undefined}
          delta={totalCams > 0 ? (allCamsOnline ? "● 100% thiết bị hoạt động bình thường" : `⚠ ${totalCams - onlineCams} thiết bị mất kết nối`) : "Chưa có thiết bị"}
          deltaColor={allCamsOnline ? "success" : hasOfflineCams ? "error" : "default"}
          href="/gate"
          index={3}
        />
      </LibIuhBox>
{(canSeeBorrows || canSeeBooks) && <BorrowSummaryCard borrowStats={data.borrowStats} borrows={data.activeBorrows} loading={data.loading} />}</LibIuhStack>
<LibIuhStack spacing={2.5}>{canSeeSchedules && <TodayScheduleCard assignments={data.todaySchedule} loading={data.loading} />}
<RecentNotificationsCard notifications={data.notifications} loading={data.loading} /></LibIuhStack>
</LibIuhBox>


      {/* Lối tắt tác nghiệp 1-chạm cho Thủ thư */}


      {/* Dãy chỉ số KPI tuân thủ quy tắc 5 giây (Bấm để mở trang chi tiết) */}


      {/* Cảnh báo quá hạn có lối xử lý: KPI chỉ báo, banner này dẫn đi thu hồi */}
      {hasOverdue && canSeeBorrows ? (
        <LibIuhPaper
          variant="outlined"
          sx={{
            p: 2,
            borderRadius: 1,
            borderColor: "rgba(48, 79, 254, 0.35)",
            bgcolor: (theme) => theme.palette.mode === "dark" ? "rgba(48, 79, 254, 0.15)" : "rgba(254, 242, 242, 0.8)",
            borderWidth: 1.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1.5,
            boxShadow: "0 4px 16px rgba(48, 79, 254, 0.08)",
          }}
        >
          <LibIuhCenteredStack direction="row" spacing={1.5}>
            <LibIuhAvatar sx={avatarBgcolorWidthSx}>
              <HistoryIcon sx={historyIconFontSizeColorSx} />
            </LibIuhAvatar>
            <LibIuhBox>
              <LibIuhTypography variant="subtitle1" sx={typographySubtitle1FontWeightColorSx}>
                {overdueBorrows} cuốn sách đã quá hạn mượn cần thu hồi
              </LibIuhTypography>
              <LibIuhTypography variant="body2" color="text.secondary">
                Kiểm tra thông tin độc giả và tiếp nhận tại quầy trả sách
              </LibIuhTypography>
            </LibIuhBox>
          </LibIuhCenteredStack>
          <LibIuhButton
            component={Link}
            href="/return"
            variant="contained"
            color="error"
            endIcon={<ArrowForwardIcon />}
          >
            Đến quầy trả sách
          </LibIuhButton>
        </LibIuhPaper>
      ) : null}

      {/* Hàng 2: Trọng tâm giám sát mật độ cao điểm & Tác nghiệp mượn trả */}
      {!isCompactMode && canSeeAccess && (
        <LibIuhBox sx={boxLayoutSx3}>
          <HourlyActivityChart logs={data.hourlyLogs} loading={data.loading} />
        </LibIuhBox>
      )}

      {/* Hàng 3: Giám sát chi tiết Camera & Nhật ký ra vào thời gian thực */}
      {!isCompactMode && canSeeAccess && (
        <LibIuhBox sx={boxLayoutSx4}>
          <CameraStatusGrid cameras={data.cameraStatuses} loading={data.loading} />

        <LibIuhDashboardCard
          title="Hoạt động gần đây"
          subtitle="Các lượt ra/vào mới nhất"
          actions={
            <LibIuhButton component={Link} href="/history" endIcon={<ArrowForwardIcon />} size="small">
              Xem tất cả
            </LibIuhButton>
          }
          noPadding
        >
          <LibIuhLoadingOverlay loading={data.loading} message="Đang tải...">
            {data.recentLogs.length === 0 ? (
              <LibIuhEmptyState title="Chưa có hoạt động nào" description="Các lượt ra/vào sẽ hiển thị ở đây" />
            ) : (
              <LibIuhTableContainer sx={tableContainerMaxHeightOverflowYSx}>
                <LibIuhTable size="small">
                  <LibIuhTableHead>
                    <LibIuhTableRow sx={tableRowAppearanceSx}>
                      <LibIuhTableCell sx={tableCellPlSx}>Thời gian</LibIuhTableCell>
                      <LibIuhTableCell>Độc giả</LibIuhTableCell>
                      <LibIuhTableCell align="center">Loại</LibIuhTableCell>
                      <LibIuhTableCell align="center" sx={tableCellPrSx}>Trạng thái</LibIuhTableCell>
                    </LibIuhTableRow>
                  </LibIuhTableHead>
                  <LibIuhTableBody>
                    {data.recentLogs.map((log, idx) => {
                      const initial = (log.patron_name || "U").trim().charAt(0).toUpperCase();
                      return (
                        <LibIuhTableRow
                          key={log.id}
                          hover
                          sx={{
                            animation: `${slideInRight} 0.3s ease-out`,
                            animationDelay: `${idx * 0.04}s`,
                            animationFillMode: "both",
                            "& td": { py: 1.25 },
                          }}
                        >
                          <LibIuhTableCell sx={tableCellPlFontFamilySx}>
                            {formatTime(log.access_time)}
                          </LibIuhTableCell>
                          <LibIuhTableCell>
                            <LibIuhCenteredStack direction="row" spacing={1.25}>
                              <LibIuhAvatar
                                sx={avatarWidthHeightSx}
                              >
                                {initial}
                              </LibIuhAvatar>
                              <LibIuhBox>
                                <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFontSizeSx}>
                                  {log.patron_name || "Không rõ tên"}
                                </LibIuhTypography>
                                <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontFamilyFontSizeSx}>
                                  {log.student_code || log.patron_id || "---"}
                                </LibIuhTypography>
                              </LibIuhBox>
                            </LibIuhCenteredStack>
                          </LibIuhTableCell>
                          <LibIuhTableCell align="center">{accessTypeChip(log.access_type)}</LibIuhTableCell>
                          <LibIuhTableCell align="center" sx={tableCellPrSx}>{statusChip(log.status)}</LibIuhTableCell>
                        </LibIuhTableRow>
                      );
                    })}
                  </LibIuhTableBody>
                </LibIuhTable>
              </LibIuhTableContainer>
            )}
          </LibIuhLoadingOverlay>
        </LibIuhDashboardCard>
      </LibIuhBox>
      )}



      {/* Sách cần xử lý: sửa chữa / thanh lý (Bảo trì kho) */}
      {canSeeBooks && <LibIuhConditionAttentionSection />}
    </LibIuhStack>
  );
}
