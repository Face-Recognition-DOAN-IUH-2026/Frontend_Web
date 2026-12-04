"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import {
  LibIuhBox,
  LibIuhCheckbox,
  LibIuhCircularProgress,
  LibIuhDivider,
  LibIuhFormControlLabel,
  LibIuhIconButton,
  LibIuhList,
  LibIuhStack,
  LibIuhTooltip,
  LibIuhTypography,
} from "@/shared/primitives";
import { LibIuhScheduleDialog as ScheduleDialog } from "@/shared/LibIuhScheduleDialog";
import CloseIcon from "@mui/icons-material/Close";
import EventRepeatRoundedIcon from "@mui/icons-material/EventRepeatRounded";
import api, { getErrorMessage } from "@/lib/api-client";
import { useToast } from "@/lib/toast-context";
import type { StaffScheduleAssignment } from "@/lib/types";

interface CopyWeekDialogProps {
  open: boolean;
  onClose: () => void;
  currentWeekFrom: string; // YYYY-MM-DD (target week start - Monday)
  currentWeekTo: string;   // YYYY-MM-DD (target week end - Sunday)
  onCopied: () => void;
}

const DAY_NAMES = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];

function shiftDateByDays(dateStr: string, days: number): string {
  const d = new Date(`${dateStr}T00:00:00`);
  d.setDate(d.getDate() + days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatDateViet(dateStr: string): string {
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export default function CopyWeekDialog({
  open,
  onClose,
  currentWeekFrom,
  currentWeekTo,
  onCopied,
}: CopyWeekDialogProps) {
  const { toast } = useToast();

  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Source week is default previous week (7 days prior)
  const sourceFrom = useMemo(() => shiftDateByDays(currentWeekFrom, -7), [currentWeekFrom]);
  const sourceTo = useMemo(() => shiftDateByDays(currentWeekTo, -7), [currentWeekTo]);

  const [sourceAssignments, setSourceAssignments] = useState<StaffScheduleAssignment[]>([]);
  const [targetExisting, setTargetExisting] = useState<StaffScheduleAssignment[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [skipDuplicates, setSkipDuplicates] = useState(true);

  const loadSourceData = useCallback(async () => {
    if (!open) return;
    setLoading(true);
    setError(null);
    try {
      const [sourceRes, targetRes] = await Promise.all([
        api.getScheduleAssignments({ from: sourceFrom, to: sourceTo }),
        api.getScheduleAssignments({ from: currentWeekFrom, to: currentWeekTo }),
      ]);

      const validSource = (sourceRes.items || []).filter(
        (a) => a.status !== "cancelled"
      );
      setSourceAssignments(validSource);
      setTargetExisting(targetRes.items || []);
      // Default: select all non-cancelled source assignments
      setSelectedIds(new Set(validSource.map((a) => a.id)));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [open, sourceFrom, sourceTo, currentWeekFrom, currentWeekTo]);

  useEffect(() => {
    if (open) {
      loadSourceData();
    }
  }, [open, loadSourceData]);

  // Map source date to target date by adding 7 days
  const mappedItems = useMemo(() => {
    return sourceAssignments.map((item) => {
      const targetWorkDate = shiftDateByDays(item.workDate, 7);
      const isAlreadyAssigned = targetExisting.some(
        (t) =>
          t.status !== "cancelled" &&
          t.staffId === item.staffId &&
          t.shiftId === item.shiftId &&
          t.workDate === targetWorkDate
      );
      const dayOfWeekIndex = new Date(`${item.workDate}T00:00:00`).getDay();
      const dayName = DAY_NAMES[dayOfWeekIndex];

      return {
        item,
        targetWorkDate,
        isAlreadyAssigned,
        dayName,
      };
    });
  }, [sourceAssignments, targetExisting]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === sourceAssignments.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(sourceAssignments.map((a) => a.id)));
    }
  };

  const handleConfirmCopy = async () => {
    const candidates = mappedItems.filter((m) => {
      if (!selectedIds.has(m.item.id)) return false;
      if (skipDuplicates && m.isAlreadyAssigned) return false;
      return true;
    });

    if (candidates.length === 0) {
      toast.warning("Không có ca trực nào được chọn để sao chép.");
      return;
    }

    setSubmitting(true);
    setError(null);
    let successCount = 0;
    let failCount = 0;

    const bulkPayload = candidates.map((c) => ({
      staffId: c.item.staffId,
      shiftId: c.item.shiftId,
      zoneId: c.item.zoneId,
      workDate: c.targetWorkDate,
      note: `Sao chép từ tuần trước (${formatDateViet(c.item.workDate)})`,
    }));

    try {
      // Try bulk creation first
      await api.createScheduleAssignmentsBulk(bulkPayload);
      successCount = candidates.length;
    } catch {
      // Fallback: create individually if bulk has partial conflicts
      for (const payload of bulkPayload) {
        try {
          await api.createScheduleAssignment(payload);
          successCount++;
        } catch {
          failCount++;
        }
      }
    } finally {
      setSubmitting(false);
    }

    if (successCount> 0) {
      toast.success(
        `Đã sao chép thành công ${successCount} ca trực sang tuần ${formatDateViet(currentWeekFrom)} - ${formatDateViet(currentWeekTo)}${failCount> 0 ? ` (${failCount} ca bỏ qua do xung đột)` : ""}`
      );
      onCopied();
      onClose();
    } else {
      setError("Không thể sao chép các ca trực do trùng lịch hoặc xung đột khu vực.");
    }
  };

  return (
    <ScheduleDialog.Root
      open={open}
      onClose={submitting ? undefined : onClose}
      maxWidth="md"
      fullWidth
    >
      <ScheduleDialog.Header>
        <ScheduleDialog.HeaderGroup direction="row" spacing={1.5}>
          <ScheduleDialog.HeaderIcon>
            <EventRepeatRoundedIcon />
          </ScheduleDialog.HeaderIcon>
          <LibIuhBox>
            <ScheduleDialog.Heading variant="h6">
              Sao chép lịch trực tuần trước
            </ScheduleDialog.Heading>
            <LibIuhTypography variant="caption" color="text.secondary">
              Tái sử dụng phân công lịch tuần trước sang tuần hiện tại nhanh chóng
            </LibIuhTypography>
          </LibIuhBox>
        </ScheduleDialog.HeaderGroup>
        <LibIuhIconButton size="small" onClick={onClose} disabled={submitting}>
          <CloseIcon fontSize="small" />
        </LibIuhIconButton>
      </ScheduleDialog.Header>

      <LibIuhDivider />

      <ScheduleDialog.Content>
        <LibIuhStack spacing={2.5}>
          {/* Week Comparison Header */}
          <ScheduleDialog.SummaryPanel
            variant="outlined"
          >
            <ScheduleDialog.Comparison
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
            >
              {/* Source Week */}
              <ScheduleDialog.Summary>
                <ScheduleDialog.SummaryCaption variant="caption">
                  Tuần nguồn (Tuần trước)
                </ScheduleDialog.SummaryCaption>
                <ScheduleDialog.SourceDate variant="subtitle1">
                  {formatDateViet(sourceFrom)} — {formatDateViet(sourceTo)}
                </ScheduleDialog.SourceDate>
                <LibIuhTypography variant="caption" color="text.secondary">
                  {loading ? "Đang tải..." : `${sourceAssignments.length} ca trực được tìm thấy`}
                </LibIuhTypography>
              </ScheduleDialog.Summary>

              <ScheduleDialog.ComparisonArrow />

              {/* Target Week */}
              <ScheduleDialog.Summary>
                <ScheduleDialog.SummaryCaption variant="caption">
                  Tuần đích (Tuần đang xem)
                </ScheduleDialog.SummaryCaption>
                <ScheduleDialog.TargetDate variant="subtitle1">
                  {formatDateViet(currentWeekFrom)} — {formatDateViet(currentWeekTo)}
                </ScheduleDialog.TargetDate>
                <LibIuhTypography variant="caption" color="text.secondary">
                  {targetExisting.length} ca hiện có trong tuần đích
                </LibIuhTypography>
              </ScheduleDialog.Summary>
            </ScheduleDialog.Comparison>
          </ScheduleDialog.SummaryPanel>

          {error && (
            <ScheduleDialog.Feedback severity="error" onClose={() => setError(null)}>
              {error}
            </ScheduleDialog.Feedback>
          )}

          {/* Settings Options */}
          <ScheduleDialog.SelectionBar direction={{ xs: "column", sm: "row" }} spacing={2}>
            <LibIuhFormControlLabel
              control={
                <LibIuhCheckbox
                  size="small"
                  checked={skipDuplicates}
                  onChange={(e) => setSkipDuplicates(e.target.checked)}
                  color="primary"
 />
              }
              label={
                <ScheduleDialog.OptionLabel variant="body2">
                  Tự động bỏ qua các ca đã có sẵn ở tuần đích
                </ScheduleDialog.OptionLabel>
              }
 />

            {!loading && sourceAssignments.length> 0 && (
              <ScheduleDialog.SelectionButton size="small" onClick={toggleSelectAll}>
                {selectedIds.size === sourceAssignments.length ? "Bỏ chọn tất cả" : "Chọn tất cả"}
              </ScheduleDialog.SelectionButton>
            )}
          </ScheduleDialog.SelectionBar>

          {/* Assignments Preview List */}
          {loading ? (
            <ScheduleDialog.Loading>
              <LibIuhCircularProgress size={32} />
              <LibIuhTypography variant="body2" color="text.secondary">
                Đang nạp phân công ca trực từ tuần trước...
              </LibIuhTypography>
            </ScheduleDialog.Loading>
          ) : sourceAssignments.length === 0 ? (
            <ScheduleDialog.EmptyPanel variant="outlined">
              <ScheduleDialog.EmptyHeading variant="subtitle2">
                Tuần trước không có ca trực nào được phân công.
              </ScheduleDialog.EmptyHeading>
              <LibIuhTypography variant="caption" color="text.disabled">
                Hãy chọn tuần nguồn khác hoặc sử dụng tính năng "Gợi ý lịch tự động" trên thanh công cụ.
              </LibIuhTypography>
            </ScheduleDialog.EmptyPanel>
          ) : (
            <ScheduleDialog.ScrollPanel
              variant="outlined"
            >
              <LibIuhList disablePadding>
                {mappedItems.map(({ item, targetWorkDate, isAlreadyAssigned, dayName }, idx) => {
                  const isChecked = selectedIds.has(item.id);
                  const isSkippedDueToDuplicate = skipDuplicates && isAlreadyAssigned;

                  return (
                    <ScheduleDialog.SelectionRow
                      key={item.id}
                      divider={idx < mappedItems.length - 1}
                      data-state={isSkippedDueToDuplicate ? "skipped" : isChecked ? "selected" : undefined}
                    >
                      <ScheduleDialog.SelectionIcon>
                        <LibIuhCheckbox
                          size="small"
                          checked={isChecked}
                          disabled={isSkippedDueToDuplicate}
                          onChange={() => toggleSelect(item.id)}
 />
                      </ScheduleDialog.SelectionIcon>
                      <ScheduleDialog.RowContent>
                        <ScheduleDialog.RowHeading direction="row" spacing={1}>
                          <ScheduleDialog.RowTitle variant="body2">
                            {item.staff?.fullName || item.staff?.email || "Nhân viên"}
                          </ScheduleDialog.RowTitle>
                          <ScheduleDialog.Tag variant="caption">
                            {item.shift?.name || "Ca trực"} ({item.shift?.startTime?.slice(0, 5)} - {item.shift?.endTime?.slice(0, 5)})
                          </ScheduleDialog.Tag>
                          <LibIuhTypography variant="caption" color="text.secondary">
                            {item.zone?.zoneName || "Khu vực"}
                          </LibIuhTypography>
                        </ScheduleDialog.RowHeading>
                        <ScheduleDialog.RowDetails direction="row" spacing={1}>
                          <LibIuhTypography variant="caption" color="text.secondary">
                            {dayName}: {formatDateViet(item.workDate)} $\rightarrow$ <strong>{formatDateViet(targetWorkDate)}</strong>
                          </LibIuhTypography>
                          {isAlreadyAssigned && (
                            <LibIuhTooltip title="Ca trực này đã tồn tại ở tuần đích">
                              <ScheduleDialog.Warning>
                                <ScheduleDialog.WarningIcon />
                                <ScheduleDialog.WarningLabel variant="caption">
                                  Đã có ca trùng
                                </ScheduleDialog.WarningLabel>
                              </ScheduleDialog.Warning>
                            </LibIuhTooltip>
                          )}
                        </ScheduleDialog.RowDetails>
                      </ScheduleDialog.RowContent>
                    </ScheduleDialog.SelectionRow>
                  );
                })}
              </LibIuhList>
            </ScheduleDialog.ScrollPanel>
          )}
        </LibIuhStack>
      </ScheduleDialog.Content>

      <LibIuhDivider />

      <ScheduleDialog.Footer>
        <LibIuhTypography variant="caption" color="text.secondary">
          {!loading && sourceAssignments.length> 0 && (
            <>
              Sẽ sao chép: <strong>{mappedItems.filter(m => selectedIds.has(m.item.id) && (!skipDuplicates || !m.isAlreadyAssigned)).length}</strong> ca trực
            </>
          )}
        </LibIuhTypography>

        <LibIuhStack direction="row" spacing={1.5}>
          <ScheduleDialog.CancelButton variant="outlined" onClick={onClose} disabled={submitting}>
            Hủy
          </ScheduleDialog.CancelButton>
          <ScheduleDialog.ConfirmButton
            variant="contained"
            onClick={handleConfirmCopy}
            disabled={submitting || loading || sourceAssignments.length === 0}
            startIcon={submitting ? <LibIuhCircularProgress size={16} color="inherit" /> : <ScheduleDialog.ConfirmIcon />}
          >
            {submitting ? "Đang sao chép..." : "Xác nhận sao chép"}
          </ScheduleDialog.ConfirmButton>
        </LibIuhStack>
      </ScheduleDialog.Footer>
    </ScheduleDialog.Root>
  );
}
