"use client";
import type { RecognitionStatItem } from "@/interface/Iaccess";
import type { KpiCardProps } from "@/interface/Istatistics";
import { LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableHead, LibIuhTableRow } from "@/shared/primitives";
import { LibIuhChartLegendLabel } from "@/shared/LibIuhChart";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhBox, LibIuhButton, LibIuhChip, LibIuhCircularProgress, LibIuhStack, LibIuhTypography } from "@/shared/primitives";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { useTheme } from "@mui/material";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUserOutlined";
import GppGoodIcon from "@mui/icons-material/GppGoodOutlined";
import GppBadIcon from "@mui/icons-material/GppBadOutlined";
import PersonSearchIcon from "@mui/icons-material/PersonSearchOutlined";
import RefreshIcon from "@mui/icons-material/RefreshOutlined";
import api, { getErrorMessage } from "@/lib/api-client";
import LibIuhReportStatCard from "@/shared/LibIuhReportStatCard";
import LibIuhChartCard from "@/shared/LibIuhChartCard";
import LibIuhSectionLayout from "@/shared/LibIuhSectionLayout";
import LibIuhTabNavigation from "@/shared/LibIuhTabNavigation";
import LibIuhKpiGrid from "@/shared/LibIuhKpiGrid";

const boxMtSx = { mt: 3 } as const;
const typographyH6FontWeightMbSx = { fontWeight: 700, mb: 2 } as const;
const boxOverflowXSx = { overflowX: "auto" } as const;

const BarChart = dynamic(() => import("recharts").then((m) => m.BarChart), { ssr: false });
const Bar = dynamic(() => import("recharts").then((m) => m.Bar), { ssr: false });
const CartesianGrid = dynamic(() => import("recharts").then((m) => m.CartesianGrid), { ssr: false });
const Legend = dynamic(() => import("recharts").then((m) => m.Legend), { ssr: false });
const ResponsiveContainer = dynamic(() => import("recharts").then((m) => m.ResponsiveContainer), { ssr: false });
const Tooltip = dynamic(() => import("recharts").then((m) => m.Tooltip), { ssr: false });
const XAxis = dynamic(() => import("recharts").then((m) => m.XAxis), { ssr: false });
const YAxis = dynamic(() => import("recharts").then((m) => m.YAxis), { ssr: false });

const tabs = [
  { label: "Tổng quan", href: "/stats" },
              { label: "Báo cáo nghiệp vụ", href: "/stats/reports" },
  { label: "Tài chính", href: "/stats/finance" },
  { label: "Kho sách", href: "/stats/inventory" },
  { label: "Nhận diện", href: "/stats/recognition" },
  { label: "Real-time", href: "/stats/realtime" },
];

