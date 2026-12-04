"use client";


import { LibIuhInputAdornment, LibIuhMenuItem, LibIuhToggleButton, LibIuhTooltip } from "@/shared/primitives";
import {
  LibIuhFilterBarSurface,
  LibIuhFilterBarLayout,
  LibIuhFilterBarStatusSection,
  LibIuhFilterBarHeading,
  LibIuhFilterBarHeadingIconBox,
  LibIuhFilterBarHeadingIcon,
  LibIuhFilterBarHeadingText,
  LibIuhFilterBarStatusGroup,
  LibIuhFilterBarDivider,
  LibIuhFilterBarFieldGroup,
  LibIuhFilterBarWideField,
  LibIuhFilterBarPlaceholder,
  LibIuhFilterBarValue,
  LibIuhFilterBarPlaceIcon,
  LibIuhFilterBarOptionLabel,
  LibIuhFilterBarCompactField,
  LibIuhFilterBarTimeIcon,
  LibIuhFilterBarResetButton,
  LibIuhFilterBarResetIcon,
} from "@/shared/LibIuhFilterBar";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import LibIuhSearchField from "@/shared/LibIuhSearchField";
import { styled } from "@mui/material/styles";
import type { LibraryZone, StaffShift } from "@/lib/types";

const LibIuhScheduleStaffSearch = styled(LibIuhSearchField)(({ theme }) => ({
  [theme.breakpoints.up("sm")]: { flex: "0 0 190px", width: 190 },
}));

export interface ScheduleFilterBarProps {
  filter: string;
  setFilter: (val: string) => void;
  zoneFilter: string;
  setZoneFilter: (val: string) => void;
  shiftFilter: string;
  setShiftFilter: (val: string) => void;
  staffSearch?: string;
  setStaffSearch?: (value: string) => void;
  myShiftsOnly?: boolean;
  setMyShiftsOnly?: (value: boolean) => void;
  zones: LibraryZone[];
  shiftList: StaffShift[];
}

const STATUS_FILTERS = [
  { value: "all", label: "Tất cả" },
  { value: "active", label: "Đang trực" },
  { value: "future", label: "Sắp tới" },
  { value: "past", label: "Đã qua" },
] as const;

