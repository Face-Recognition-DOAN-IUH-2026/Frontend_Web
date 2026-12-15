"use client";
import type { CategoryMetaItem, SystemConfigEntry } from "@/interface/Isettings";
import LibIuhPageBody from "@/shared/LibIuhPageBody";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhChip, LibIuhCircularProgress, LibIuhDialog, LibIuhDialogTitle, LibIuhDialogContent, LibIuhDialogActions, LibIuhDivider, LibIuhIconButton, LibIuhInputAdornment, LibIuhLinearProgress, LibIuhPaper, LibIuhSkeleton, LibIuhStack, LibIuhSwitch, LibIuhTab, LibIuhTabs, LibIuhTextField, LibIuhTooltip, LibIuhTypography, LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableContainer, LibIuhTableHead, LibIuhTableRow, LibIuhCenteredStack, LibIuhBoldText } from "@/shared/primitives";
import { useEffect, useState, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import { alpha, useTheme } from "@mui/material";
import { useToast } from "@/lib/toast-context";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import RefreshOutlinedIcon from "@mui/icons-material/RefreshOutlined";
import CloseIcon from "@mui/icons-material/Close";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import MonetizationOnOutlinedIcon from "@mui/icons-material/MonetizationOnOutlined";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import MeetingRoomOutlinedIcon from "@mui/icons-material/MeetingRoomOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import RestartAltOutlinedIcon from "@mui/icons-material/RestartAltOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import ErrorOutlineOutlinedIcon from "@mui/icons-material/ErrorOutlineOutlined";
import SearchOffOutlinedIcon from "@mui/icons-material/SearchOffOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import ContentCopyOutlinedIcon from "@mui/icons-material/ContentCopyOutlined";
import CheckOutlinedIcon from "@mui/icons-material/CheckOutlined";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import TimerOutlinedIcon from "@mui/icons-material/TimerOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import api, { getErrorMessage } from "@/lib/api-client";
import { useAuth } from "@/lib/auth-context";
import { usePermission } from "@/lib/permission-context";
import { staggerSx } from "@/lib/useStaggeredAnimation";
import { styled } from "@mui/material/styles";

const switchAppearanceSx = {
  "& .MuiSwitch-switchBase.Mui-checked": {
    color: LIB_IUH_LEGACY_COLORS["#10B981"],
    "& + .MuiSwitch-track": { bgcolor: LIB_IUH_LEGACY_COLORS["#10B981"] },
  },
} as const;
const tableCellFontWeightWidthSx2 = { fontWeight: 700, width: 70, color: LIB_IUH_COLORS.primary } as const;
const circularProgressColorSx = { color: LIB_IUH_COLORS.primary } as const;
const typographyH5FontWeightColorSx = { fontWeight: 900, color: LIB_IUH_COLORS.text, mb: 1 } as const;
const typographySubtitle1FontWeightColorSx = { fontWeight: 700, color: LIB_IUH_COLORS.text } as const;
const circularProgressColorSx2 = { color: LIB_IUH_LEGACY_COLORS["#FFF"] } as const;
const typographyH6FontWeightColorSx = { fontWeight: 700, color: LIB_IUH_COLORS.text, mb: 0.5 } as const;
const paperLayoutSx = {
  position: "fixed",
  bottom: 24,
  left: "50%",
  transform: "translateX(-50%)",
  zIndex: 1000,
  py: 1.5,
  px: 3,
  borderRadius: 1,
  background: "rgba(10, 37, 64, 0.92)",
  backdropFilter: "blur(12px)",
  border: "1px solid rgba(255, 255, 255, 0.2)",
  boxShadow: "0 16px 40px rgba(0, 0, 0, 0.3)",
  display: "flex",
  alignItems: "center",
  gap: 2.5,
  color: LIB_IUH_COLORS.white,
} as const;
const boxWidthHeightSx2 = {
  width: 10,
  height: 10,
  borderRadius: "50%",
  bgcolor: LIB_IUH_LEGACY_COLORS["#F59E0B"],
  boxShadow: "0 0 8px #F59E0B",
} as const;
const buttonTextColorFontWeightSx = {
  color: "rgba(255, 255, 255, 0.8)",
  fontWeight: 700,
  borderRadius: 2,
  "&:hover": { color: LIB_IUH_LEGACY_COLORS["#FFF"], bgcolor: "rgba(255, 255, 255, 0.1)" },
} as const;
const buttonContainedBorderRadiusFontWeightSx = {
  borderRadius: 2,
  fontWeight: 700,
  bgcolor: LIB_IUH_COLORS.primary,
  color: LIB_IUH_LEGACY_COLORS["#FFF"],
  boxShadow: "0 4px 14px rgba(48, 79, 254, 0.4)",
  "&:hover": { bgcolor: LIB_IUH_LEGACY_COLORS["#A00000"] },
} as const;

const boxPrSx = { pr: 2 } as const;
const typographySubtitle2FontWeightColorSx = { fontWeight: 700, color: "text.primary" } as const;
const typographyCaptionColorMtSx = { color: "text.secondary", mt: 0.5, display: "block" } as const;
const paperPBorderRadiusSx = {
  p: 2.5,
  borderRadius: 1,
  border: "1px solid",
  borderColor: "divider",
  bgcolor: "background.paper",
} as const;
const LibIuhPaperPBorderRadius = styled(LibIuhPaper)(({ theme }) => theme.unstable_sx(paperPBorderRadiusSx)) as typeof LibIuhPaper;
const typographySubtitle2FontWeightColorSx2 = { fontWeight: 700, color: "text.primary", mb: 0.5 } as const;
const typographyCaptionColorMbSx = { color: "text.secondary", mb: 1.5, display: "block" } as const;
const stackFlexWrapGapSx = { flexWrap: "wrap", gap: 1 } as const;
const typographyCaptionColorMbSx2 = { color: "text.secondary", mb: 2, display: "block" } as const;
const boxLayoutSx = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr 1fr" },
  gap: 2,
} as const;
const typographyCaptionColorDisplaySx = { color: "text.secondary", display: "block", mb: 1.5, minHeight: 32 } as const;
const textFieldAppearanceSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2,
    bgcolor: "background.paper",
    fontWeight: 700,
  },
} as const;
const typographyCaptionFontWeightColorSx = { fontWeight: 700, color: "text.secondary" } as const;
const boxMbSx = { mb: 1 } as const;
const typographyCaptionColorDisplaySx2 = { color: "text.secondary", display: "block", mt: 0.3 } as const;
const textFieldAppearanceSx2 = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2,
    fontSize: "0.95rem",
    fontWeight: 600,
  },
} as const;
const typographyCaptionFontWeightColorSx2 = {
  fontWeight: 700,
  color: "text.secondary",
  px: 0.8,
  py: 0.2,
  borderRadius: 1,
  bgcolor: "action.hover",
} as const;
const boxMbSx2 = { mb: 2 } as const;
const tableContainerOutlinedBorderRadiusOverflowSx = { borderRadius: 1, overflow: "hidden" } as const;
const tableCellFontWeightWidthSx = { fontWeight: 700, width: 60 } as const;
const tableRowAppearanceSx = { "&:last-child td": { border: 0 } } as const;
const tableCellPyPxSx = { py: 1, px: 1 } as const;
const typographyCaptionFontWeightColorSx3 = { fontWeight: 700, color: "text.disabled" } as const;
const stackMinHeightAlignItemsSx = { minHeight: 400, alignItems: "center", justifyContent: "center" } as const;
const stackPbMaxWidthSx = { pb: 6, maxWidth: 800, mx: "auto" } as const;
const paperBorderRadiusPSx = {
  borderRadius: 3.5,
  p: 6,
  border: "1px solid",
  borderColor: "divider",
  textAlign: "center",
} as const;
const LibIuhPaperBorderRadiusP = styled(LibIuhPaper)(({ theme }) => theme.unstable_sx(paperBorderRadiusPSx)) as typeof LibIuhPaper;
const shieldOutlinedIconFontSizeSx = { fontSize: 36 } as const;
const typographyBody2MaxWidthMxSx = { maxWidth: 440, mx: "auto", mb: 3 } as const;
const stackMaxWidthMxSx = { maxWidth: 1200, mx: "auto", pb: 10 } as const;
const stackFlexWrapGapSx2 = { flexWrap: "wrap", gap: 1, alignItems: "center" } as const;
const tuneOutlinedIconFontSizeSx = { fontSize: "16px !important" } as const;
const chipOutlinedBorderRadiusFontWeightSx = { borderRadius: "8px", fontWeight: 600 } as const;
const iconButtonBorderBorderColorSx = {
  border: "1px solid",
  borderColor: "divider",
  borderRadius: 2,
} as const;
const alertBorderRadiusSx = { borderRadius: 2.5 } as const;
const paperBorderRadiusBorderSx = {
  borderRadius: 3.5,
  border: "1px solid",
  borderColor: "divider",
  bgcolor: "background.paper",
  overflow: "hidden",
} as const;
const boxLayoutSx2 = { p: 2, pb: 0, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 2 } as const;
const boxFontSizeDisplaySx = { fontSize: "1.1rem", display: "flex" } as const;
const searchOutlinedIconColorSx = { color: "text.secondary" } as const;
const paperBorderRadiusPSx2 = { borderRadius: 3.5, p: 4, border: "1px solid", borderColor: "divider" } as const;
const skeletonRoundedBorderRadiusMtSx = { borderRadius: 2, mt: 1 } as const;
const boxWidthHeightSx = {
  width: 56,
  height: 56,
  borderRadius: "50%",
  bgcolor: "action.hover",
  display: "grid",
  placeItems: "center",
  mx: "auto",
  mb: 2,
  color: "text.secondary",
} as const;
const typographyBody2MaxWidthMxSx2 = { maxWidth: 400, mx: "auto", mb: 2 } as const;
const dividerBorderColorSx = { borderColor: "rgba(255, 255, 255, 0.2)" } as const;
const dialogTitleLayoutSx = { fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "space-between" } as const;
const dialogContentPtSx = { pt: 1 } as const;
const typographyBody2ColorMbSx = { color: "text.secondary", mb: 2, lineHeight: 1.5 } as const;
const textFieldMbSx = {
  mb: 1.5,
  "& .MuiOutlinedInput-root": { borderRadius: 1, fontWeight: 600 },
} as const;
const buttonTextFontSizeFontWeightSx = { fontSize: "0.78rem", fontWeight: 700 } as const;
const dialogActionsPPtSx = { p: 2, pt: 1 } as const;