export default function RecognitionPage() {
  const theme = useTheme();
  const [data, setData] = useState<RecognitionStatItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.getRecognitionStats(30);
      setData(res || []);
    } catch (err: any) {
      setError(getErrorMessage(err) || "Lỗi tải thống kê nhận diện");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const isEmpty = !data || data.length === 0 || data.every((d) => d.granted === 0 && d.spoof === 0 && d.no_match === 0);

  const totalGranted = data.reduce((sum, d) => sum + (d.granted || 0), 0);
  const totalSpoof = data.reduce((sum, d) => sum + (d.spoof || 0), 0);
  const totalNoMatch = data.reduce((sum, d) => sum + (d.no_match || 0), 0);
  const totalEvaluated = totalGranted + totalSpoof + totalNoMatch;
  const overallAccuracy = totalEvaluated > 0 ? (totalGranted / totalEvaluated) * 100 : 0;

  const kpiCards: KpiCardProps[] = [
    {
      label: "Độ chính xác AI",
      value: `${overallAccuracy.toFixed(1)}%`,
      icon: <VerifiedUserIcon />,
      gradient: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#059669"]} 0%, ${LIB_IUH_LEGACY_COLORS["#047857"]} 100%)`,
      delta: `Trên ${totalEvaluated.toLocaleString()} lượt quét`,
      deltaColor: "success" as const,
    },
    {
      label: "Lượt hợp lệ",
      value: totalGranted.toLocaleString(),
      icon: <GppGoodIcon />,
      gradient: `linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_COLORS.textSecondary} 100%)`,
      delta: "Xác thực danh tính thành công",
      deltaColor: "default" as const,
    },
    {
      label: "Phát hiện giả mạo",
      value: totalSpoof.toLocaleString(),
      icon: <GppBadIcon />,
      gradient: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#DC2626"]} 0%, ${LIB_IUH_LEGACY_COLORS["#B91C1C"]} 100%)`,
      delta: "Anti-spoofing ngăn chặn",
      deltaColor: totalSpoof > 0 ? "error" : "success",
    },
    {
      label: "Không khớp khuôn mặt",
      value: totalNoMatch.toLocaleString(),
      icon: <PersonSearchIcon />,
      gradient: `linear-gradient(135deg, ${LIB_IUH_COLORS.warning} 0%, ${LIB_IUH_COLORS.warning} 100%)`,
      delta: "Chưa đăng ký khuôn mặt",
      deltaColor: "default" as const,
    },
  ];

  return (
    <LibIuhStack spacing={3} >


      <LibIuhSectionLayout
        navigation={<LibIuhTabNavigation tabs={tabs} />}
        title="Thống kê nhận diện khuôn mặt & Cổng"
        subtitle="Số liệu 30 ngày qua: tỷ lệ chấp thuận, phát hiện giả mạo qua liveness và độ chính xác"
        icon={<VerifiedUserIcon />}
        actions={
          <LibIuhButton size="small" startIcon={<RefreshIcon />} onClick={fetchData} disabled={loading}>
            {loading ? <LibIuhCircularProgress size={20} /> : "Làm mới"}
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

        {isEmpty && (
          <LibIuhAlert severity="info">
            Chưa có dữ liệu nhận diện. Hiện chưa có sự kiện nhận diện khuôn mặt nào được ghi nhận tại cổng hoặc kiosk.
          </LibIuhAlert>
        )}

        {data && data.length > 0 && (
          <LibIuhChartCard title="Xu hướng nhận diện khuôn mặt 30 ngày qua" subtitle="Hợp lệ, Không khớp, Giả mạo theo từng ngày" height={380}>
            <ResponsiveContainer width="100%" height={380}>
              <BarChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} vertical={false} />
                <XAxis dataKey="date" tick={{ fill: theme.palette.text.secondary, fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fill: theme.palette.text.secondary, fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: theme.palette.background.paper,
                    border: `1px solid ${theme.palette.divider}`,
                    borderRadius: 8,
                    color: theme.palette.text.primary,
                    boxShadow: theme.palette.mode === "dark" ? "0 4px 20px rgba(0,0,0,0.5)" : "0 4px 20px rgba(0,0,0,0.08)",
                  }}
                  itemStyle={{ color: theme.palette.text.primary, fontWeight: 600 }}
                  labelStyle={{ color: theme.palette.text.secondary, fontWeight: 700 }}
                />
                <Legend
                  wrapperStyle={{ color: theme.palette.text.secondary, fontSize: 12 }}
                  formatter={(value) => <LibIuhChartLegendLabel>{value}</LibIuhChartLegendLabel>}
                />
                <Bar dataKey="granted" name="Hợp lệ" fill={theme.palette.mode === "dark" ? LIB_IUH_LEGACY_COLORS["#34D399"] : LIB_IUH_LEGACY_COLORS["#059669"]} radius={[4, 4, 0, 0]} />
                <Bar dataKey="no_match" name="Không khớp" fill={theme.palette.mode === "dark" ? LIB_IUH_LEGACY_COLORS["#FBBF24"] : LIB_IUH_COLORS.warning} radius={[4, 4, 0, 0]} />
                <Bar dataKey="spoof" name="Giả mạo" fill={theme.palette.mode === "dark" ? LIB_IUH_LEGACY_COLORS["#F87171"] : LIB_IUH_COLORS.primary} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </LibIuhChartCard>
        )}

        {data && data.length > 0 && (
          <LibIuhBox sx={boxMtSx}>
            <LibIuhTypography variant="h6" sx={typographyH6FontWeightMbSx}>
              Chi tiết từng ngày
            </LibIuhTypography>
            <LibIuhBox sx={boxOverflowXSx}>
              <LibIuhTable>
                <LibIuhTableHead>
                  <LibIuhTableRow>
                    <LibIuhTableCell>Ngày</LibIuhTableCell>
                    <LibIuhTableCell align="right">Hợp lệ</LibIuhTableCell>
                    <LibIuhTableCell align="right">Không khớp</LibIuhTableCell>
                    <LibIuhTableCell align="right">Giả mạo</LibIuhTableCell>
                    <LibIuhTableCell align="right">Tổng</LibIuhTableCell>
                    <LibIuhTableCell align="right">Độ chính xác</LibIuhTableCell>
                  </LibIuhTableRow>
                </LibIuhTableHead>
                <LibIuhTableBody>
                  {data.map((d) => {
                    const total = (d.granted || 0) + (d.no_match || 0) + (d.spoof || 0);
                    const accuracy = total > 0 ? ((d.granted || 0) / total * 100).toFixed(1) : 0;
                    return (
                      <LibIuhTableRow key={d.date}>
                        <LibIuhTableCell>{d.date}</LibIuhTableCell>
                        <LibIuhTableCell align="right"><LibIuhTypography component="span" color="success.main">{d.granted || 0}</LibIuhTypography></LibIuhTableCell>
                        <LibIuhTableCell align="right"><LibIuhTypography component="span" color="warning.main">{d.no_match || 0}</LibIuhTypography></LibIuhTableCell>
                        <LibIuhTableCell align="right"><LibIuhTypography component="span" color="error.main">{d.spoof || 0}</LibIuhTypography></LibIuhTableCell>
                        <LibIuhTableCell align="right" className="font-bold">{total}</LibIuhTableCell>
                        <LibIuhTableCell align="right" className="font-bold">{accuracy}%</LibIuhTableCell>
                      </LibIuhTableRow>
                    );
                  })}
                </LibIuhTableBody>
              </LibIuhTable>
            </LibIuhBox>
          </LibIuhBox>
        )}
      </LibIuhSectionLayout>
    </LibIuhStack>
  );
}