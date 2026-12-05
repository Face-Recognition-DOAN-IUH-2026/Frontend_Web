"use client";



import type { LibraryScheduleItem, LibraryScheduleData, LibraryHoursCardProps } from "@/interface/Ischedule";
export type { LibraryScheduleItem } from "@/interface/Ischedule";
export type { LibraryScheduleData } from "@/interface/Ischedule";
import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhBox, LibIuhCard, LibIuhCardContent, LibIuhChip, LibIuhDivider, LibIuhStack, LibIuhTypography, LibIuhSemiboldText, LibIuhInlineRow } from "@/shared/primitives";
import React from "react";
import { useTheme, alpha } from "@mui/material";
import AccessTimeFilledIcon from "@mui/icons-material/AccessTimeFilled";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

const typographySubtitle2FontWeightLetterSpacingSx = { fontWeight: 700, letterSpacing: 0.2 } as const;
const cardContentPSx = { p: 2, "&:last-child": { pb: 2 } } as const;
const dividerMySx = { my: 1.5 } as const;

function normalizeDays(days: string): string {
  return days
    .replace(/Monday\s*-\s*Friday/i, "Thứ Hai - Thứ Sáu")
    .replace(/Saturday\s*-\s*Sunday/i, "Thứ Bảy - Chủ Nhật")
    .replace(/Monday/i, "Thứ Hai")
    .replace(/Tuesday/i, "Thứ Ba")
    .replace(/Wednesday/i, "Thứ Tư")
    .replace(/Thursday/i, "Thứ Năm")
    .replace(/Friday/i, "Thứ Sáu")
    .replace(/Saturday/i, "Thứ Bảy")
    .replace(/Sunday/i, "Chủ Nhật");
}

