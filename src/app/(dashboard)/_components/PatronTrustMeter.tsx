"use client";

import React from "react";
import type { PatronTrustAssessment } from "@/interface/Iborrow";
import {
  LibIuhBox,
  LibIuhChip,
  LibIuhPaper,
  LibIuhStack,
  LibIuhTypography,
} from "@/shared/primitives";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import GppBadOutlinedIcon from "@mui/icons-material/GppBadOutlined";

interface PatronTrustMeterProps {
  assessment: PatronTrustAssessment | null | undefined;
  compact?: boolean;
}

export default function PatronTrustMeter({ assessment, compact = false }: PatronTrustMeterProps) {
  if (!assessment) return null;

  const score = Math.max(0, Math.min(100, assessment.trust_score));
  const level = assessment.trust_level;

  const colorToken =
    level === "good" ? "success" : level === "warning" ? "warning" : "error";

  const barColor =
    level === "good" ? "#16A34A" : level === "warning" ? "#D97706" : "#DC2626";

  const IconComp =
    level === "good"
      ? ShieldOutlinedIcon
      : level === "warning"
        ? WarningAmberOutlinedIcon
        : GppBadOutlinedIcon;

  const goodThreshold = assessment.good_threshold || 70;
  const warningThreshold = assessment.warning_threshold || 40;

  return (
    <LibIuhPaper
      variant="outlined"
      sx={{
        p: compact ? 1.5 : 2,
        borderRadius: 2,
        borderColor: `${colorToken}.main`,
        bgcolor: "background.paper",
      }}
    >
      <LibIuhStack spacing={compact ? 1 : 1.5}>
        <LibIuhStack direction="row" spacing={1} useFlexGap sx={{ alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
          <LibIuhStack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <IconComp color={colorToken} fontSize="small" />
            <LibIuhTypography variant={compact ? "body2" : "subtitle2"} sx={{ fontWeight: 700 }}>
              Điểm Uy Tín Mượn Trả: {score}/100
            </LibIuhTypography>
          </LibIuhStack>
          <LibIuhChip
            size="small"
            color={colorToken}
            label={assessment.trust_label}
            sx={{ fontWeight: 700 }}
          />
        </LibIuhStack>

        {/* Thanh đo 3 vùng màu: Đỏ (0..warning) | Vàng (warning..good) | Xanh (good..100) */}
        <LibIuhBox sx={{ position: "relative", pt: 0.5, pb: 0.5 }}>
          <LibIuhBox
            sx={{
              height: 10,
              width: "100%",
              borderRadius: 5,
              overflow: "hidden",
              display: "flex",
              bgcolor: "action.hover",
              border: 1,
              borderColor: "divider",
            }}
          >
            <LibIuhBox sx={{ width: `${warningThreshold}%`, bgcolor: "rgba(220, 38, 38, 0.22)" }} />
            <LibIuhBox sx={{ width: `${Math.max(0, goodThreshold - warningThreshold)}%`, bgcolor: "rgba(217, 119, 6, 0.22)" }} />
            <LibIuhBox sx={{ width: `${Math.max(0, 100 - goodThreshold)}%`, bgcolor: "rgba(22, 163, 74, 0.22)" }} />
          </LibIuhBox>
          {/* Thanh tiến độ thực tế */}
          <LibIuhBox
            sx={{
              position: "absolute",
              top: 4,
              left: 0,
              height: 10,
              width: `${score}%`,
              borderRadius: 5,
              bgcolor: barColor,
              transition: "width 0.35s ease",
            }}
          />
          {/* Kim chỉ vị trí điểm */}
          <LibIuhBox
            sx={{
              position: "absolute",
              top: 1,
              left: `calc(${score}% - 6px)`,
              width: 14,
              height: 14,
              borderRadius: "50%",
              bgcolor: "#fff",
              border: `3px solid ${barColor}`,
              boxShadow: 1,
              transition: "left 0.35s ease",
            }}
          />
        </LibIuhBox>

        <LibIuhStack direction="row" sx={{ justifyContent: "space-between", color: "text.secondary" }}>
          <LibIuhTypography variant="caption">
            0 (Cảnh báo)
          </LibIuhTypography>
          <LibIuhTypography variant="caption">
            {warningThreshold}
          </LibIuhTypography>
          <LibIuhTypography variant="caption">
            {goodThreshold}
          </LibIuhTypography>
          <LibIuhTypography variant="caption">
            100 (Tốt)
          </LibIuhTypography>
        </LibIuhStack>

        <LibIuhStack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
          <LibIuhChip
            size="small"
            variant="outlined"
            label={`Hạn mức: ${assessment.recommended_max_books}/${assessment.configured_max_books} cuốn`}
          />
          <LibIuhChip
            size="small"
            variant="outlined"
            label={`Nhắc hạn trước: ${assessment.reminder_days_before} ngày`}
          />
          {assessment.stats.total_returned > 0 && (
            <LibIuhChip
              size="small"
              variant="outlined"
              label={`Trả trễ: ${assessment.stats.late_returned}/${assessment.stats.total_returned} (${assessment.stats.late_rate_pct}%)`}
            />
          )}
        </LibIuhStack>

        {!compact && assessment.factors.length > 0 && (
          <LibIuhStack spacing={0.5} sx={{ pt: 0.5 }}>
            {assessment.factors.map((f) => (
              <LibIuhTypography key={f.code} variant="caption" color="text.secondary">
                • <strong>{f.label}</strong> ({f.delta === 0 ? 'Lưu ý' : `${f.delta > 0 ? `+${f.delta}` : f.delta}đ`}): {f.detail}
              </LibIuhTypography>
            ))}
          </LibIuhStack>
        )}
      </LibIuhStack>
    </LibIuhPaper>
  );
}
