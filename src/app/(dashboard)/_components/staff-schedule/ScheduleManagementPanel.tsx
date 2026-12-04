"use client";


import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import { LibIuhBox, LibIuhButton, LibIuhCircularProgress, LibIuhDivider, LibIuhDrawer, LibIuhIconButton, LibIuhMenuItem, LibIuhStack, LibIuhTab, LibIuhTabs, LibIuhTextField, LibIuhTypography, LibIuhBoldText, LibIuhCenteredStack } from "@/shared/primitives";
import { useState } from "react";

import Alert from "antd/es/alert";
import Modal from "antd/es/modal";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import api from "@/lib/api-client";
import type { LibraryZone, StaffShift } from "@/lib/types";

const alertMarginBottomStyle = { marginBottom: 8 } as const;
const drawerZIndexSx = { zIndex: 1300 } as const;
const boxWidthHeightSx = { width: { xs: "100%", sm: 400 }, height: "100%", display: "flex", flexDirection: "column" } as const;
const boxLayoutSx = { display: "flex", alignItems: "center", justifyContent: "space-between", px: 2, py: 1.5, borderBottom: 1, borderColor: "divider" } as const;
const tabsFullWidthBorderBottomBorderColorSx = { borderBottom: 1, borderColor: "divider", minHeight: 36 } as const;
const tabMinHeightPySx = { minHeight: 36, py: 0, textTransform: "none", fontWeight: 600, fontSize: "0.8rem" } as const;
const boxFlexOverflowYSx = { flex: 1, overflowY: "auto", p: 2, display: "flex", flexDirection: "column", gap: 2 } as const;
const typographyBody2FontStyleSx = { fontStyle: "italic" } as const;
const boxLayoutSx2 = { display: "flex", alignItems: "center", justifyContent: "space-between", px: 1.5, py: 1, borderRadius: 1, bgcolor: "background.paper", border: 1, borderColor: "divider" } as const;
const typographyBody2FontWeightSx = { fontWeight: 500 } as const;
const textFieldWidthSx = { width: 70 } as const;
const textFieldFlexSx = { flex: 1 } as const;
const typographyCaptionWhiteSpaceSx = { whiteSpace: "nowrap" } as const;
const buttonContainedMlSx = { ml: "auto" } as const;
const boxPxPySx = { px: 2, py: 1.5, borderTop: 1, borderColor: "divider" } as const;

interface ScheduleManagementPanelProps {
  open: boolean;
  onClose: () => void;
  zones: LibraryZone[];
  shifts: StaffShift[];
  onUpdate: () => void;
}

function getApiError(err: any): string {
  const data = err?.response?.data;
  return data?.error || data?.message || err?.message || "Có lỗi xảy ra";
}

