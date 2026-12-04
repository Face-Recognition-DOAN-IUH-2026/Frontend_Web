"use client";


import { LibIuhAlert, LibIuhBox, LibIuhButton, LibIuhCircularProgress, LibIuhDrawer, LibIuhIconButton, LibIuhMenuItem, LibIuhStack, LibIuhTextField, LibIuhTypography, LibIuhBoldText, LibIuhCenteredStack, LibIuhInlineRow } from "@/shared/primitives";
import { useEffect, useState } from "react";

import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import api from "@/lib/api-client";
import type { LibraryZone } from "@/lib/types";

const drawerZIndexSx = { zIndex: 1300 } as const;
const boxWidthHeightSx = { width: { xs: "100%", sm: 440 }, height: "100%", display: "flex", flexDirection: "column" } as const;
const boxLayoutSx = { display: "flex", alignItems: "center", justifyContent: "space-between", px: 2, py: 1.5, borderBottom: 1, borderColor: "divider" } as const;
const boxFlexOverflowYSx = { flex: 1, overflowY: "auto", p: 2, display: "flex", flexDirection: "column", gap: 2 } as const;
const menuItemFontWeightColorSx = { fontWeight: 700, color: "primary.main" } as const;
const buttonOutlinedTextTransformFontSizeSx = { textTransform: "none", fontSize: "0.78rem", py: 0.5, flex: 1 } as const;
const textFieldFlexSx = { flex: 1 } as const;
const buttonContainedWhiteSpacePxSx = { whiteSpace: "nowrap", px: 3, fontWeight: 700 } as const;
const boxPtBorderTopSx = { pt: 2, borderTop: 1, borderColor: "divider" } as const;
const typographyCaptionFontWeightTextTransformSx = { fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, display: "block", mb: 1 } as const;
const typographyCaptionFontStyleSx = { fontStyle: "italic" } as const;
const typographySubtitle2FontWeightFontSizeSx = { fontWeight: 700, fontSize: "0.85rem" } as const;
const typographyCaptionDisplayMtSx = { display: "block", mt: 0.3 } as const;
const typographyCaptionFontStyleFontSizeSx = { fontStyle: "italic", fontSize: "0.72rem" } as const;

interface Props {
  open: boolean;
  onClose: () => void;
  zones: LibraryZone[];
  onUpdated: () => void;
}

function getApiError(err: any): string {
  const data = err?.response?.data;
  return data?.error || data?.message || err?.message || "Có lỗi xảy ra";
}