const CATEGORIES = ["borrow", "fine", "smtp", "automation", "access"] as const;

const CATEGORY_META: Record<string, CategoryMetaItem> = {
  borrow: {
    label: "Mượn trả",
    sublabel: "Chính sách thời hạn & định mức mượn sách",
    icon: <MenuBookOutlinedIcon />,
    color: LIB_IUH_COLORS.primary,
    gradient: `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_LEGACY_COLORS["#A00000"]} 100%)`,
  },
  fine: {
    label: "Phí phạt & Bồi thường",
    sublabel: "Biểu phí trễ hạn, hư hỏng và mất tài liệu",
    icon: <MonetizationOnOutlinedIcon />,
    color: LIB_IUH_LEGACY_COLORS["#DC2626"],
    gradient: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#DC2626"]} 0%, ${LIB_IUH_LEGACY_COLORS["#EA580C"]} 100%)`,
  },
  smtp: {
    label: "Máy chủ Email",
    sublabel: "Cấu hình gửi email thông báo tự động (SMTP)",
    icon: <EmailOutlinedIcon />,
    color: LIB_IUH_COLORS.text,
    gradient: `linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_LEGACY_COLORS["#1E3A8A"]} 100%)`,
  },
  automation: {
    label: "Tác vụ tự động",
    sublabel: "Lịch quét quá hạn, nhắc gia hạn và dọn dẹp hệ thống",
    icon: <ScheduleOutlinedIcon />,
    color: LIB_IUH_LEGACY_COLORS["#059669"],
    gradient: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#059669"]} 0%, ${LIB_IUH_LEGACY_COLORS["#10B981"]} 100%)`,
  },
  access: {
    label: "Kiểm soát ra vào",
    sublabel: "Quy định thời gian lưu trú và cổng thư viện",
    icon: <MeetingRoomOutlinedIcon />,
    color: LIB_IUH_LEGACY_COLORS["#D97706"],
    gradient: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#D97706"]} 0%, ${LIB_IUH_LEGACY_COLORS["#F59E0B"]} 100%)`,
  },
} as const;

type TabCategory = (typeof CATEGORIES)[number];

/** Tra cứu đơn vị đo lường phù hợp theo từng config_key */
function getFieldAdornment(configKey: string): string | null {
  if (configKey.includes("days") || configKey.endsWith("_before")) return "ngày";
  if (configKey.includes("threshold")) return "điểm";
  if (configKey.includes("books")) return "cuốn";
  if (configKey.includes("renewals")) return "lần";
  if (configKey.includes("hours")) return "giờ";
  if (configKey.includes("per_day") || configKey.includes("price") || configKey.includes("fixed")) return "VNĐ";
  if (configKey.includes("pct")) return "%";
  if (configKey === "port") return "Port";
  return null;
}

