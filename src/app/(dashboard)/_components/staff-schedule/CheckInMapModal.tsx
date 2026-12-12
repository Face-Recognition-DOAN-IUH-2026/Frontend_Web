"use client";



import type { CheckInMapModalProps } from "@/interface/Ischedule";
import { LibIuhBox, LibIuhButton, LibIuhChip, LibIuhCircularProgress, LibIuhDialog, LibIuhIconButton, LibIuhStack, LibIuhTypography, LibIuhBoldText } from "@/shared/primitives";
import CloseIcon from "@mui/icons-material/Close";
import InfoIcon from "@mui/icons-material/InfoOutlined";
import MyLocationIcon from "@mui/icons-material/MyLocationOutlined";
import { useState, useEffect } from "react";
import CheckInMapInner from "./CheckInMapInner";
import { evaluateGeofence } from "@/lib/geofence";
import api, { getErrorMessage } from "@/lib/api-client";
import { useToast } from "@/lib/toast-context";

const dialogPaperSx = {
  borderRadius: 2,
  width: "100%",
  maxWidth: 460,
  maxHeight: "90vh",
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  m: 2,
} as const;
const stackPxPtSx = { px: 2.5, pt: 2, pb: 1.5, alignItems: "center", justifyContent: "space-between", borderBottom: 1, borderColor: "divider", flexShrink: 0 } as const;
const scrollContentSx = { flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column" } as const;
const boxFlexSx = { flex: 1, minWidth: 0 } as const;
const boxOverflowPositionSx = { overflow: "hidden", position: "relative", height: { xs: 240, sm: 300 }, flexShrink: 0 } as const;
const stackPositionInsetSx = { position: "absolute", inset: 0, alignItems: "center", justifyContent: "center", bgcolor: "background.paper" } as const;
const checkInMapInnerFlexStyle = { flex: 1 } as const;
const boxPBorderTopSx = { p: 2, borderTop: 1, borderColor: "divider" } as const;
const footerActionsSx = { px: 2, py: 1.5, borderTop: 1, borderColor: "divider", bgcolor: "background.paper", flexShrink: 0 } as const;
const typographyBody2PySx = { py: 2 } as const;
const chipFontWeightFontSizeSx = { fontWeight: 700, fontSize: "0.8rem", height: 24 } as const;
const stackAlignItemsFlexWrapSx = { alignItems: "center", flexWrap: "wrap", gap: 0.5 } as const;
const myLocationIconFontSizeSx = { fontSize: 16 } as const;
const buttonTextFontSizeTextTransformSx = { fontSize: "0.75rem", textTransform: "none" } as const;
const infoIconFontSizeSx = { fontSize: 18 } as const;
const buttonContainedBorderRadiusSx = { borderRadius: 2, fontWeight: 700 } as const;

export default function CheckInMapModal({ open, onClose, assignmentId, zoneName, onSuccess }: CheckInMapModalProps) {
  const { toast } = useToast();
  const [geofence, setGeofence] = useState<{ zoneId: string | null; configured: boolean; latitude: number | null; longitude: number | null; radiusMeters: number | null; toleranceMeters: number } | null>(null);
  const [user, setUser] = useState<{ lat: number; lng: number } | null>(null);
  const [loadingGeo, setLoadingGeo] = useState(false);
  // Tách riêng trạng thái định vị GPS: nếu dùng chung loadingGeo thì bản đồ
  // sẽ bị thay bằng chữ "Đang tải" mỗi lần bấm nút lấy vị trí.
  const [locating, setLocating] = useState(false);
  const [loadingCheckIn, setLoadingCheckIn] = useState(false);
  const [evaluation, setEvaluation] = useState<{ allowed: boolean; distanceMeters: number | null; radiusMeters: number | null } | null>(null);

  useEffect(() => {
    if (open) {
      loadGeofence();
      setLocating(true);
      requestLocation().then((loc) => {
        setLocating(false);
        if (loc) setUser(loc);
      });
    }
  }, [open]);

  useEffect(() => {
    if (user && geofence) {
      evaluate(user);
    }
  }, [user, geofence]);

  const loadGeofence = async () => {
    setLoadingGeo(true);
    setEvaluation(null);
    try {
      const g = await api.getAssignmentGeofence(assignmentId);
      setGeofence(g);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoadingGeo(false);
    }
  };

  const requestLocation = (): Promise<{ lat: number; lng: number } | null> =>
    new Promise((resolve) => {
      if (typeof navigator === "undefined" || !navigator.geolocation) {
        resolve(null);
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (position) => resolve({ lat: position.coords.latitude, lng: position.coords.longitude }),
        () => resolve(null),
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
      );
    });

  const evaluate = (position: { lat: number; lng: number } | null = user) => {
    if (!geofence || geofence.latitude == null || geofence.longitude == null || geofence.radiusMeters == null || !position) {
      setEvaluation(null);
      return;
    }
    const ev = evaluateGeofence(position.lat, position.lng, { latitude: geofence.latitude, longitude: geofence.longitude, radiusMeters: geofence.radiusMeters }, geofence.toleranceMeters);
    setEvaluation({ allowed: ev.allowed, distanceMeters: Math.round(ev.distanceMeters), radiusMeters: geofence.radiusMeters });
  };

  const checkIn = async () => {
    if (!evaluation?.allowed) return;
    setLoadingCheckIn(true);
    try {
      await api.checkInScheduleAssignment(assignmentId, { method: "web", lat: user?.lat, lng: user?.lng });
      toast.success("Đã check-in thành công");
      await onSuccess();
      onClose();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoadingCheckIn(false);
    }
  };

  if (!open) return null;

  const center = geofence?.latitude != null && geofence?.longitude != null ? { lat: geofence.latitude, lng: geofence.longitude } : null;
  const radius = geofence?.radiusMeters ?? null;
  const canCheckInMap = evaluation?.allowed === true;

  return (
    <LibIuhDialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      slotProps={{ paper: { sx: dialogPaperSx } }}
    >
      <LibIuhStack direction="row" spacing={1} sx={stackPxPtSx}>
        <LibIuhBox sx={boxFlexSx}>
          <LibIuhBoldText variant="h6">Xác nhận vị trí điểm danh</LibIuhBoldText>
          <LibIuhTypography variant="caption" color="text.secondary">{`Khu vực: ${zoneName}`}{geofence?.configured ? ` · bán kính ${geofence.radiusMeters}m` : " · chưa cấu hình geofence"}</LibIuhTypography>
        </LibIuhBox>
        <LibIuhIconButton color="inherit" onClick={onClose} size="small" aria-label="Đóng"><CloseIcon /></LibIuhIconButton>
      </LibIuhStack>

      <LibIuhBox sx={scrollContentSx}>
        {/* PHẢI dùng height tường minh (không phải minHeight): height:100% của Leaflet
            chỉ resolve khi containing block có height definite. Nếu chỉ có min-height/flex,
            browser coi là indefinite => 100% rơi về auto => bản đồ cao 0px. */}
        <LibIuhBox sx={boxOverflowPositionSx}>
          {loadingGeo ? (
            <LibIuhStack direction="row" spacing={1} sx={stackPositionInsetSx}><LibIuhCircularProgress size={24} /><LibIuhTypography variant="body2">Đang tải khu vực...</LibIuhTypography></LibIuhStack>
          ) : center ? (
            <CheckInMapInner center={center} radiusMeters={radius} user={user} allowed={canCheckInMap} style={checkInMapInnerFlexStyle} />
          ) : null}
        </LibIuhBox>

        <LibIuhBox sx={boxPBorderTopSx}>
          {loadingGeo ? (
            <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2PySx}>Đang tải khu vực kiểm tra...</LibIuhTypography>
          ) : !center ? (
            <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2PySx}>Khu vực chưa có toạ độ, không hiển thị bản đồ.</LibIuhTypography>
          ) : (
            <LibIuhStack spacing={1.5}>
              {user ? (
                <LibIuhChip size="small" label={canCheckInMap ? `✅ Trong khu vực trực (${evaluation?.distanceMeters}m / ${evaluation?.radiusMeters}m)` : `❌ Ngoài khu vực trực (${evaluation?.distanceMeters}m / ${evaluation?.radiusMeters}m)`} color={canCheckInMap ? "success" : "error"} sx={chipFontWeightFontSizeSx} />
              ) : null}
              {/* Luôn hiển thị nút lấy GPS để người dùng lấy lại vị trí bất cứ lúc nào. */}
              <LibIuhStack direction="row" spacing={1} useFlexGap sx={stackAlignItemsFlexWrapSx}>
                <LibIuhButton size="small" variant="outlined" startIcon={<MyLocationIcon sx={myLocationIconFontSizeSx} />} disabled={loadingGeo || locating} onClick={async () => { setLocating(true); const loc = await requestLocation(); setLocating(false); if (loc) { setUser(loc); evaluate(loc); } else { toast.error("Trình duyệt không xác định được vị trí của bạn. Vui lòng bật định vị."); } }}>{locating ? "Đang định vị..." : user ? "Lấy lại vị trí GPS" : "Lấy vị trí GPS"}</LibIuhButton>
                {center && (
                  <LibIuhButton size="small" variant="text" color="info" onClick={() => { setUser(center); evaluate(center); }} sx={buttonTextFontSizeTextTransformSx}>
                    📍 Đặt vị trí tại trường IUH (Test)
                  </LibIuhButton>
                )}
                <InfoIcon sx={infoIconFontSizeSx} titleAccess="Vị trí chỉ dùng để hiển thị trên bản đồ; server sẽ tính lại khi xác nhận điểm danh" />
              </LibIuhStack>
              <LibIuhTypography variant="caption" color="text.secondary">Vị trí chỉ được hiển thị trên bản đồ. Nút xác nhận bật khi bạn nằm trong bán kính cho phép.</LibIuhTypography>
            </LibIuhStack>
          )}
        </LibIuhBox>
      </LibIuhBox>

      {!loadingGeo && center && (
        <LibIuhBox sx={footerActionsSx}>
          <LibIuhButton
            size="medium"
            variant="contained"
            disabled={loadingCheckIn || !user || !canCheckInMap}
            fullWidth
            onClick={checkIn}
            sx={buttonContainedBorderRadiusSx}
          >
            {loadingCheckIn ? "Đang ghi nhận..." : user ? (canCheckInMap ? "Xác nhận điểm danh" : "Vui lòng di chuyển vào khu vực trực") : "Vui lòng xác định vị trí"}
          </LibIuhButton>
        </LibIuhBox>
      )}
    </LibIuhDialog>
  );
}