export default function GeofenceConfigPanel({ open, onClose, zones, onUpdated }: Props) {
  const [configs, setConfigs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [zoneId, setZoneId] = useState("");
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");
  const [radius, setRadius] = useState("100");
  const [saving, setSaving] = useState(false);

  const [locating, setLocating] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const result = await api.getGeofenceConfigs();
      setConfigs(result);
    } catch (err) {
      setError(getApiError(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) loadData();
  }, [open]);

  const handleFillIUH = () => {
    setLat("10.822158");
    setLng("106.687498");
    setRadius("150");
  };

  const handleGetGPS = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setError("Trình duyệt không hỗ trợ Geolocation");
      return;
    }
    setLocating(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        setLat(pos.coords.latitude.toFixed(6));
        setLng(pos.coords.longitude.toFixed(6));
      },
      (err) => {
        setLocating(false);
        setError(`Không lấy được vị trí GPS: ${err.message}. Vui lòng cấp quyền định vị cho trình duyệt.`);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const handleSet = async () => {
    if (!zoneId || !lat || !lng) { setError("Vui lòng nhập đầy đủ thông tin"); return; }
    const cleanLat = String(lat).replace(",", ".");
    const cleanLng = String(lng).replace(",", ".");
    const latVal = parseFloat(cleanLat);
    const lngVal = parseFloat(cleanLng);
    const radiusVal = parseInt(radius) || 150;
    if (isNaN(latVal) || latVal < -90 || latVal > 90) { setError("Vĩ độ phải từ -90 đến 90"); return; }
    if (isNaN(lngVal) || lngVal < -180 || lngVal > 180) { setError("Kinh độ phải từ -180 đến 180"); return; }
    if (radiusVal < 10 || radiusVal > 10000) { setError("Bán kính phải từ 10m đến 10,000m"); return; }
    setSaving(true);
    setError(null);
    try {
      const isGlobal = zoneId === "global";
      await api.setGeofenceConfig({
        zoneId: isGlobal ? null : zoneId,
        isGlobal,
        latitude: latVal,
        longitude: lngVal,
        radiusMeters: radiusVal,
        addressHint: isGlobal ? "Thư viện Đại học Công nghiệp TP.HCM" : undefined,
      });
      setZoneId(""); setLat(""); setLng(""); setRadius("150");
      await loadData();
      onUpdated();
    } catch (err) {
      setError(getApiError(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (zId: string | null, isGlobal?: boolean) => {
    if (!confirm("Xóa cấu hình geofence này?")) return;
    try {
      await api.deleteGeofenceConfig(isGlobal || !zId ? "global" : zId);
      await loadData();
      onUpdated();
    } catch (err) {
      setError(getApiError(err));
    }
  };

  return (
    <LibIuhDrawer anchor="right" open={open} onClose={onClose} sx={drawerZIndexSx}>
      <LibIuhBox sx={boxWidthHeightSx}>
        <LibIuhBox sx={boxLayoutSx}>
          <LibIuhBoldText variant="subtitle2" color="primary">
            Cấu hình Geofence (Vị trí điểm danh)
          </LibIuhBoldText>
          <LibIuhIconButton onClick={onClose} size="small">
            <CloseIcon fontSize="small" />
          </LibIuhIconButton>
        </LibIuhBox>

        <LibIuhBox sx={boxFlexOverflowYSx}>
          {error && <LibIuhAlert severity="error" onClose={() => setError(null)}>{error}</LibIuhAlert>}

          <LibIuhStack spacing={1.5}>
            <LibIuhTextField
              select
              size="small"
              label="Phạm vi / Khu vực"
              value={zoneId}
              onChange={(e) => setZoneId(e.target.value)}
              fullWidth
            >
              <LibIuhMenuItem value="">-- Chọn phạm vi áp dụng --</LibIuhMenuItem>
              <LibIuhMenuItem value="global" sx={menuItemFontWeightColorSx}>
                🌐 Toàn Thư viện IUH (Toạ độ chung mặc định cho tất cả khu vực)
              </LibIuhMenuItem>
              {zones.filter((z) => z.isActive).map((z) => (
                <LibIuhMenuItem key={z.id} value={z.id}>📍 {z.zoneName} (Tầng {z.floor})</LibIuhMenuItem>
              ))}
            </LibIuhTextField>

            {/* Quick Fill Actions */}
            <LibIuhStack direction="row" spacing={1}>
              <LibIuhButton
                size="small"
                variant="outlined"
                color="info"
                onClick={handleFillIUH}
                sx={buttonOutlinedTextTransformFontSizeSx}
              >
                🏫 ĐH Công nghiệp (IUH)
              </LibIuhButton>
              <LibIuhButton
                size="small"
                variant="outlined"
                color="primary"
                onClick={handleGetGPS}
                disabled={locating}
                sx={buttonOutlinedTextTransformFontSizeSx}
              >
                {locating ? "Đang lấy GPS..." : "🎯 Lấy GPS hiện tại"}
              </LibIuhButton>
            </LibIuhStack>

            <LibIuhStack direction="row" spacing={1}>
              <LibIuhTextField
                size="small"
                label="Vĩ độ (Latitude)"
                value={lat}
                onChange={(e) => setLat(e.target.value)}
                sx={textFieldFlexSx}
                placeholder="10.822158"
              />
              <LibIuhTextField
                size="small"
                label="Kinh độ (Longitude)"
                value={lng}
                onChange={(e) => setLng(e.target.value)}
                sx={textFieldFlexSx}
                placeholder="106.687498"
              />
            </LibIuhStack>
            <LibIuhCenteredStack direction="row" spacing={1}>
              <LibIuhTextField
                size="small"
                type="number"
                label="Bán kính cho phép (mét)"
                value={radius}
                onChange={(e) => setRadius(e.target.value)}
                sx={textFieldFlexSx}
                slotProps={{ htmlInput: { min: 10, max: 10000, step: 10 } }}
              />
              <LibIuhButton
                size="small"
                variant="contained"
                onClick={handleSet}
                disabled={saving}
                sx={buttonContainedWhiteSpacePxSx}
              >
                {saving ? <LibIuhCircularProgress size={14} color="inherit" /> : "Lưu vị trí"}
              </LibIuhButton>
            </LibIuhCenteredStack>
          </LibIuhStack>

          <LibIuhBox sx={boxPtBorderTopSx}>
            <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontWeightTextTransformSx}>
              Vị trí Geofence đã cấu hình ({configs.length})
            </LibIuhTypography>
            {loading && (
              <LibIuhInlineRow>
                <LibIuhCircularProgress size={12} />
                <LibIuhTypography variant="caption" color="text.secondary">Đang tải...</LibIuhTypography>
              </LibIuhInlineRow>
            )}
            {!loading && configs.length === 0 && (
              <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontStyleSx}>
                Chưa có geofence nào
              </LibIuhTypography>
            )}
            <LibIuhStack spacing={1}>
              {configs.map((cfg) => (
                <LibIuhBox
                  key={cfg.id}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    px: 1.5,
                    py: 1,
                    borderRadius: 1.5,
                    bgcolor: cfg.isGlobal ? "rgba(16, 185, 129, 0.08)" : "background.paper",
                    border: 1,
                    borderColor: cfg.isGlobal ? "success.main" : "divider"
                  }}
                >
                  <LibIuhBox>
                    <LibIuhCenteredStack direction="row" spacing={1}>
                      <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightFontSizeSx}>
                        {cfg.isGlobal ? "🌐 Toàn Thư viện IUH (Toạ độ chung)" : (cfg.zone?.zoneName || "Khu vực")}
                      </LibIuhTypography>
                    </LibIuhCenteredStack>
                    <LibIuhTypography variant="caption" sx={typographyCaptionDisplayMtSx} color="text.secondary">
                      📍 {cfg.latitude}, {cfg.longitude} · Bán kính: {cfg.radiusMeters}m
                    </LibIuhTypography>
                    {cfg.addressHint && (
                      <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontStyleFontSizeSx}>
                        {cfg.addressHint}
                      </LibIuhTypography>
                    )}
                  </LibIuhBox>
                  <LibIuhIconButton
                    size="small"
                    color="error"
                    onClick={() => handleDelete(cfg.zoneId, cfg.isGlobal)}
                    title="Xóa cấu hình vị trí này"
                  >
                    <DeleteIcon fontSize="small" />
                  </LibIuhIconButton>
                </LibIuhBox>
              ))}
            </LibIuhStack>
          </LibIuhBox>
        </LibIuhBox>
      </LibIuhBox>
    </LibIuhDrawer>
  );
}