/** Render các trường đặc thù */
function renderField(
  entry: SystemConfigEntry,
  value: any,
  onChange: (key: string, val: any) => void,
) {
  const label = entry.label;
  const desc = entry.description;
  const unit = getFieldAdornment(entry.config_key);

  // 1. Trường Boolean (Switch Tile phong cách cao cấp)
  if (typeof value === "boolean") {
    return (
      <LibIuhPaper
        elevation={0}
        sx={{
          p: 2,
          px: 2.5,
          borderRadius: 1,
          border: "1px solid",
          borderColor: value ? alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.4) : "divider",
          bgcolor: value ? alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.04) : "background.paper",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "all 0.2s ease",
          "&:hover": { borderColor: "primary.main" },
        }}
      >
        <LibIuhBox sx={boxPrSx}>
          <LibIuhCenteredStack direction="row" spacing={1}>
            <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightColorSx}>
              {label}
            </LibIuhTypography>
            <LibIuhChip
              size="small"
              label={value ? "Đang bật" : "Đang tắt"}
              sx={{
                height: 20,
                fontSize: "0.7rem",
                fontWeight: 700,
                bgcolor: value ? alpha(LIB_IUH_LEGACY_COLORS["#10B981"], 0.15) : alpha(LIB_IUH_LEGACY_COLORS["#64748B"], 0.15),
                color: value ? LIB_IUH_LEGACY_COLORS["#059669"] : LIB_IUH_LEGACY_COLORS["#64748B"],
              }}
            />
          </LibIuhCenteredStack>
          {desc && (
            <LibIuhTypography variant="caption" sx={typographyCaptionColorMtSx}>
              {desc}
            </LibIuhTypography>
          )}
        </LibIuhBox>
        <LibIuhSwitch
          checked={value}
          onChange={(e) => onChange(entry.config_key, e.target.checked)}
          sx={switchAppearanceSx}
        />
      </LibIuhPaper>
    );
  }

  // 2. Bảng biểu phí theo bậc (EditableTable)
  if (Array.isArray(value) && typeof value[0] === "object") {
    return (
      <EditableTable
        label={label}
        description={desc}
        rows={value as Record<string, any>[]}
        onChange={(rows) => onChange(entry.config_key, rows)}
      />
    );
  }

  // 3. Mảng chuỗi (danh sách vai trò được thông báo notify_roles)
  if (Array.isArray(value)) {
    return (
      <LibIuhPaperPBorderRadius
        elevation={0}
      >
        <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightColorSx2}>
          {label}
        </LibIuhTypography>
        {desc && (
          <LibIuhTypography variant="caption" sx={typographyCaptionColorMbSx}>
            {desc}
          </LibIuhTypography>
        )}
        <LibIuhStack direction="row" spacing={1} sx={stackFlexWrapGapSx}>
          {(value as string[]).map((v, i) => (
            <LibIuhChip
              key={i}
              label={v === "admin" ? "Quản trị viên (admin)" : v === "staff" ? "Thủ thư (staff)" : v}
              size="medium"
              sx={{
                borderRadius: 2,
                fontWeight: 700,
                bgcolor: alpha(LIB_IUH_COLORS.primary, 0.08),
                color: LIB_IUH_COLORS.primary,
                border: "1px solid",
                borderColor: alpha(LIB_IUH_COLORS.primary, 0.2),
              }}
            />
          ))}
        </LibIuhStack>
      </LibIuhPaperPBorderRadius>
    );
  }

  // 4. Object phân loại mức hư hại (damage_fee_pct / damage_fee_fixed)
  if (value !== null && typeof value === "object") {
    const KEY_LABELS: Record<string, { label: string; desc: string; color: string }> = {
      minor: { label: "Hư nhẹ", desc: "Rách trang nhỏ, gấp bìa, bẩn nhẹ", color: LIB_IUH_LEGACY_COLORS["#F59E0B"] },
      major: { label: "Hư nặng", desc: "Mất trang, ướt nước, gãy bìa nghiêm trọng", color: LIB_IUH_LEGACY_COLORS["#EF4444"] },
      lost: { label: "Mất sách", desc: "Không thể thu hồi hoặc mất hoàn toàn", color: LIB_IUH_COLORS.primary },
    };

    const isPct = entry.config_key.includes("pct");

    return (
      <LibIuhPaperPBorderRadius
        elevation={0}
      >
        <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightColorSx2}>
          {label}
        </LibIuhTypography>
        {desc && (
          <LibIuhTypography variant="caption" sx={typographyCaptionColorMbSx2}>
            {desc}
          </LibIuhTypography>
        )}
        <LibIuhBox
          sx={boxLayoutSx}
        >
          {Object.entries(value as Record<string, any>).map(([k, v]) => {
            const meta = KEY_LABELS[k] || { label: k, desc: "", color: LIB_IUH_LEGACY_COLORS["#64748B"] };
            return (
              <LibIuhPaper
                key={k}
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: 1,
                  bgcolor: alpha(meta.color, 0.04),
                  border: "1px solid",
                  borderColor: alpha(meta.color, 0.2),
                }}
              >
                <LibIuhTypography variant="subtitle2" sx={{ fontWeight: 700, color: meta.color, mb: 0.5 }}>
                  {meta.label}
                </LibIuhTypography>
                <LibIuhTypography variant="caption" sx={typographyCaptionColorDisplaySx}>
                  {meta.desc}
                </LibIuhTypography>
                <LibIuhTextField
                  type="number"
                  size="small"
                  fullWidth
                  value={v ?? ""}
                  slotProps={{
                    input: {
                      endAdornment: (
                        <LibIuhInputAdornment position="end">
                          <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx}>
                            {isPct ? "%" : "VNĐ"}
                          </LibIuhTypography>
                        </LibIuhInputAdornment>
                      ),
                    },
                  }}
                  onChange={(e) => {
                    const raw = e.target.value;
                    onChange(entry.config_key, {
                      ...(value as Record<string, any>),
                      [k]: raw === "" ? 0 : Math.max(0, Number(raw)),
                    });
                  }}
                  sx={textFieldAppearanceSx}
                />
              </LibIuhPaper>
            );
          })}
        </LibIuhBox>
      </LibIuhPaperPBorderRadius>
    );
  }

  // 5. Trường Mật khẩu hoặc Trường nhập văn bản / số thông thường
  const isPassword = entry.config_key === "pass" || entry.config_key === "password" || entry.is_encrypted;

  return (
    <LibIuhPaperPBorderRadius
      elevation={0}
    >
      <LibIuhBox sx={boxMbSx}>
        <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightColorSx}>
          {label}
        </LibIuhTypography>
        {desc && (
          <LibIuhTypography variant="caption" sx={typographyCaptionColorDisplaySx2}>
            {desc}
          </LibIuhTypography>
        )}
      </LibIuhBox>

      <PasswordField
        value={value ?? ""}
        isPassword={isPassword}
        type={typeof entry.config_value === "number" ? "number" : "text"}
        unit={unit}
        onChange={(e) => {
          const raw = e.target.value;
          const originalIsNum = typeof entry.config_value === "number";
          onChange(entry.config_key, originalIsNum ? (raw === "" ? 0 : Number(raw)) : raw);
        }}
      />
    </LibIuhPaperPBorderRadius>
  );
}

