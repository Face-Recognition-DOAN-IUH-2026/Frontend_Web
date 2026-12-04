"use client";


import { LibIuhBox, LibIuhButton, LibIuhCircularProgress, LibIuhDivider, LibIuhDrawer, LibIuhIconButton, LibIuhMenuItem, LibIuhStack, LibIuhTextField, LibIuhToggleButton, LibIuhToggleButtonGroup, LibIuhTypography, LibIuhBoldText, LibIuhBlockText } from "@/shared/primitives";
import { useEffect, useState } from "react";

import Alert from "antd/es/alert";
import Modal from "antd/es/modal";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import api from "@/lib/api-client";
import type { LibraryZone, StaffShift, ScheduleStaff } from "@/lib/types";

const drawerZIndexSx = { zIndex: 1300 } as const;
const boxWidthHeightSx = { width: { xs: "100%", sm: 420 }, height: "100%", display: "flex", flexDirection: "column" } as const;
const boxLayoutSx = { display: "flex", alignItems: "center", justifyContent: "space-between", px: 2, py: 1.5, borderBottom: 1, borderColor: "divider" } as const;
const boxFlexOverflowYSx = { flex: 1, overflowY: "auto", p: 2, display: "flex", flexDirection: "column", gap: 2 } as const;
const typographyCaptionDisplayMbSx = { display: "block", mb: 0.5 } as const;
const toggleButtonGroupFlexWrapGapSx = { flexWrap: "wrap", gap: 0.5, "& .MuiToggleButton-root": { px: 1, py: 0.25, fontSize: "0.7rem", textTransform: "none", borderRadius: 1 } } as const;
const stackMbSx = { mb: 1 } as const;
const buttonFontSizeTextTransformSx = { fontSize: "0.65rem", textTransform: "none" } as const;
const textFieldFlexSx = { flex: 1 } as const;
const typographyCaptionFontWeightTextTransformSx = { fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 } as const;
const typographyBody2FontStyleMtSx = { fontStyle: "italic", mt: 0.5 } as const;
const stackMtSx = { mt: 0.5 } as const;
const boxLayoutSx2 = { display: "flex", alignItems: "center", justifyContent: "space-between", px: 1.5, py: 1, borderRadius: 1, bgcolor: "background.paper", border: 1, borderColor: "divider" } as const;
const typographyBody2FontWeightSx = { fontWeight: 500 } as const;

interface Props {
  open: boolean;
  onClose: () => void;
  zones: LibraryZone[];
  shifts: StaffShift[];
  staff: ScheduleStaff[];
  onUpdated: () => void;
}

function getApiError(err: any): string {
  const data = err?.response?.data;
  return data?.error || data?.message || err?.message || "Có lỗi xảy ra";
}

const DAYS = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