export default function ScheduleFilterBar({
  filter,
  setFilter,
  zoneFilter,
  setZoneFilter,
  shiftFilter,
  setShiftFilter,
  staffSearch = "",
  setStaffSearch,
  myShiftsOnly = false,
  setMyShiftsOnly,
  zones,
  shiftList,
}: ScheduleFilterBarProps) {
  const hasActiveFilter = filter !== "all" || zoneFilter !== "" || shiftFilter !== "" || staffSearch.trim() !== "" || myShiftsOnly;

  const handleResetFilters = () => {
    setFilter("all");
    setZoneFilter("");
    setShiftFilter("");
    setStaffSearch?.("");
    setMyShiftsOnly?.(false);
  };

  return (
    <LibIuhFilterBarSurface
      variant="outlined"
    >
      <LibIuhFilterBarLayout
        direction={{ xs: "column", lg: "row" }}
        spacing={2}
      >
        {/* Left Side: Label & Status Toggle Pills */}
        <LibIuhFilterBarStatusSection
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
        >
          <LibIuhFilterBarHeading direction="row" spacing={1}>
            <LibIuhFilterBarHeadingIconBox>
              <LibIuhFilterBarHeadingIcon />
            </LibIuhFilterBarHeadingIconBox>
            <LibIuhFilterBarHeadingText
              variant="caption"
            >
              BỘ LỌC
            </LibIuhFilterBarHeadingText>
          </LibIuhFilterBarHeading>

          <LibIuhFilterBarStatusGroup
            value={filter}
            exclusive
            onChange={(_, val) => {
              if (val) setFilter(val);
            }}
            size="small"
          >
            {STATUS_FILTERS.map((f) => (
              <LibIuhToggleButton key={f.value} value={f.value}>
                {f.label}
              </LibIuhToggleButton>
            ))}
          </LibIuhFilterBarStatusGroup>
          {setMyShiftsOnly && (
            <LibIuhFilterBarResetButton
              aria-pressed={myShiftsOnly}
              variant={myShiftsOnly ? "contained" : "outlined"}
              color="secondary"
              size="small"
              startIcon={<PersonRoundedIcon />}
              onClick={() => setMyShiftsOnly(!myShiftsOnly)}
            >
              Ca c?a t?i
            </LibIuhFilterBarResetButton>
          )}
        </LibIuhFilterBarStatusSection>

        {/* Divider for desktop view */}
        <LibIuhFilterBarDivider
          orientation="vertical"
          flexItem
        />

        {/* Right Side: Select Dropdowns & Reset Button */}
        <LibIuhFilterBarFieldGroup
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
        >
          {setStaffSearch && (
            <LibIuhScheduleStaffSearch value={staffSearch} onChange={setStaffSearch} placeholder="T?m th? th?..." />
          )}
          {/* Zone Select */}
          <LibIuhFilterBarWideField
            select
            size="small"
            value={zoneFilter}
            onChange={(e) => setZoneFilter(e.target.value)}
            slotProps={{
              select: {
                displayEmpty: true,
                renderValue: (selected: any) => {
                  if (!selected) {
                    return (
                      <LibIuhFilterBarPlaceholder variant="body2">
                        Tất cả khu vực
                      </LibIuhFilterBarPlaceholder>
                    );
                  }
                  const found = zones.find((z) => z.id === selected);
                  return (
                    <LibIuhFilterBarValue variant="body2">
                      {found ? found.zoneName : selected}
                    </LibIuhFilterBarValue>
                  );
                },
              },
              input: {
                startAdornment: (
                  <LibIuhInputAdornment position="start">
                    <LibIuhFilterBarPlaceIcon />
                  </LibIuhInputAdornment>
                ),
              },
            }}
          >
            <LibIuhMenuItem value="">
              <LibIuhFilterBarOptionLabel variant="body2">
                Tất cả khu vực
              </LibIuhFilterBarOptionLabel>
            </LibIuhMenuItem>
            {zones.map((z) => (
              <LibIuhMenuItem key={z.id} value={z.id}>
                {z.zoneName}
              </LibIuhMenuItem>
            ))}
          </LibIuhFilterBarWideField>

          {/* Shift Select */}
          <LibIuhFilterBarCompactField
            select
            size="small"
            value={shiftFilter}
            onChange={(e) => setShiftFilter(e.target.value)}
            slotProps={{
              select: {
                displayEmpty: true,
                renderValue: (selected: any) => {
                  if (!selected) {
                    return (
                      <LibIuhFilterBarPlaceholder variant="body2">
                        Tất cả ca trực
                      </LibIuhFilterBarPlaceholder>
                    );
                  }
                  const found = shiftList.find((s) => s.id === selected);
                  return (
                    <LibIuhFilterBarValue variant="body2">
                      {found ? found.name : selected}
                    </LibIuhFilterBarValue>
                  );
                },
              },
              input: {
                startAdornment: (
                  <LibIuhInputAdornment position="start">
                    <LibIuhFilterBarTimeIcon />
                  </LibIuhInputAdornment>
                ),
              },
            }}
          >
            <LibIuhMenuItem value="">
              <LibIuhFilterBarOptionLabel variant="body2">
                Tất cả ca trực
              </LibIuhFilterBarOptionLabel>
            </LibIuhMenuItem>
            {shiftList.map((s) => (
              <LibIuhMenuItem key={s.id} value={s.id}>
                {s.name}
              </LibIuhMenuItem>
            ))}
          </LibIuhFilterBarCompactField>

          {/* Reset Filters Action */}
          {hasActiveFilter && (
            <LibIuhTooltip title="Đặt lại tất cả bộ lọc">
              <LibIuhFilterBarResetButton
                variant="outlined"
                size="small"
                onClick={handleResetFilters}
                startIcon={<LibIuhFilterBarResetIcon />}
              >
                Đặt lại
              </LibIuhFilterBarResetButton>
            </LibIuhTooltip>
          )}
        </LibIuhFilterBarFieldGroup>
      </LibIuhFilterBarLayout>
    </LibIuhFilterBarSurface>
  );
}