/** Component nhập Password / Text có Adornment và nút sao chép / ẩn hiện */
function PasswordField({
  value,
  isPassword,
  type,
  unit,
  onChange,
}: {
  value: any;
  isPassword: boolean;
  type: string;
  unit: string | null;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  const [show, setShow] = useState(false);
  const { toast } = useToast();

  const handleCopy = () => {
    if (value && typeof value === "string") {
      navigator.clipboard.writeText(value);
      toast.success("Đã sao chép vào bộ nhớ đệm!");
    }
  };

  return (
    <LibIuhTextField
      fullWidth
      type={isPassword && !show ? "password" : type === "number" ? "number" : "text"}
      value={value}
      onChange={onChange}
      size="small"
      slotProps={{
        input: {
          endAdornment: (
            <LibIuhInputAdornment position="end">
              <LibIuhCenteredStack direction="row" spacing={0.5}>
                {unit && (
                  <LibIuhTypography
                    variant="caption"
                    sx={typographyCaptionFontWeightColorSx2}
                  >
                    {unit}
                  </LibIuhTypography>
                )}
                {isPassword && (
                  <>
                    <LibIuhIconButton size="small" onClick={() => setShow((s) => !s)} edge="end" title={show ? "Ẩn" : "Hiện"}>
                      {show ? <VisibilityOffOutlinedIcon fontSize="small" /> : <VisibilityOutlinedIcon fontSize="small" />}
                    </LibIuhIconButton>
                    {value && value !== "••••••••" && (
                      <LibIuhIconButton size="small" onClick={handleCopy} edge="end" title="Sao chép">
                        <ContentCopyOutlinedIcon fontSize="small" />
                      </LibIuhIconButton>
                    )}
                  </>
                )}
              </LibIuhCenteredStack>
            </LibIuhInputAdornment>
          ),
        },
      }}
      sx={textFieldAppearanceSx2}
    />
  );
}

/** Bảng biểu phí phạt theo bậc thang */
function EditableTable({
  label,
  description,
  rows,
  onChange,
}: {
  label: string;
  description?: string | null;
  rows: Record<string, any>[];
  onChange: (rows: Record<string, any>[]) => void;
}) {
  const theme = useTheme();

  const KEY_ORDER = ["from", "to", "amount", "bracket"];
  const keys = (rows.length > 0 ? Object.keys(rows[0]) : []).sort((a, b) => {
    const ia = KEY_ORDER.indexOf(a);
    const ib = KEY_ORDER.indexOf(b);
    if (ia === -1 && ib === -1) return 0;
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });

  const COLUMN_LABELS: Record<string, string> = {
    from: "Từ ngày",
    to: "Đến ngày (để trống = ∞)",
    amount: "Mức phạt",
    bracket: "Bậc phạt",
  };

  const updateCell = (rowIdx: number, colKey: string, val: any) => {
    const next = rows.map((r, i) => (i === rowIdx ? { ...r, [colKey]: val } : r));
    onChange(next);
  };

  const deleteRow = (rowIdx: number) => {
    onChange(rows.filter((_, i) => i !== rowIdx));
  };

  const addRow = () => {
    const lastRow = rows.length > 0 ? rows[rows.length - 1] : null;
    const nextFrom = lastRow && lastRow.to ? Number(lastRow.to) + 1 : rows.length * 7 + 1;
    const template: Record<string, any> = {
      from: nextFrom,
      to: null,
      amount: 50000,
    };
    onChange([...rows, template]);
  };

  return (
    <LibIuhPaperPBorderRadius
      elevation={0}
    >
      <LibIuhBox sx={boxMbSx2}>
        <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightColorSx}>
          {label}
        </LibIuhTypography>
        {description && (
          <LibIuhTypography variant="caption" sx={typographyCaptionColorDisplaySx2}>
            {description}
          </LibIuhTypography>
        )}
      </LibIuhBox>

      <LibIuhTableContainer component={LibIuhPaper} variant="outlined" sx={tableContainerOutlinedBorderRadiusOverflowSx}>
        <LibIuhTable size="small">
          <LibIuhTableHead>
            <LibIuhTableRow sx={{ bgcolor: alpha(LIB_IUH_COLORS.primary, 0.05) }}>
              <LibIuhTableCell sx={tableCellFontWeightWidthSx2}>Bậc</LibIuhTableCell>
              {keys.map((k) => (
                <LibIuhTableCell key={k} sx={typographySubtitle2FontWeightColorSx}>
                  {COLUMN_LABELS[k] || k}
                </LibIuhTableCell>
              ))}
              <LibIuhTableCell align="right" sx={tableCellFontWeightWidthSx}>
                Xóa
              </LibIuhTableCell>
            </LibIuhTableRow>
          </LibIuhTableHead>
          <LibIuhTableBody>
            {rows.map((row, ri) => (
              <LibIuhTableRow key={ri} hover sx={tableRowAppearanceSx}>
                <LibIuhTableCell sx={typographyCaptionFontWeightColorSx}>
                  #{ri + 1}
                </LibIuhTableCell>
                {keys.map((k) => (
                  <LibIuhTableCell key={k} sx={tableCellPyPxSx}>
                    <LibIuhTextField
                      size="small"
                      type="number"
                      value={row[k] ?? ""}
                      placeholder={k === "to" && row[k] == null ? "Vô cực (∞)" : undefined}
                      slotProps={{
                        input: {
                          endAdornment: (
                            <LibIuhInputAdornment position="end">
                              <LibIuhTypography variant="caption" sx={typographyCaptionFontWeightColorSx3}>
                                {k === "amount" ? "VNĐ" : "ngày"}
                              </LibIuhTypography>
                            </LibIuhInputAdornment>
                          ),
                        },
                      }}
                      onChange={(e) => updateCell(ri, k, e.target.value === "" ? null : Number(e.target.value))}
                      sx={textFieldAppearanceSx}
                    />
                  </LibIuhTableCell>
                ))}
                <LibIuhTableCell align="right" sx={tableCellPyPxSx}>
                  <LibIuhTooltip title="Xóa bậc phạt này">
                    <LibIuhIconButton size="small" color="error" onClick={() => deleteRow(ri)}>
                      <DeleteOutlineOutlinedIcon fontSize="small" />
                    </LibIuhIconButton>
                  </LibIuhTooltip>
                </LibIuhTableCell>
              </LibIuhTableRow>
            ))}
          </LibIuhTableBody>
        </LibIuhTable>
      </LibIuhTableContainer>

      <LibIuhButton variant="contained" color="primary" data-appearance="solid" size="small" startIcon={<AddOutlinedIcon />} onClick={addRow} sx={{
          mt: 2,
          borderRadius: 2,
          fontWeight: 700,
          color: LIB_IUH_COLORS.primary,
          "&:hover": { bgcolor: alpha(LIB_IUH_COLORS.primary, 0.08) },
        }}
      >Th?m m?i bậc phạt</LibIuhButton>
    </LibIuhPaperPBorderRadius>
  );
}

