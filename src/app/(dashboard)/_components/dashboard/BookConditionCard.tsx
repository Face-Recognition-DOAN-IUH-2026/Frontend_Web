"use client";



import type { ConditionDistribution } from "@/interface/Iborrow";
import { LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhBox, LibIuhStack, LibIuhTypography, LibIuhCenteredStack, LibIuhBoldText, LibIuhBoldChip } from "@/shared/primitives";
import { useEffect, useMemo, useState } from "react";

import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import LibraryIcon from "@mui/icons-material/MenuBookOutlined";
import api, { getErrorMessage } from "@/lib/api-client";
import { CONDITION_LABELS } from "@/lib/constants/copy";

const libraryIconFontSizeColorSx = { fontSize: 40, color: "text.disabled" } as const;
const boxHeightWidthSx = { height: 200, width: "100%", maxWidth: 240, minWidth: 0 } as const;
const stackFlexMinWidthSx = { flex: 1, minWidth: 0, width: "100%" } as const;
const typographyBody2FlexSx = { flex: 1 } as const;
const typographyCaptionMinWidthTextAlignSx = { minWidth: 40, textAlign: "right" } as const;

const CONDITION_COLORS: Record<string, string> = {
  new: LIB_IUH_LEGACY_COLORS["#10B981"],
  good: LIB_IUH_LEGACY_COLORS["#6366F1"],
  minor_damage: LIB_IUH_LEGACY_COLORS["#F59E0B"],
  major_damage: LIB_IUH_LEGACY_COLORS["#EF4444"],
  lost: LIB_IUH_LEGACY_COLORS["#8B5CF6"],
  unknown: LIB_IUH_LEGACY_COLORS["#94A3B8"],
};

const CONDITION_ORDER = ["new", "good", "minor_damage", "major_damage", "lost", "unknown"];

export default function BookConditionCard() {
  const [data, setData] = useState<ConditionDistribution | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .getConditionDistribution()
      .then(setData)
      .catch((err) => setError(getErrorMessage(err) || "Không tải được thống kê tình trạng sách"));
  }, []);

  const slices = useMemo(() => {
    if (!data) return [];
    return CONDITION_ORDER.filter((key) => (data.conditions[key] || 0) > 0).map((key) => ({
      key,
      label: (CONDITION_LABELS as Record<string, string>)[key] || (key === "unknown" ? "Không rõ" : key),
      value: data.conditions[key],
      color: CONDITION_COLORS[key] || LIB_IUH_LEGACY_COLORS["#94A3B8"],
    }));
  }, [data]);

  const total = data?.total_copies ?? 0;

  return (
    <LibIuhDashboardCard
      title="Tình trạng sách"
      subtitle={total > 0 ? `${total} bản sao` : undefined}
      actions={
        total > 0 ? (
          <LibIuhBoldChip size="small" label={`${total} bản sao`} />
        ) : undefined
      }
    >
      {error ? (
        <LibIuhTypography variant="body2" color="error.main">{error}</LibIuhTypography>
      ) : !data || total === 0 ? (
        <LibIuhEmptyState
          icon={<LibraryIcon sx={libraryIconFontSizeColorSx} />}
          title="Chưa có dữ liệu tình trạng sách"
        />
      ) : (
        <LibIuhCenteredStack direction={{ xs: "column", sm: "row" }} spacing={2}>
          <LibIuhBox sx={boxHeightWidthSx}>
            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={160}>
              <PieChart>
                <Tooltip formatter={(value: any) => [`${value} bản`, "Số lượng"]} />
                <Pie data={slices} dataKey="value" nameKey="label" innerRadius={55} outerRadius={85} paddingAngle={2}>
                  {slices.map((s) => (
                    <Cell key={s.key} fill={s.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </LibIuhBox>
          <LibIuhStack spacing={1} sx={stackFlexMinWidthSx}>
            {slices.map((s) => (
              <LibIuhCenteredStack key={s.key} direction="row" spacing={1}>
                <LibIuhBox sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: s.color, flexShrink: 0 }} />
                <LibIuhTypography variant="body2" sx={typographyBody2FlexSx} noWrap>
                  {s.label}
                </LibIuhTypography>
                <LibIuhBoldText variant="body2">
                  {s.value}
                </LibIuhBoldText>
                <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionMinWidthTextAlignSx}>
                  {Math.round((s.value / total) * 100)}%
                </LibIuhTypography>
              </LibIuhCenteredStack>
            ))}
          </LibIuhStack>
        </LibIuhCenteredStack>
      )}
    </LibIuhDashboardCard>
  );
}
