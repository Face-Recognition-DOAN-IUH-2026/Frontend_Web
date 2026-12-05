"use client";



import type { CameraStatus, ActivePatron } from "@/interface/Iaccess";
import type { KpiCardProps } from "@/interface/Istatistics";
import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhBox, LibIuhButton, LibIuhChip, LibIuhCircularProgress, LibIuhStack, LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableContainer, LibIuhTableHead, LibIuhTableRow, LibIuhTypography, LibIuhBoldText, LibIuhCenteredStack, LibIuhSemiboldText, LibIuhMonospaceText, LibIuhSpacedStack, LibIuhJustifiedStack } from "@/shared/primitives";
import { useCallback, useEffect, useState } from "react";
import { useTheme } from "@mui/material";
import CameraIcon from "@mui/icons-material/PhotoCameraOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircleOutlined";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutlineOutlined";
import PeopleIcon from "@mui/icons-material/HowToRegOutlined";
import RefreshIcon from "@mui/icons-material/RefreshOutlined";
import SettingsInputAntennaIcon from "@mui/icons-material/SettingsInputAntennaOutlined";
import api, { getErrorMessage } from "@/lib/api-client";
import LibIuhReportStatCard from "@/shared/LibIuhReportStatCard";
import LibIuhSectionLayout from "@/shared/LibIuhSectionLayout";
import LibIuhTabNavigation from "@/shared/LibIuhTabNavigation";
import LibIuhKpiGrid from "@/shared/LibIuhKpiGrid";

