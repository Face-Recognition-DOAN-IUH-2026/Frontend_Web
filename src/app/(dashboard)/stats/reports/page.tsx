"use client";

import React from "react";
import AssessmentIcon from "@mui/icons-material/AssessmentOutlined";
import { LIB_IUH_COLORS } from "@/constants/colors";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhPageBody from "@/shared/LibIuhPageBody";
import LibIuhTabNavigation from "@/shared/LibIuhTabNavigation";
import LibraryReportDashboard from "@/app/(dashboard)/_components/stats/LibraryReportDashboard";
import { LibIuhStack } from "@/shared/primitives";

export default function StatsReportsPage() {
  return (
    <LibIuhStack spacing={3}>
      <LibIuhPageHeader
        title="Báo cáo Nghiệp vụ Thư viện"
        subtitle="Tổng hợp 3 nhóm báo cáo: Vốn tài liệu & Kiểm kê, Bạn đọc & Lưu thông, Quản trị & Kiểm định"
        icon={AssessmentIcon}
        gradient={`linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_COLORS.primaryDark} 100%)`}
      />
      <LibIuhPageBody>
        <LibIuhTabNavigation
          tabs={[
            { label: "Tổng quan", href: "/stats" },
            { label: "Báo cáo nghiệp vụ", href: "/stats/reports" },
            { label: "Tài chính", href: "/stats/finance" },
            { label: "Kho sách", href: "/stats/inventory" },
            { label: "Nhận diện", href: "/stats/recognition" },
            { label: "Real-time", href: "/stats/realtime" },
          ]}
        />
        <LibraryReportDashboard />
      </LibIuhPageBody>
    </LibIuhStack>
  );
}