export default function ScheduleManagementPanel({
  open, onClose, zones, shifts, onUpdate,
}: ScheduleManagementPanelProps) {
  const [tab, setTab] = useState<"zones" | "shifts">("zones");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [zoneFloor, setZoneFloor] = useState("1");
  const [zoneName, setZoneName] = useState("");

  const [shiftName, setShiftName] = useState("");
  const [startTime, setStartTime] = useState("07:30");
  const [endTime, setEndTime] = useState("11:30");
  const [minStaff, setMinStaff] = useState("1");

  const handleCreateZone = async () => {
    setSaving(true);
    setError(null);
    try {
      await api.createScheduleZone({ floor: Number(zoneFloor) || 1, zoneName: zoneName.trim() || `Tầng ${zoneFloor}` });
      setZoneName("");
      onUpdate();
    } catch (err: any) {
      setError(getApiError(err));
    } finally {
      setSaving(false);
    }
  };

  const openDeleteZoneConfirm = async (id: string) => {
    let warning = "";
    try {
      const assignments = await api.getScheduleAssignments({ zoneId: id });
      const active = assignments.items.filter((a: any) => a.status === "scheduled" || a.status === "confirmed");
      if (active.length > 0) warning = `Có ${active.length} ca trực đang chờ xử lý sử dụng khu vực này. `;
    } catch {}
    Modal.confirm({
      title: "Xác nhận xóa",
      content: (
        <div>
          {warning && <Alert title={warning} type="warning" showIcon style={alertMarginBottomStyle} />}
          <span>Xóa khu vực này?</span>
        </div>
      ),
      okText: "Xóa",
      cancelText: "Hủy",
      okButtonProps: { danger: true },
      onOk: async () => {
        setSaving(true);
        try {
          await api.deleteScheduleZone(id);
          onUpdate();
        } catch (err: any) {
          setError(getApiError(err));
        } finally {
          setSaving(false);
        }
      },
    });
  };

  const openDeleteShiftConfirm = async (id: string) => {
    let warning = "";
    try {
      const assignments = await api.getScheduleAssignments({ shiftId: id });
      const active = assignments.items.filter((a: any) => a.status === "scheduled" || a.status === "confirmed");
      if (active.length > 0) warning = `Có ${active.length} ca trực đang chờ xử lý sử dụng ca này. `;
    } catch {}
    Modal.confirm({
      title: "Xác nhận xóa",
      content: (
        <div>
          {warning && <Alert title={warning} type="warning" showIcon style={alertMarginBottomStyle} />}
          <span>Xóa ca trực này?</span>
        </div>
      ),
      okText: "Xóa",
      cancelText: "Hủy",
      okButtonProps: { danger: true },
      onOk: async () => {
        setSaving(true);
        try {
          await api.deleteScheduleShift(id);
          onUpdate();
        } catch (err: any) {
          setError(getApiError(err));
        } finally {
          setSaving(false);
        }
      },
    });
  };

  const handleCreateShift = async () => {
    if (!shiftName.trim()) { setError("Vui lòng nhập tên ca"); return; }
    setSaving(true);
    setError(null);
    try {
      await api.createScheduleShift({
        name: shiftName.trim(),
        startTime, endTime,
        minStaff: Math.max(1, Number(minStaff) || 1),
      });
      setShiftName("");
      onUpdate();
    } catch (err: any) {
      setError(getApiError(err));
    } finally {
      setSaving(false);
    }
  };

  const createDefaults = async () => {
    setSaving(true);
    setError(null);
    try {
      if (!zones.length) {
        await Promise.all([
          api.createScheduleZone({ floor: 1, zoneName: "Tầng 1" }),
          api.createScheduleZone({ floor: 2, zoneName: "Tầng 2" }),
        ]);
      }
      if (!shifts.length) {
        await Promise.all([
          api.createScheduleShift({ name: "Ca sáng", startTime: "07:30", endTime: "11:30", minStaff: 1 }),
          api.createScheduleShift({ name: "Ca chiều", startTime: "13:00", endTime: "17:00", minStaff: 1 }),
          api.createScheduleShift({ name: "Ca tối", startTime: "17:30", endTime: "20:30", minStaff: 1 }),
        ]);
      }
      onUpdate();
    } catch (err: any) {
      setError(getApiError(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <LibIuhDrawer anchor="right" open={open} onClose={onClose} sx={drawerZIndexSx}>
        <LibIuhBox sx={boxWidthHeightSx}>
          <LibIuhBox sx={boxLayoutSx}>
            <LibIuhBoldText variant="subtitle2" color="primary">
              Quản lý lịch trực
            </LibIuhBoldText>
            <LibIuhIconButton onClick={onClose} size="small">
              <CloseIcon fontSize="small" />
            </LibIuhIconButton>
          </LibIuhBox>

          <LibIuhTabs
            value={tab}
            onChange={(_, v) => setTab(v)}
            variant="fullWidth"
            sx={tabsFullWidthBorderBottomBorderColorSx}
          >
            <LibIuhTab label="Khu vực" value="zones" sx={tabMinHeightPySx} />
            <LibIuhTab label="Ca trực" value="shifts" sx={tabMinHeightPySx} />
          </LibIuhTabs>

          <LibIuhBox sx={boxFlexOverflowYSx}>
            {error && <Alert title={error} type="error" showIcon closable onClose={() => setError(null)} />}

            {tab === "zones" && (
              <>
                <LibIuhStack spacing={1}>
                  {zones.length === 0 && (
                    <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2FontStyleSx}>Chưa có khu vực nào</LibIuhTypography>
                  )}
                  {zones.map((z) => (
                    <LibIuhBox key={z.id} sx={boxLayoutSx2}>
                      <LibIuhBox>
                        <LibIuhTypography variant="body2" sx={typographyBody2FontWeightSx}>{z.zoneName}</LibIuhTypography>
                        <LibIuhTypography variant="caption" color="text.secondary">Tầng {z.floor}</LibIuhTypography>
                      </LibIuhBox>
                      <LibIuhIconButton size="small" color="error" onClick={() => openDeleteZoneConfirm(z.id)}>
                        <DeleteIcon fontSize="small" />
                      </LibIuhIconButton>
                    </LibIuhBox>
                  ))}
                </LibIuhStack>

                <LibIuhDivider />

                <LibIuhStack direction="row" spacing={1}>
                  <LibIuhTextField
                    size="small"
                    type="number"
                    label="Tầng"
                    value={zoneFloor}
                    onChange={(e) => setZoneFloor(e.target.value)}
                    sx={textFieldWidthSx}
                    slotProps={{ htmlInput: { min: 1 } }}
                  />
                  <LibIuhTextField
                    size="small"
                    placeholder="Tên khu vực"
                    value={zoneName}
                    onChange={(e) => setZoneName(e.target.value)}
                    fullWidth
                  />
                  <LibIuhButton variant="contained" color="primary" data-appearance="solid" size="small" onClick={handleCreateZone} disabled={saving} startIcon={<AddIcon />}>Th?m m?i khu vực</LibIuhButton>
                </LibIuhStack>
              </>
            )}

            {tab === "shifts" && (
              <>
                <LibIuhStack spacing={1}>
                  {shifts.length === 0 && (
                    <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2FontStyleSx}>Chưa có ca trực nào</LibIuhTypography>
                  )}
                  {shifts.map((s) => (
                    <LibIuhBox key={s.id} sx={boxLayoutSx2}>
                      <LibIuhBox>
                        <LibIuhTypography variant="body2" sx={typographyBody2FontWeightSx}>{s.name}</LibIuhTypography>
                        <LibIuhTypography variant="caption" color="text.secondary">
                          {s.startTime?.slice(0, 5)}-{s.endTime?.slice(0, 5)} · {s.minStaff} NV
                        </LibIuhTypography>
                      </LibIuhBox>
                      <LibIuhIconButton size="small" color="error" onClick={() => openDeleteShiftConfirm(s.id)}>
                        <DeleteIcon fontSize="small" />
                      </LibIuhIconButton>
                    </LibIuhBox>
                  ))}
                </LibIuhStack>

                <LibIuhDivider />

                <LibIuhStack spacing={1.5}>
                  <LibIuhTextField
                    size="small"
                    placeholder="Tên ca (vd: Ca sáng)"
                    value={shiftName}
                    onChange={(e) => setShiftName(e.target.value)}
                    fullWidth
                  />
                   <LibIuhCenteredStack direction="row" spacing={1}>
                    <LibIuhTextField
                      size="small"
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      sx={textFieldFlexSx}
                    />
                    <LibIuhTypography variant="body2" color="text.secondary">–</LibIuhTypography>
                    <LibIuhTextField
                      size="small"
                      type="time"
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      sx={textFieldFlexSx}
                    />
                  </LibIuhCenteredStack>
                   <LibIuhCenteredStack direction="row" spacing={1}>
                    <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionWhiteSpaceSx}>Số NV tối thiểu:</LibIuhTypography>
                    <LibIuhTextField
                      size="small"
                      type="number"
                      value={minStaff}
                      onChange={(e) => setMinStaff(e.target.value)}
                      sx={textFieldWidthSx}
                      slotProps={{ htmlInput: { min: 1 } }}
                    />
                    <LibIuhButton variant="contained" color="primary" data-appearance="solid" size="small" onClick={handleCreateShift} disabled={saving} sx={buttonContainedMlSx} startIcon={<AddIcon />}>Th?m m?i ca trực</LibIuhButton>
                  </LibIuhCenteredStack>
                </LibIuhStack>
              </>
            )}
          </LibIuhBox>

          <LibIuhBox sx={boxPxPySx}>
            <LibIuhButton variant="contained" color="primary" data-appearance="solid" fullWidth size="small" onClick={createDefaults} disabled={saving} startIcon={<AddOutlinedIcon />}
            >
              {saving ? <LibIuhCircularProgress size={14} color="inherit" /> : "Thêm mới mẫu lịch"}
            </LibIuhButton>
          </LibIuhBox>
        </LibIuhBox>
      </LibIuhDrawer>

    </>
  );
}