const boxLayoutSx = { display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 3 } as const;
const typographyH6FontWeightMbSx = { fontWeight: 700, mb: 2 } as const;
const boxLayoutSx2 = { display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" }, gap: 2 } as const;
const stackAlignItemsMbSx = { alignItems: "center", mb: 1.5 } as const;
const cameraIconFontSizeColorSx = { fontSize: 22, color: "white" } as const;
const boxFlexSx = { flex: 1 } as const;
const checkCircleIconFontSizeColorSx = { fontSize: 14, color: "success.main" } as const;
const errorOutlineIconFontSizeColorSx = { fontSize: 14, color: "error.main" } as const;
const typographyCaptionFontWeightFontFamilySx = { fontWeight: 700, fontFamily: "monospace" } as const;
const chipHeightFontSizeSx = { height: 20, fontSize: "0.7rem" } as const;
const typographyCaptionMtLineHeightSx = { mt: 0.5, lineHeight: 1.3 } as const;
const stackMaxHeightOverflowYSx = { maxHeight: 500, overflowY: "auto" } as const;
const boxBorderRadiusBorderSx = {
  borderRadius: 2,
  border: "1px solid",
  borderColor: "divider",
  p: 1.5,
  transition: "background 0.15s",
  "&:hover": { bgcolor: "action.hover" },
} as const;
const stackAlignItemsMinWidthSx = { alignItems: "center", minWidth: 0 } as const;
const typographyBody2FontWeightFontSizeSx = { fontWeight: 700, fontSize: "0.85rem" } as const;
const boxTextAlignMinWidthSx = { textAlign: "right", minWidth: 120 } as const;
const stackAlignItemsJustifyContentSx = { alignItems: "center", justifyContent: "flex-end" } as const;

const tabs = [
  { label: "Tổng quan", href: "/stats" },
              { label: "Báo cáo nghiệp vụ", href: "/stats/reports" },
  { label: "Tài chính", href: "/stats/finance" },
  { label: "Kho sách", href: "/stats/inventory" },
  { label: "Nhận diện", href: "/stats/recognition" },
  { label: "Real-time", href: "/stats/realtime" },
];

export default function RealtimePage() {
  const theme = useTheme();
  const [cameraStatuses, setCameraStatuses] = useState<CameraStatus[]>([]);
  const [activePatrons, setActivePatrons] = useState<ActivePatron[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [camerasRes, patronsRes] = await Promise.allSettled([
        api.getCameraStatus(),
        api.getActivePatrons(),
      ]);
      if (camerasRes.status === "fulfilled") setCameraStatuses(camerasRes.value);
      if (patronsRes.status === "fulfilled") setActivePatrons(patronsRes.value.items);
    } catch (err: any) {
      setError(getErrorMessage(err) || "Lỗi tải dữ liệu real-time");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, [fetchData]);

  const onlineCameras = cameraStatuses.filter((c) => c.connected).length;
  const totalCameras = cameraStatuses.length;

  const kpiCards: KpiCardProps[] = [
    {
      label: "Camera hoạt động",
      value: `${onlineCameras}/${totalCameras}`,
      icon: <CameraIcon />,
      gradient: onlineCameras === totalCameras
        ? `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#059669"]} 0%, ${LIB_IUH_LEGACY_COLORS["#047857"]} 100%)`
        : onlineCameras > 0
        ? `linear-gradient(135deg, ${LIB_IUH_COLORS.warning} 0%, ${LIB_IUH_COLORS.warning} 100%)`
        : `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#DC2626"]} 0%, ${LIB_IUH_LEGACY_COLORS["#B91C1C"]} 100%)`,
      delta: onlineCameras === totalCameras ? "Tất cả online" : `${totalCameras - onlineCameras} offline`,
      deltaColor: onlineCameras === totalCameras ? "success" : onlineCameras > 0 ? "warning" : "error",
    },
    {
      label: "Độc giả đang có mặt",
      value: activePatrons.length,
      icon: <PeopleIcon />,
      gradient: `linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_COLORS.textSecondary} 100%)`,
      delta: "Đang trong thư viện",
      deltaColor: "default" as const,
    },
    {
      label: "Trạng thái kết nối",
      value: onlineCameras === totalCameras ? "Ổn định" : "Có vấn đề",
      icon: <SettingsInputAntennaIcon />,
      gradient: onlineCameras === totalCameras
        ? `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#059669"]} 0%, ${LIB_IUH_LEGACY_COLORS["#047857"]} 100%)`
        : `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#DC2626"]} 0%, ${LIB_IUH_LEGACY_COLORS["#B91C1C"]} 100%)`,
      delta: "Auto refresh 30s",
      deltaColor: onlineCameras === totalCameras ? "success" : "error",
    },
    {
      label: "Cập nhật gần nhất",
      value: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
      icon: <RefreshIcon />,
      gradient: `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_COLORS.primaryDark} 100%)`,
      delta: "Tự động làm mới",
      deltaColor: "default" as const,
    },
  ];

  return (
    <LibIuhStack spacing={3} >


      <LibIuhSectionLayout
        navigation={<LibIuhTabNavigation tabs={tabs} />}
        title="Real-time: Camera & Hiện diện"
        subtitle="Trạng thái camera, độc giả đang có mặt - Tự động cập nhật mỗi 30 giây"
        icon={<CameraIcon />}
        actions={
          <LibIuhButton size="small" startIcon={<RefreshIcon />} onClick={fetchData} disabled={loading}>
            {loading ? <LibIuhCircularProgress size={20} /> : "Làm mới ngay"}
          </LibIuhButton>
        }
        kpiCards={<LibIuhKpiGrid cards={kpiCards} />}
      >
        {loading && (
          <LibIuhChip variant="outlined" label="Đang tải dữ liệu..." icon={<LibIuhCircularProgress size={16} />} color="info" />
        )}

        {error && (
          <LibIuhAlert
            severity="error"
            action={
              <LibIuhButton color="inherit" size="small" startIcon={<RefreshIcon />} onClick={fetchData}>
                Thử lại
              </LibIuhButton>
            }
          >
            {error}
          </LibIuhAlert>
        )}

        <LibIuhBox sx={boxLayoutSx}>
          <LibIuhBox>
            <LibIuhTypography variant="h6" sx={typographyH6FontWeightMbSx}>
              Trạng thái Camera ({onlineCameras}/{totalCameras} online)
            </LibIuhTypography>
            {cameraStatuses.length === 0 ? (
              <LibIuhAlert severity="info">Không có camera nào được cấu hình</LibIuhAlert>
            ) : (
              <LibIuhBox sx={boxLayoutSx2}>
                {cameraStatuses.map((cam, idx) => {
                  const isOnline = cam.connected && cam.running;
                  const hasError = cam.last_error && !isOnline;
                  return (
                    <LibIuhBox
                      key={cam.camera_id}
                      sx={{
                        borderRadius: 1,
                        overflow: "hidden",
                        border: `2px solid ${isOnline ? "success.main" : "error.main"}`,
                        transition: "transform 0.2s, box-shadow 0.2s",
                        "&:hover": { transform: "translateY(-2px)", boxShadow: 4 },
                      }}
                    >
                      <LibIuhBox sx={{ p: 2, bgcolor: isOnline ? "success.50" : "error.50" }}>
                        <LibIuhStack direction="row" spacing={1.5} sx={stackAlignItemsMbSx}>
                          <LibIuhBox
                            sx={{
                              width: 40,
                              height: 40,
                              borderRadius: "50%",
                              background: isOnline ? "success.main" : "error.main",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                            }}
                          >
                            <CameraIcon sx={cameraIconFontSizeColorSx} />
                          </LibIuhBox>
                          <LibIuhBox sx={boxFlexSx}>
                            <LibIuhBoldText variant="subtitle2">
                              {cam.camera_id === "entry_gate" ? "Cổng vào" : cam.camera_id === "exit_gate" ? "Cổng ra" : "Kiosk"}
                            </LibIuhBoldText>
                            <LibIuhCenteredStack direction="row" spacing={0.5}>
                              {isOnline ? (
                                <CheckCircleIcon sx={checkCircleIconFontSizeColorSx} />
                              ) : (
                                <ErrorOutlineIcon sx={errorOutlineIconFontSizeColorSx} />
                              )}
                              <LibIuhSemiboldText variant="caption" color={isOnline ? "success.main" : "error.main"}>
                                {isOnline ? "Online" : "Offline"}
                              </LibIuhSemiboldText>
                            </LibIuhCenteredStack>
                          </LibIuhBox>
                        </LibIuhStack>

                        <LibIuhStack spacing={1}>
                          <LibIuhJustifiedStack direction="row">
                            <LibIuhTypography variant="caption" color="text.secondary">Khung hình xử lý</LibIuhTypography>
                            <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightFontFamilySx}>
                              {cam.frames_processed.toLocaleString("vi-VN")}
                            </LibIuhTypography>
                          </LibIuhJustifiedStack>
                          {cam.last_frame_time ? (
                            <LibIuhJustifiedStack direction="row">
                              <LibIuhTypography variant="caption" color="text.secondary">Khung cuối</LibIuhTypography>
                              <LibIuhMonospaceText variant="caption">
                                {new Date(cam.last_frame_time).toLocaleTimeString("vi-VN")}
                              </LibIuhMonospaceText>
                            </LibIuhJustifiedStack>
                          ) : null}
                          {cam.retry_count > 0 ? (
                            <LibIuhJustifiedStack direction="row">
                              <LibIuhTypography variant="caption" color="text.secondary">Số lần retry</LibIuhTypography>
                              <LibIuhChip size="small" label={cam.retry_count} color="warning" sx={chipHeightFontSizeSx} />
                            </LibIuhJustifiedStack>
                          ) : null}
                          {cam.last_error && !isOnline ? (
                            <LibIuhTypography variant="caption" color="error.main" sx={typographyCaptionMtLineHeightSx}>
                              {cam.last_error}
                            </LibIuhTypography>
                          ) : null}
                        </LibIuhStack>
                      </LibIuhBox>
                    </LibIuhBox>
                  );
                })}
              </LibIuhBox>
            )}
          </LibIuhBox>

          <LibIuhBox>
            <LibIuhTypography variant="h6" sx={typographyH6FontWeightMbSx}>
              Độc giả đang có mặt ({activePatrons.length})
            </LibIuhTypography>
            {activePatrons.length === 0 ? (
              <LibIuhAlert severity="info">Không có độc giả nào trong thư viện</LibIuhAlert>
            ) : (
              <LibIuhStack spacing={1} sx={stackMaxHeightOverflowYSx}>
                {activePatrons.slice(0, 30).map((p, idx) => (
                  <LibIuhBox
                    key={p.id}
                    sx={boxBorderRadiusBorderSx}
                  >
                    <LibIuhSpacedStack direction="row" spacing={1.5}>
                      <LibIuhStack direction="row" spacing={1.25} sx={stackAlignItemsMinWidthSx}>
                        <LibIuhBox
                          sx={{
                            width: 36,
                            height: 36,
                            borderRadius: "50%",
                            background: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#059669"]} 0%, ${LIB_IUH_LEGACY_COLORS["#047857"]} 100%)`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "white",
                            fontWeight: 900,
                            fontSize: 14,
                            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                          }}
                        >
                          {p.full_name?.charAt(0) || "?"}
                        </LibIuhBox>
                        <LibIuhBox>
                          <LibIuhTypography variant="body2" sx={typographyBody2FontWeightFontSizeSx} noWrap>
                            {p.full_name || "Không rõ tên"}
                          </LibIuhTypography>
                          <LibIuhMonospaceText variant="caption" color="text.secondary">
                            {p.student_code || "---"}
                          </LibIuhMonospaceText>
                        </LibIuhBox>
                      </LibIuhStack>
                      <LibIuhBox sx={boxTextAlignMinWidthSx}>
                        <LibIuhMonospaceText variant="caption">
                          {new Date(p.entered_at).toLocaleTimeString("vi-VN")}
                        </LibIuhMonospaceText>
                        <LibIuhStack direction="row" spacing={0.5} sx={stackAlignItemsJustifyContentSx}>
                          <LibIuhMonospaceText variant="caption" color="text.secondary">
                            {p.camera_id === "entry_gate" ? "Cổng vào" : p.camera_id === "exit_gate" ? "Cổng ra" : "Kiosk"}
                          </LibIuhMonospaceText>
                        </LibIuhStack>
                      </LibIuhBox>
                    </LibIuhSpacedStack>
                  </LibIuhBox>
                ))}
              </LibIuhStack>
            )}
          </LibIuhBox>
        </LibIuhBox>
      </LibIuhSectionLayout>
    </LibIuhStack>
  );
}