export default function TemplateManagementPanel({ open, onClose, zones, shifts, staff, onUpdated }: Props) {
  const [templates, setTemplates] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [name, setName] = useState("");
  const [selectedDays, setSelectedDays] = useState<number[]>([1]);
  const [shiftId, setShiftId] = useState("");
  const [zoneId, setZoneId] = useState("");
  const [staffId, setStaffId] = useState("");
  const [validFrom, setValidFrom] = useState("");
  const [validTo, setValidTo] = useState("");

  const loadData = async () => {
    setLoading(true);
    try {
      const result = await api.getScheduleTemplates();
      setTemplates(result);
    } catch (err) {
      setError(getApiError(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) loadData();
  }, [open]);

  const handleCreate = async () => {
    if (!name.trim() || !shiftId || !zoneId || !staffId || selectedDays.length === 0) {
      setError("Vui lòng điền tên mẫu, chọn ca trực, khu vực, nhân viên và ít nhất 1 ngày trong tuần");
      return;
    }
    const duplicate = selectedDays.some((day) =>
      templates.some((t) => t.shiftId === shiftId && t.zoneId === zoneId && t.dayOfWeek === day && t.staffId === staffId)
    );
    if (duplicate) {
      setError("Nhân viên này đã có ca trực trong khung giờ/khu vực này vào ngày đã chọn");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      for (const day of selectedDays) {
        await api.createScheduleTemplate({
          name: name.trim(),
          dayOfWeek: day,
          shiftId,
          zoneId,
          staffId,
          validFrom: validFrom || undefined,
          validTo: validTo || undefined,
        });
      }
      setName(""); setShiftId(""); setZoneId(""); setStaffId(""); setValidFrom(""); setValidTo("");
      setSelectedDays([1]);
      await loadData();
      onUpdated();
    } catch (err) {
      setError(getApiError(err));
    } finally {
      setSaving(false);
    }
  };

  const openDeleteConfirm = (id: string) => {
    Modal.confirm({
      title: "Xác nhận xóa",
      content: "Xóa mẫu lịch này?",
      okText: "Xóa",
      cancelText: "Hủy",
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await api.deleteScheduleTemplate(id);
          await loadData();
          onUpdated();
        } catch (err) {
          setError(getApiError(err));
        }
      },
    });
  };

  const getStaffName = (id: string) => {
    const s = staff.find((x) => x.id === id);
    return s?.fullName || s?.email || "Nhân viên";
  };
  const getShiftName = (id: string) => shifts.find((s) => s.id === id)?.name || "Ca";
  const getZoneName = (id: string) => zones.find((z) => z.id === id)?.zoneName || "Khu vực";

  return (
    <>
      <LibIuhDrawer anchor="right" open={open} onClose={onClose} sx={drawerZIndexSx}>
        <LibIuhBox sx={boxWidthHeightSx}>
          <LibIuhBox sx={boxLayoutSx}>
            <LibIuhBoldText variant="subtitle2" color="primary">
              Mẫu lịch tự động
            </LibIuhBoldText>
            <LibIuhIconButton onClick={onClose} size="small">
              <CloseIcon fontSize="small" />
            </LibIuhIconButton>
          </LibIuhBox>

          <LibIuhBox sx={boxFlexOverflowYSx}>
            {error && <Alert title={error} type="error" showIcon closable onClose={() => setError(null)} />}

            <LibIuhStack spacing={1.5}>
              <LibIuhTextField
                size="small"
                placeholder="Tên mẫu (vd: Ca sáng T2-T6)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                fullWidth
              />

              <LibIuhBox>
                <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionDisplayMbSx}>Ngày trong tuần</LibIuhTypography>
                <LibIuhToggleButtonGroup
                  value={selectedDays}
                  onChange={(_, v) => setSelectedDays(v)}
                  size="small"
                  sx={toggleButtonGroupFlexWrapGapSx}
                >
                  {DAYS.map((d, i) => (
                    <LibIuhToggleButton key={i} value={i}>{d}</LibIuhToggleButton>
                  ))}
                </LibIuhToggleButtonGroup>
              </LibIuhBox>

              <LibIuhTextField
                select
                size="small"
                label="Ca trực"
                value={shiftId}
                onChange={(e) => setShiftId(e.target.value)}
                fullWidth
              >
                <LibIuhMenuItem value="">Chọn ca trực</LibIuhMenuItem>
                {shifts.filter((s) => s.isActive).map((s) => (
                  <LibIuhMenuItem key={s.id} value={s.id}>{s.name} ({s.startTime?.slice(0, 5)}-{s.endTime?.slice(0, 5)})</LibIuhMenuItem>
                ))}
              </LibIuhTextField>

              <LibIuhTextField
                select
                size="small"
                label="Khu vực"
                value={zoneId}
                onChange={(e) => setZoneId(e.target.value)}
                fullWidth
              >
                <LibIuhMenuItem value="">Chọn khu vực</LibIuhMenuItem>
                {zones.filter((z) => z.isActive).map((z) => (
                  <LibIuhMenuItem key={z.id} value={z.id}>{z.zoneName} (Tầng {z.floor})</LibIuhMenuItem>
                ))}
              </LibIuhTextField>

              <LibIuhTextField
                select
                size="small"
                label="Nhân viên"
                value={staffId}
                onChange={(e) => setStaffId(e.target.value)}
                fullWidth
              >
                <LibIuhMenuItem value="">Chọn nhân viên</LibIuhMenuItem>
                {staff.map((s) => (
                  <LibIuhMenuItem key={s.id} value={s.id}>{s.fullName || s.email}</LibIuhMenuItem>
                ))}
              </LibIuhTextField>

              <LibIuhBox>
                <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionDisplayMbSx}>Thời hạn áp dụng</LibIuhTypography>
                <LibIuhStack direction="row" spacing={0.5} sx={stackMbSx}>
                  <LibIuhButton
                    size="small"
                    variant={!validFrom && !validTo ? "contained" : "outlined"}
                    onClick={() => { setValidFrom(""); setValidTo(""); }}
                    sx={buttonFontSizeTextTransformSx}
                  >
                    Vô thời hạn
                  </LibIuhButton>
                  <LibIuhButton
                    size="small"
                    variant={validFrom && validTo && validFrom.startsWith(`${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`) ? "contained" : "outlined"}
                    onClick={() => {
                      const now = new Date();
                      const first = new Date(now.getFullYear(), now.getMonth(), 1);
                      const last = new Date(now.getFullYear(), now.getMonth() + 1, 0);
                      setValidFrom(first.toISOString().split("T")[0]);
                      setValidTo(last.toISOString().split("T")[0]);
                    }}
                    sx={buttonFontSizeTextTransformSx}
                  >
                    Tháng này
                  </LibIuhButton>
                  <LibIuhButton
                    size="small"
                    variant={validFrom && validTo && validFrom.startsWith(`${new Date().getFullYear()}-${String(new Date().getMonth() + 2).padStart(2, '0')}`) ? "contained" : "outlined"}
                    onClick={() => {
                      const now = new Date();
                      const first = new Date(now.getFullYear(), now.getMonth() + 1, 1);
                      const last = new Date(now.getFullYear(), now.getMonth() + 2, 0);
                      setValidFrom(first.toISOString().split("T")[0]);
                      setValidTo(last.toISOString().split("T")[0]);
                    }}
                    sx={buttonFontSizeTextTransformSx}
                  >
                    Tháng sau
                  </LibIuhButton>
                </LibIuhStack>
                <LibIuhStack direction="row" spacing={1}>
                  <LibIuhTextField
                    size="small"
                    type="date"
                    label="Từ ngày"
                    value={validFrom}
                    onChange={(e) => setValidFrom(e.target.value)}
                    sx={textFieldFlexSx}
                    slotProps={{ inputLabel: { shrink: true } }}
                  />
                  <LibIuhTextField
                    size="small"
                    type="date"
                    label="Đến ngày"
                    value={validTo}
                    onChange={(e) => setValidTo(e.target.value)}
                    sx={textFieldFlexSx}
                    slotProps={{ inputLabel: { shrink: true } }}
                  />
                </LibIuhStack>
              </LibIuhBox>

              <LibIuhButton variant="contained" color="primary" data-appearance="solid" fullWidth size="small" onClick={handleCreate} disabled={saving} startIcon={saving ? <LibIuhCircularProgress size={14} color="inherit" /> : <AddIcon />}
              >{saving ? "Đang tạo..." : "Thêm mới mẫu lịch"}</LibIuhButton>
            </LibIuhStack>

            <LibIuhDivider />

            <LibIuhBox>
              <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontWeightTextTransformSx}>
                Đã tạo ({templates.length})
              </LibIuhTypography>
              {loading && <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2FontStyleMtSx}>Đang tải...</LibIuhTypography>}
              {!loading && templates.length === 0 && (
                <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2FontStyleMtSx}>Chưa có mẫu nào</LibIuhTypography>
              )}
              <LibIuhStack spacing={0.5} sx={stackMtSx}>
                {templates.map((t) => (
                  <LibIuhBox key={t.id} sx={boxLayoutSx2}>
                    <LibIuhBox>
                      <LibIuhTypography variant="body2" sx={typographyBody2FontWeightSx}>{t.name}</LibIuhTypography>
                      <LibIuhTypography variant="caption" color="text.secondary">
                        {DAYS[t.dayOfWeek]} · {getShiftName(t.shiftId)} · {getZoneName(t.zoneId)}
                      </LibIuhTypography>
                      <LibIuhBlockText variant="caption" color="text.secondary">
                        {getStaffName(t.staffId)}
                        {t.validFrom ? ` (${t.validFrom} → ${t.validTo || "..."})` : " (Vô thời hạn)"}
                      </LibIuhBlockText>
                    </LibIuhBox>
                    <LibIuhIconButton size="small" color="error" onClick={() => openDeleteConfirm(t.id)}>
                      <DeleteIcon fontSize="small" />
                    </LibIuhIconButton>
                  </LibIuhBox>
                ))}
              </LibIuhStack>
            </LibIuhBox>
          </LibIuhBox>
        </LibIuhBox>
      </LibIuhDrawer>

    </>
  );
}