export default function LibraryHoursCard({ data }: LibraryHoursCardProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const scheduleList = Array.isArray(data?.schedule) ? data.schedule : [];
  const note = data?.note;

  return (
    <LibIuhCard
      elevation={0}
      sx={{
        maxWidth: 380,
        width: "100%",
        my: 1,
        borderRadius: 1,
        border: "1px solid",
        borderColor: isDark ? alpha(LIB_IUH_COLORS.text, 0.4) : alpha(LIB_IUH_COLORS.text, 0.15),
        background: isDark
          ? "linear-gradient(145deg, rgba(10, 37, 64, 0.4) 0%, rgba(15, 23, 42, 0.95) 100%)"
          : "linear-gradient(145deg, rgba(248, 250, 252, 0.95) 0%, rgba(255, 255, 255, 0.98) 100%)",
        boxShadow: isDark
          ? "0 4px 20px rgba(0, 0, 0, 0.4)"
          : "0 4px 16px rgba(10, 37, 64, 0.06)",
        overflow: "hidden",
      }}
    >
      {/* Header bar */}
      <LibIuhBox
        sx={{
          px: 2,
          py: 1.25,
          background: isDark
            ? "linear-gradient(90deg, rgba(10, 37, 64, 0.5) 0%, rgba(15, 60, 92, 0.3) 100%)"
            : "linear-gradient(90deg, rgba(10, 37, 64, 0.06) 0%, rgba(48, 79, 254, 0.03) 100%)",
          borderBottom: "1px solid",
          borderColor: "divider",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <LibIuhInlineRow>
          <AccessTimeFilledIcon
            sx={{
              color: isDark ? LIB_IUH_COLORS.warning : "primary.main",
              fontSize: 20,
            }}
          />
          <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightLetterSpacingSx}>
            Lịch mở cửa thư viện IUH
          </LibIuhTypography>
        </LibIuhInlineRow>
        <LibIuhChip
          label="Chính thức"
          size="small"
          sx={{
            height: 20,
            fontSize: "0.7rem",
            fontWeight: 600,
            bgcolor: isDark ? alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.2) : alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.12),
            color: isDark ? LIB_IUH_LEGACY_COLORS["#34D399"] : LIB_IUH_LEGACY_COLORS["#059669"],
            border: "1px solid",
            borderColor: isDark ? alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.3) : alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.25),
          }}
        />
      </LibIuhBox>

      <LibIuhCardContent sx={cardContentPSx}>
        <LibIuhStack spacing={1.25}>
          {scheduleList.map((item, idx) => {
            const displayDays = normalizeDays(item.days);
            const isWeekend =
              displayDays.includes("Thứ Bảy") || displayDays.includes("Chủ Nhật");

            return (
              <LibIuhBox
                key={idx}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  p: 1.25,
                  borderRadius: 1.5,
                  bgcolor: isDark
                    ? alpha(LIB_IUH_COLORS.white, 0.04)
                    : alpha(LIB_IUH_LEGACY_COLORS["#F1F5F9"], 0.75),
                  border: "1px solid",
                  borderColor: isDark
                    ? alpha(LIB_IUH_COLORS.white, 0.06)
                    : alpha(LIB_IUH_LEGACY_COLORS["#E2E8F0"], 0.8),
                  transition: "all 0.2s ease",
                  "&:hover": {
                    bgcolor: isDark
                      ? alpha(LIB_IUH_COLORS.white, 0.07)
                      : alpha(LIB_IUH_LEGACY_COLORS["#E2E8F0"], 0.9),
                  },
                }}
              >
                <LibIuhInlineRow>
                  <CalendarTodayOutlinedIcon
                    sx={{
                      fontSize: 16,
                      color: isWeekend
                        ? isDark
                          ? LIB_IUH_LEGACY_COLORS["#F59E0B"]
                          : LIB_IUH_LEGACY_COLORS["#D97706"]
                        : isDark
                        ? LIB_IUH_LEGACY_COLORS["#94A3B8"]
                        : LIB_IUH_LEGACY_COLORS["#64748B"],
                    }}
                  />
                  <LibIuhSemiboldText variant="body2">
                    {displayDays}
                  </LibIuhSemiboldText>
                </LibIuhInlineRow>

                <LibIuhChip
                  label={item.hours}
                  size="small"
                  sx={{
                    fontWeight: 700,
                    fontFamily: "monospace",
                    fontSize: "0.8rem",
                    bgcolor: isWeekend
                      ? isDark
                        ? alpha(LIB_IUH_LEGACY_COLORS["#F59E0B"], 0.2)
                        : alpha(LIB_IUH_LEGACY_COLORS["#F59E0B"], 0.12)
                      : isDark
                      ? alpha(LIB_IUH_COLORS.text, 0.4)
                      : alpha(LIB_IUH_COLORS.text, 0.08),
                    color: isWeekend
                      ? isDark
                        ? LIB_IUH_LEGACY_COLORS["#FBBF24"]
                        : LIB_IUH_LEGACY_COLORS["#B45309"]
                      : isDark
                      ? LIB_IUH_LEGACY_COLORS["#93C5FD"]
                      : LIB_IUH_COLORS.text,
                    border: "1px solid",
                    borderColor: isWeekend
                      ? isDark
                        ? alpha(LIB_IUH_LEGACY_COLORS["#F59E0B"], 0.3)
                        : alpha(LIB_IUH_LEGACY_COLORS["#F59E0B"], 0.25)
                      : isDark
                      ? alpha(LIB_IUH_COLORS.text, 0.5)
                      : alpha(LIB_IUH_COLORS.text, 0.2),
                  }}
                />
              </LibIuhBox>
            );
          })}
        </LibIuhStack>

        {note && (
          <>
            <LibIuhDivider sx={dividerMySx} />
            <LibIuhBox
              sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: 1,
                p: 1,
                borderRadius: 1.5,
                bgcolor: isDark
                  ? alpha(LIB_IUH_LEGACY_COLORS["#D97706"], 0.1)
                  : alpha(LIB_IUH_LEGACY_COLORS["#FEF3C7"], 0.7),
                border: "1px solid",
                borderColor: isDark
                  ? alpha(LIB_IUH_LEGACY_COLORS["#D97706"], 0.2)
                  : alpha(LIB_IUH_LEGACY_COLORS["#FDE68A"], 0.8),
              }}
            >
              <InfoOutlinedIcon
                sx={{
                  fontSize: 16,
                  color: isDark ? LIB_IUH_LEGACY_COLORS["#FBBF24"] : LIB_IUH_LEGACY_COLORS["#B45309"],
                  mt: "2px",
                  flexShrink: 0,
                }}
              />
              <LibIuhTypography
                variant="caption"
                sx={{
                  color: isDark ? LIB_IUH_LEGACY_COLORS["#FDE68A"] : LIB_IUH_LEGACY_COLORS["#92400E"],
                  lineHeight: 1.4,
                  fontWeight: 500,
                }}
              >
                {note}
              </LibIuhTypography>
            </LibIuhBox>
          </>
        )}
      </LibIuhCardContent>
    </LibIuhCard>
  );
}