export default function SettingsPage() {
  const theme = useTheme();
  const { user, isLoading, isAuthenticated } = useAuth();
  const { can, canAccessPage, loading: permLoading } = usePermission();
  const router = useRouter();
  const { toast } = useToast();

  const canViewSettings = user?.role === "admin" || (canAccessPage("/settings") && can("settings", "read"));
  const canUpdateSettings = user?.role === "admin" || can("settings", "update");

  const [tab, setTab] = useState(0);
  const [settings, setSettings] = useState<Record<string, SystemConfigEntry[]> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [modified, setModified] = useState<Record<string, Record<string, any>>>({});
  const [searchQuery, setSearchQuery] = useState("");

  // Test Email state
  const [testEmailOpen, setTestEmailOpen] = useState(false);
  const [testEmail, setTestEmail] = useState("");
  const [testEmailSending, setTestEmailSending] = useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) router.push("/login");
  }, [isLoading, isAuthenticated, router]);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const data = await api.getAdminSettings();
      setSettings(data);
    } catch (err: any) {
      setError(err?.response?.data?.detail || "Không thể tải cài đặt hệ thống.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isLoading && !permLoading && isAuthenticated && canViewSettings) load();
  }, [load, isLoading, permLoading, isAuthenticated, canViewSettings]);

  const currentCategory = CATEGORIES[tab] as TabCategory | undefined;
  const rawEntries = currentCategory && settings ? settings[currentCategory] || [] : [];

  // Lọc theo từ khóa tìm kiếm (Search Filter)
  const entries = useMemo(() => {
    if (!searchQuery.trim()) return rawEntries;
    const q = searchQuery.toLowerCase().trim();
    return rawEntries.filter(
      (e) =>
        e.label.toLowerCase().includes(q) ||
        (e.description && e.description.toLowerCase().includes(q)) ||
        e.config_key.toLowerCase().includes(q)
    );
  }, [rawEntries, searchQuery]);

  const getCurrentValue = (entry: SystemConfigEntry) => {
    const cat = entry.category;
    const key = entry.config_key;
    if (modified[cat] && modified[cat][key] !== undefined) return modified[cat][key];
    return entry.config_value;
  };

  const handleFieldChange = (key: string, val: any) => {
    if (!currentCategory) return;
    setModified((prev) => ({
      ...prev,
      [currentCategory]: { ...(prev[currentCategory] || {}), [key]: val },
    }));
  };

  const hasChanges =
    currentCategory && modified[currentCategory] && Object.keys(modified[currentCategory]).length > 0;
  const currentModifiedCount =
    currentCategory && modified[currentCategory] ? Object.keys(modified[currentCategory]).length : 0;

  const handleSave = async () => {
    if (!currentCategory || !hasChanges) return;
    const values = modified[currentCategory]!;

    if (currentCategory === "borrow") {
      const readVal = (k: string) => {
        if (values[k] !== undefined) return Number(values[k]);
        const found = rawEntries.find((e) => e.config_key === k);
        return found ? Number(found.config_value) : undefined;
      };
      const warnTh = readVal("trust_warning_threshold");
      const goodTh = readVal("trust_good_threshold");
      if (warnTh !== undefined && goodTh !== undefined && (warnTh < 0 || goodTh > 100 || warnTh >= goodTh)) {
        toast.error("Ngưỡng Cần lưu ý phải nhỏ hơn ngưỡng Uy tín Tốt (trong khoảng 0–100).");
        return;
      }
      const resMax = readVal("trust_restricted_max_books");
      const warnMax = readVal("trust_warning_max_books");
      const totalMax = readVal("max_borrow_books");
      if (resMax !== undefined && warnMax !== undefined && resMax > warnMax) {
        toast.error("Hạn mức sách Cảnh báo cao không được lớn hơn mức Cần lưu ý.");
        return;
      }
      if (warnMax !== undefined && totalMax !== undefined && warnMax > totalMax) {
        toast.error("Hạn mức sách Cần lưu ý không được vượt quá Số sách mượn tối đa.");
        return;
      }
    }

    // Validation riêng cho bảng biểu phí
    if (currentCategory === "fine" && values.fine_brackets !== undefined) {
      const rows = values.fine_brackets as Array<Record<string, any>>;
      for (let i = 0; i < rows.length; i += 1) {
        const row = rows[i] || {};
        const from = row.from === "" || row.from == null ? null : Number(row.from);
        const to = row.to === "" || row.to == null ? null : Number(row.to);
        const amount = row.amount === "" || row.amount == null ? null : Number(row.amount);

        if (from == null || !Number.isFinite(from) || from < 1) {
          toast.error(`Bậc ${i + 1}: "Từ ngày" phải là số từ 1 trở lên.`);
          return;
        }
        if (amount == null || !Number.isFinite(amount) || amount < 0) {
          toast.error(`Bậc ${i + 1}: "Số tiền" phải là số từ 0 trở lên.`);
          return;
        }
        if (to !== null && (!Number.isFinite(to) || to < from)) {
          toast.error(`Bậc ${i + 1}: "Đến ngày" phải để trống (∞) hoặc từ ${from} trở lên.`);
          return;
        }
      }
    }

    try {
      setSaving(true);
      await api.updateAdminSettings(currentCategory, values);
      setModified((prev) => {
        const next = { ...prev };
        delete next[currentCategory];
        return next;
      });
      load();
      toast.success(`Đã lưu cấu hình danh mục "${CATEGORY_META[currentCategory].label}" thành công.`);
    } catch (err: any) {
      const msg = getErrorMessage(err) || "Lưu cài đặt thất bại.";
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    if (!currentCategory) return;
    setModified((prev) => {
      const next = { ...prev };
      delete next[currentCategory];
      return next;
    });
    toast.info("Đã hoàn tác các thay đổi chưa lưu trong danh mục này.");
  };

  const handleTestEmail = async () => {
    if (!testEmail || !settings?.smtp) return;
    const passEntry = settings.smtp.find((e) => e.config_key === "pass" || e.config_key === "password");
    const passValue = passEntry ? getCurrentValue(passEntry) : "";

    if (!passValue || /^•+$/.test(String(passValue))) {
      toast.error("Vui lòng nhập mật khẩu SMTP mới trước khi gửi email test.");
      return;
    }

    try {
      setTestEmailSending(true);
      const smtpConfig: Record<string, any> = {};
      settings.smtp.forEach((e) => {
        smtpConfig[e.config_key] = getCurrentValue(e);
      });
      const res = await api.testSmtpConfig({ to: testEmail, ...smtpConfig } as any);
      if (res.success) {
        toast.success("Gửi email test thành công!");
      } else {
        toast.error(res.message || "Gửi email test thất bại.");
      }
      setTestEmailOpen(false);
    } catch (err: any) {
      const msg = getErrorMessage(err) || "Gửi email test thất bại.";
      toast.error(msg);
    } finally {
      setTestEmailSending(false);
    }
  };

  const totalConfigs = settings ? Object.values(settings).reduce((sum, arr) => sum + arr.length, 0) : 0;
  const totalChangedCount = Object.values(modified).reduce((sum, m) => sum + Object.keys(m).length, 0);

  if (isLoading || permLoading) {
    return (
      <LibIuhStack sx={stackMinHeightAlignItemsSx}>
        <LibIuhCircularProgress size={32} sx={circularProgressColorSx} />
      </LibIuhStack>
    );
  }

  if (!isAuthenticated) return null;

  if (!canViewSettings) {
    return (
      <LibIuhStack spacing={3} sx={stackPbMaxWidthSx}>
        <LibIuhPaperBorderRadiusP
          elevation={0}
        >
          <LibIuhBox
            sx={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              bgcolor: alpha(LIB_IUH_COLORS.primary, 0.08),
              color: LIB_IUH_COLORS.primary,
              display: "grid",
              placeItems: "center",
              mx: "auto",
              mb: 2,
            }}
          >
            <ShieldOutlinedIcon sx={shieldOutlinedIconFontSizeSx} />
          </LibIuhBox>
          <LibIuhTypography variant="h5" sx={typographyH5FontWeightColorSx}>
            Giới hạn quyền quản trị
          </LibIuhTypography>
          <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2MaxWidthMxSx}>
            Chức năng cấu hình hệ thống chỉ dành riêng cho tài khoản Quản trị viên (Admin). Vui lòng liên hệ bộ phận kỹ thuật IUH để được cấp quyền.
          </LibIuhTypography>
          <LibIuhButton
            variant="contained"
            onClick={() => router.push("/dashboard")}
            sx={{
              borderRadius: 2,
              fontWeight: 700,
              background: `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_LEGACY_COLORS["#A00000"]} 100%)`,
            }}
          >
            Quay lại Bảng điều khiển
          </LibIuhButton>
        </LibIuhPaperBorderRadiusP>
      </LibIuhStack>
    );
  }

  const currentMeta = currentCategory ? CATEGORY_META[currentCategory] : null;

  return (
    <LibIuhStack spacing={3} sx={stackMaxWidthMxSx}>
      {/* 1. Header chuẩn nhận diện IUH */}
      <LibIuhBox sx={staggerSx(0)}>
        <LibIuhPageHeader
          title="Cấu hình hệ thống"
          subtitle="Quản lý chính sách mượn trả, biểu phí phạt, máy chủ email thông báo và các tác vụ nền tự động."
          icon={SettingsOutlinedIcon}
          actions={
            <LibIuhStack direction="row" spacing={1} sx={stackFlexWrapGapSx2}>
              <LibIuhChip
                icon={<TuneOutlinedIcon sx={tuneOutlinedIconFontSizeSx} />}
                label={`${totalConfigs} tham số`}
                size="small"
                sx={{
                  bgcolor: alpha(LIB_IUH_COLORS.text, 0.08),
                  color: LIB_IUH_COLORS.text,
                  fontWeight: 700,
                  borderRadius: "8px",
                }}
              />
              <LibIuhChip
                label={`${CATEGORIES.length} nhóm nghiệp vụ`}
                size="small"
                variant="outlined"
                sx={chipOutlinedBorderRadiusFontWeightSx}
              />
              {totalChangedCount > 0 && (
                <LibIuhChip
                  icon={<WarningAmberOutlinedIcon sx={tuneOutlinedIconFontSizeSx} />}
                  label={`${totalChangedCount} thay đổi chưa lưu`}
                  size="small"
                  sx={{
                    bgcolor: alpha(LIB_IUH_LEGACY_COLORS["#DC2626"], 0.12),
                    color: LIB_IUH_LEGACY_COLORS["#DC2626"],
                    fontWeight: 700,
                    borderRadius: "8px",
                  }}
                />
              )}
              <LibIuhIconButton
                onClick={load}
                size="small"
                title="Làm mới cài đặt"
                sx={iconButtonBorderBorderColorSx}
              >
                <RefreshOutlinedIcon fontSize="small" />
              </LibIuhIconButton>
            </LibIuhStack>
          }
        />
      </LibIuhBox>
<LibIuhPageBody>

      {/* Thông báo chế độ chỉ xem nếu thiếu quyền settings:update */}
      {!canUpdateSettings && (
        <LibIuhAlert severity="info" sx={alertBorderRadiusSx}>
          Bạn đang ở chế độ chỉ xem. Cần quyền cập nhật (settings:update) để chỉnh sửa hoặc lưu cấu hình.
        </LibIuhAlert>
      )}

      {/* Thông báo lỗi nếu có */}
      {error && (
        <LibIuhAlert
          severity="error"
          sx={alertBorderRadiusSx}
          action={
            <LibIuhButton size="small" onClick={load}>
              Thử lại
            </LibIuhButton>
          }
        >
          {error}
        </LibIuhAlert>
      )}

      {/* 2. Thanh Tabs Danh mục hiện đại */}
      <LibIuhPaper
        elevation={0}
        sx={paperBorderRadiusBorderSx}
      >
        <LibIuhBox sx={boxLayoutSx2}>
          <LibIuhTabs
            value={tab}
            onChange={(_, v) => {
              setTab(v);
              setSearchQuery("");
            }}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              minHeight: 52,
              "& .MuiTab-root": {
                textTransform: "none",
                fontWeight: 600,
                fontSize: "0.9rem",
                minHeight: 52,
                py: 1,
                px: 2,
                borderRadius: "10px 10px 0 0",
                transition: "all 0.2s",
                "&.Mui-selected": {
                  color: currentMeta?.color || "primary.main",
                },
              },
              "& .MuiTabs-indicator": {
                height: 3,
                borderRadius: "3px 3px 0 0",
                bgcolor: currentMeta?.color || "primary.main",
              },
            }}
          >
            {CATEGORIES.map((cat) => {
              const meta = CATEGORY_META[cat];
              const catMod = modified[cat] ? Object.keys(modified[cat]).length : 0;

              return (
                <LibIuhTab
                  key={cat}
                  icon={<LibIuhBox sx={boxFontSizeDisplaySx}>{meta.icon}</LibIuhBox>}
                  iconPosition="start"
                  label={
                    <LibIuhCenteredStack direction="row" spacing={0.8}>
                      <span>{meta.label}</span>
                      {catMod > 0 && (
                        <LibIuhChip
                          label={catMod}
                          size="small"
                          sx={{
                            height: 18,
                            minWidth: 18,
                            fontSize: "0.65rem",
                            fontWeight: 700,
                            borderRadius: "9px",
                            color: LIB_IUH_LEGACY_COLORS["#FFF"],
                            bgcolor: meta.color,
                          }}
                        />
                      )}
                    </LibIuhCenteredStack>
                  }
                />
              );
            })}
          </LibIuhTabs>

          {/* Ô tìm kiếm nhanh cấu hình */}
          <LibIuhTextField
            size="small"
            placeholder="Tìm kiếm tham số..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <LibIuhInputAdornment position="start">
                    <SearchOutlinedIcon fontSize="small" sx={searchOutlinedIconColorSx} />
                  </LibIuhInputAdornment>
                ),
                endAdornment: searchQuery ? (
                  <LibIuhInputAdornment position="end">
                    <LibIuhIconButton size="small" onClick={() => setSearchQuery("")}>
                      <CloseIcon fontSize="small" />
                    </LibIuhIconButton>
                  </LibIuhInputAdornment>
                ) : null,
              },
            }}
            sx={{
              maxWidth: 260,
              mb: 1.5,
              "& .MuiOutlinedInput-root": {
                borderRadius: 1,
                bgcolor: alpha(theme.palette.background.default, 0.7),
              },
            }}
          />
        </LibIuhBox>

        {/* Thanh ruy băng nhận diện màu sắc theo từng danh mục */}
        <LibIuhBox sx={{ height: 4, background: currentMeta?.gradient }} />
      </LibIuhPaper>

      {/* 3. Banner tóm tắt danh mục đang chọn */}
      {currentMeta && (
        <LibIuhPaper
          elevation={0}
          sx={{
            p: 2.5,
            px: 3,
            borderRadius: 1,
            border: "1px solid",
            borderColor: alpha(currentMeta.color, 0.2),
            background: `linear-gradient(135deg, ${alpha(currentMeta.color, 0.04)} 0%, ${alpha(LIB_IUH_COLORS.text, 0.02)} 100%)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <LibIuhCenteredStack direction="row" spacing={2}>
            <LibIuhBox
              sx={{
                width: 44,
                height: 44,
                borderRadius: 1,
                bgcolor: alpha(currentMeta.color, 0.12),
                color: currentMeta.color,
                display: "grid",
                placeItems: "center",
              }}
            >
              {currentMeta.icon}
            </LibIuhBox>
            <LibIuhBox>
              <LibIuhTypography variant="subtitle1" sx={typographySubtitle1FontWeightColorSx}>
                {currentMeta.label}
              </LibIuhTypography>
              <LibIuhTypography variant="caption" sx={searchOutlinedIconColorSx}>
                {currentMeta.sublabel} • Hiển thị {entries.length} / {rawEntries.length} tham số
              </LibIuhTypography>
            </LibIuhBox>
          </LibIuhCenteredStack>

          <LibIuhCenteredStack direction="row" spacing={1.5}>
            {currentCategory === "smtp" && canUpdateSettings && (
              <LibIuhButton
                variant="outlined"
                size="small"
                startIcon={<EmailOutlinedIcon />}
                onClick={() => {
                  setTestEmail(user?.email || "admin@iuh.edu.vn");
                  setTestEmailOpen(true);
                }}
                sx={{
                  borderRadius: 2,
                  fontWeight: 700,
                  borderColor: currentMeta.color,
                  color: currentMeta.color,
                  "&:hover": { borderColor: currentMeta.color, bgcolor: alpha(currentMeta.color, 0.05) },
                }}
              >
                Gửi email test
              </LibIuhButton>
            )}

            {canUpdateSettings && (
              <>
                <LibIuhButton
                  variant="outlined"
                  size="small"
                  startIcon={<RestartAltOutlinedIcon />}
                  disabled={!hasChanges}
                  onClick={handleReset}
                >
                  Hoàn tác
                </LibIuhButton>

                <LibIuhButton
                  variant="contained"
                  size="small"
                  startIcon={saving ? <LibIuhCircularProgress size={16} sx={circularProgressColorSx2} /> : <SaveOutlinedIcon />}
                  disabled={!hasChanges || saving}
                  onClick={handleSave}
                  sx={{
                    borderRadius: 2,
                    fontWeight: 700,
                    background: currentMeta.gradient,
                boxShadow: `0 4px 14px ${alpha(currentMeta.color, 0.3)}`,
                "&:hover": { opacity: 0.9 },
                "&.Mui-disabled": { bgcolor: "action.disabledBackground" },
              }}
            >
              {saving ? "Đang lưu..." : `Lưu thay đổi (${currentModifiedCount})`}
            </LibIuhButton>
              </>
            )}
          </LibIuhCenteredStack>
        </LibIuhPaper>
      )}

      {/* 4. Nội dung Cấu hình */}
      {loading ? (
        <LibIuhPaper elevation={0} sx={paperBorderRadiusPSx2}>
          <LibIuhStack spacing={3}>
            {[1, 2, 3, 4].map((i) => (
              <LibIuhBox key={i}>
                <LibIuhSkeleton variant="text" width="25%" height={24} />
                <LibIuhSkeleton variant="rounded" height={48} sx={skeletonRoundedBorderRadiusMtSx} />
              </LibIuhBox>
            ))}
          </LibIuhStack>
        </LibIuhPaper>
      ) : entries.length === 0 ? (
        <LibIuhPaperBorderRadiusP
          elevation={0}
        >
          <LibIuhBox
            sx={boxWidthHeightSx}
          >
            <SearchOffOutlinedIcon fontSize="large" />
          </LibIuhBox>
          <LibIuhTypography variant="h6" sx={typographyH6FontWeightColorSx}>
            {searchQuery ? "Không tìm thấy tham số phù hợp" : "Chưa có cấu hình cho danh mục này"}
          </LibIuhTypography>
          <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2MaxWidthMxSx2}>
            {searchQuery
              ? `Không có tham số nào khớp với từ khóa "${searchQuery}". Hãy thử tìm kiếm từ khóa khác.`
              : `Hiện chưa có tham số nào được đăng ký trong danh mục "${currentMeta?.label}".`}
          </LibIuhTypography>
          {searchQuery ? (
            <LibIuhButton variant="outlined" onClick={() => setSearchQuery("")}>
              Xóa bộ lọc tìm kiếm
            </LibIuhButton>
          ) : (
            <LibIuhButton variant="outlined" onClick={load}>
              Tải lại danh sách
            </LibIuhButton>
          )}
        </LibIuhPaperBorderRadiusP>
      ) : (
        <LibIuhStack spacing={2.5} sx={staggerSx(1)}>
          {/* Cảnh báo logic mượn sách nếu có */}
          {currentCategory === "borrow" &&
            (() => {
              const findVal = (key: string) => {
                const e = rawEntries.find((x) => x.config_key === key);
                return e ? getCurrentValue(e) : undefined;
              };
              const total = Number(findVal("max_borrow_books"));
              const perSlip = Number(findVal("max_borrow_books_per_slip"));

              if (Number.isFinite(total) && Number.isFinite(perSlip) && perSlip > total) {
                return (
                  <LibIuhAlert
                    severity="warning"
                    icon={<WarningAmberOutlinedIcon />}
                    sx={alertBorderRadiusSx}
                  >
                    Số sách tối đa mỗi phiếu ({perSlip} cuốn) đang lớn hơn tổng số sách được mượn cùng lúc ({total} cuốn).
                    Vui lòng điều chỉnh để mỗi phiếu ≤ {total} cuốn nhằm đảm bảo tính logic khi phát hành phiếu mượn.
                  </LibIuhAlert>
                );
              }
              return null;
            })()}

          {/* Render danh sách các trường cấu hình */}
          {entries.map((entry) => (
            <LibIuhBox key={entry.id}>
              {renderField(entry, getCurrentValue(entry), handleFieldChange)}
            </LibIuhBox>
          ))}
        </LibIuhStack>
      )}

      {/* 5. Thanh Thao tác Nổi (Sticky Floating Action Bar khi có thay đổi chưa lưu) */}
      {hasChanges && canUpdateSettings && (
        <LibIuhPaper
          elevation={6}
          sx={paperLayoutSx}
        >
          <LibIuhCenteredStack direction="row" spacing={1}>
            <LibIuhBox
              sx={boxWidthHeightSx2}
            />
            <LibIuhBoldText variant="body2">
              Bạn có <strong>{currentModifiedCount}</strong> thay đổi chưa lưu trong &ldquo;{currentMeta?.label}&rdquo;
            </LibIuhBoldText>
          </LibIuhCenteredStack>

          <LibIuhDivider orientation="vertical" flexItem sx={dividerBorderColorSx} />

          <LibIuhStack direction="row" spacing={1}>
            <LibIuhButton
              variant="text"
              size="small"
              onClick={handleReset}
              sx={buttonTextColorFontWeightSx}
            >
              Hủy bỏ
            </LibIuhButton>
            <LibIuhButton
              variant="contained"
              size="small"
              startIcon={saving ? <LibIuhCircularProgress size={14} sx={circularProgressColorSx2} /> : <SaveOutlinedIcon />}
              disabled={saving}
              onClick={handleSave}
              sx={buttonContainedBorderRadiusFontWeightSx}
            >
              {saving ? "Đang lưu..." : "Lưu ngay"}
            </LibIuhButton>
          </LibIuhStack>
        </LibIuhPaper>
      )}

      {/* 6. Dialog Gửi Email Test */}
      <LibIuhDialog
        open={testEmailOpen}
        onClose={() => setTestEmailOpen(false)}
        maxWidth="xs"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: 3.5,
              p: 1,
              border: "1px solid",
              borderColor: "divider",
            },
          },
        }}
      >
        <LibIuhDialogTitle sx={dialogTitleLayoutSx}>
          <LibIuhCenteredStack direction="row" spacing={1.5}>
            <LibIuhBox
              sx={{
                p: 1,
                borderRadius: 2,
                bgcolor: alpha(LIB_IUH_COLORS.text, 0.08),
                color: LIB_IUH_COLORS.text,
                display: "flex",
              }}
            >
              <EmailOutlinedIcon />
            </LibIuhBox>
            <LibIuhBox>
              <LibIuhBoldText variant="subtitle1">
                Gửi email kiểm tra SMTP
              </LibIuhBoldText>
              <LibIuhTypography variant="caption" color="text.secondary">
                Xác thực kết nối máy chủ gửi thư
              </LibIuhTypography>
            </LibIuhBox>
          </LibIuhCenteredStack>
          <LibIuhIconButton size="small" onClick={() => setTestEmailOpen(false)}>
            <CloseIcon fontSize="small" />
          </LibIuhIconButton>
        </LibIuhDialogTitle>

        <LibIuhDialogContent sx={dialogContentPtSx}>
          <LibIuhTypography variant="body2" sx={typographyBody2ColorMbSx}>
            Hệ thống sẽ gửi một thông điệp test chứa mã kiểm tra tới địa chỉ hộp thư bên dưới để xác nhận cổng kết nối và chứng chỉ TLS.
          </LibIuhTypography>

          <LibIuhTextField
            autoFocus
            fullWidth
            label="Địa chỉ email nhận test"
            type="email"
            value={testEmail}
            onChange={(e) => setTestEmail(e.target.value)}
            placeholder="vd: thuthu@iuh.edu.vn"
            sx={textFieldMbSx}
          />

          {user?.email && user.email !== testEmail && (
            <LibIuhButton
              size="small"
              variant="text"
              onClick={() => setTestEmail(user.email)}
              sx={buttonTextFontSizeFontWeightSx}
            >
              Điền nhanh email của tôi ({user.email})
            </LibIuhButton>
          )}
        </LibIuhDialogContent>

        <LibIuhDialogActions sx={dialogActionsPPtSx}>
          <LibIuhButton
            onClick={() => setTestEmailOpen(false)}
          >
            Hủy
          </LibIuhButton>
          <LibIuhButton
            variant="contained"
            disabled={!testEmail || testEmailSending}
            onClick={handleTestEmail}
            startIcon={testEmailSending ? <LibIuhCircularProgress size={16} sx={circularProgressColorSx2} /> : <SendOutlinedIcon />}
            sx={{
              borderRadius: 2,
              fontWeight: 700,
              background: `linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_LEGACY_COLORS["#1E3A8A"]} 100%)`,
              boxShadow: "0 4px 14px rgba(10, 37, 64, 0.25)",
            }}
          >
            {testEmailSending ? "Đang gửi email..." : "Gửi thư test"}
          </LibIuhButton>
        </LibIuhDialogActions>
      </LibIuhDialog>
    </LibIuhPageBody>
</LibIuhStack>
  );
}
