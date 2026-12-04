"use client";



import { LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhChip, LibIuhPaper, LibIuhStack, LibIuhTypography, LibIuhCenteredStack, LibIuhStartAlignedStack, LibIuhFlexibleBox, LibIuhSpacedStack } from "@/shared/primitives";
import Link from "next/link";
import { useTheme } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleIcon from "@mui/icons-material/CheckCircleOutlined";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutlineOutlined";
import CameraIcon from "@mui/icons-material/PhotoCameraOutlined";
import VideocamIcon from "@mui/icons-material/VideocamOutlined";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import type { CameraStatus } from "@/lib/types";

const videocamIconFontSizeColorSx = { fontSize: 22, color: LIB_IUH_LEGACY_COLORS["#FFF"] } as const;
const boxPositionBottomSx = {
  position: "absolute",
  bottom: -2,
  right: -2,
  width: 12,
  height: 12,
  borderRadius: "50%",
  bgcolor: LIB_IUH_LEGACY_COLORS["#10B981"],
  border: "2px solid",
  borderColor: "background.paper",
  "&::after": {
    content: '""',
    position: "absolute",
    top: -2,
    left: -2,
    width: "100%",
    height: "100%",
    borderRadius: "50%",
    animation: "pulseRing 2s infinite ease-out",
    border: "2px solid #10b981",
  },
  "@keyframes pulseRing": {
    "0%": { transform: "scale(0.8)", opacity: 1 },
    "100%": { transform: "scale(2.4)", opacity: 0 },
  },
} as const;

const chipFontWeightFontSizeSx = { fontWeight: 700, fontSize: "0.75rem" } as const;
const cameraIconFontSizeColorSx = { fontSize: 40, color: "text.disabled" } as const;
const stackPtSx = { pt: 0.5 } as const;
const boxPositionSx = { position: "relative" } as const;
const typographyBody2FontWeightColorSx = { fontWeight: 700, color: "text.primary" } as const;
const checkCircleIconFontSizeSx = { fontSize: "12px !important" } as const;
const typographyCaptionDisplayMtSx = { display: "block", mt: 0.5, fontSize: "0.72rem" } as const;

interface CameraStatusGridProps {
  cameras: CameraStatus[];
  loading: boolean;
}

function cameraLabel(id: string) {
  if (id === "entry_gate") return "Cổng vào chính";
  if (id === "exit_gate") return "Cổng ra chính";
  if (id === "kiosk") return "Kiosk Tự phục vụ";
  return id;
}

function cameraRoleDescription(id: string) {
  if (id === "entry_gate") return "Nhận diện khuôn mặt & Check-in";
  if (id === "exit_gate") return "Nhận diện khuôn mặt & Check-out";
  if (id === "kiosk") return "Xác thực mượn/trả tự động";
  return "Camera giám sát";
}

export default function CameraStatusGrid({ cameras, loading }: CameraStatusGridProps) {
  const theme = useTheme();
  const onlineCount = cameras.filter((c) => c.connected && c.running).length;

  return (
    <LibIuhDashboardCard
      title="Hệ thống Camera"
      subtitle={`${onlineCount}/${cameras.length} thiết bị đang hoạt động`}
      actions={
        <LibIuhCenteredStack direction="row" spacing={1}>
          <LibIuhChip
            label={`${onlineCount}/${cameras.length} Online`}
            size="small"
            color={onlineCount === cameras.length && cameras.length > 0 ? "success" : "warning"}
            sx={chipFontWeightFontSizeSx}
          />
          <LibIuhButton component={Link} href="/gate" endIcon={<ArrowForwardIcon />} size="small">
            Cổng Kiosk
          </LibIuhButton>
        </LibIuhCenteredStack>
      }
    >
      {cameras.length === 0 ? (
        <LibIuhEmptyState
          icon={<CameraIcon sx={cameraIconFontSizeColorSx} />}
          title="Không tìm thấy camera nào"
        />
      ) : (
        <LibIuhStack spacing={1.5} sx={stackPtSx}>
          {cameras.map((cam) => {
            const isOnline = cam.connected && cam.running;
            return (
              <LibIuhPaper
                key={cam.camera_id}
                variant="outlined"
                sx={{
                  p: 2,
                  borderRadius: 1,
                  position: "relative",
                  overflow: "hidden",
                  transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                  bgcolor: theme.palette.mode === "dark" ? "rgba(30, 41, 59, 0.5)" : "rgba(248, 250, 252, 0.8)",
                  borderColor: isOnline
                    ? theme.palette.mode === "dark"
                      ? "rgba(16, 185, 129, 0.3)"
                      : "rgba(16, 185, 129, 0.4)"
                    : "rgba(239, 68, 68, 0.3)",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: isOnline
                      ? "0 8px 20px -4px rgba(16, 185, 129, 0.15)"
                      : "0 8px 20px -4px rgba(239, 68, 68, 0.15)",
                  },
                }}
              >
                <LibIuhStartAlignedStack direction="row" spacing={1.5}>
                  <LibIuhBox sx={boxPositionSx}>
                    <LibIuhAvatar
                      sx={{
                        background: isOnline
                          ? `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#10B981"]} 0%, ${LIB_IUH_LEGACY_COLORS["#047857"]} 100%)`
                          : `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#EF4444"]} 0%, ${LIB_IUH_LEGACY_COLORS["#B91C1C"]} 100%)`,
                        width: 42,
                        height: 42,
                        borderRadius: 2,
                        boxShadow: isOnline
                          ? "0 4px 12px rgba(16, 185, 129, 0.35)"
                          : "0 4px 12px rgba(239, 68, 68, 0.35)",
                      }}
                    >
                      <VideocamIcon sx={videocamIconFontSizeColorSx} />
                    </LibIuhAvatar>
                    {isOnline && (
                      <LibIuhBox
                        sx={boxPositionBottomSx}
                      />
                    )}
                  </LibIuhBox>

                  <LibIuhFlexibleBox>
                    <LibIuhSpacedStack direction="row">
                      <LibIuhTypography variant="body2" sx={typographyBody2FontWeightColorSx} noWrap>
                        {cameraLabel(cam.camera_id)}
                      </LibIuhTypography>
                      <LibIuhChip
                        size="small"
                        icon={isOnline ? <CheckCircleIcon sx={checkCircleIconFontSizeSx} /> : <ErrorOutlineIcon sx={checkCircleIconFontSizeSx} />}
                        label={isOnline ? "Trực tiếp" : "Mất kết nối"}
                        sx={{
                          height: 20,
                          fontSize: "0.68rem",
                          fontWeight: 700,
                          bgcolor: isOnline ? "rgba(16, 185, 129, 0.12)" : "rgba(239, 68, 68, 0.12)",
                          color: isOnline ? LIB_IUH_LEGACY_COLORS["#059669"] : LIB_IUH_LEGACY_COLORS["#DC2626"],
                          border: "1px solid",
                          borderColor: isOnline ? "rgba(16, 185, 129, 0.25)" : "rgba(239, 68, 68, 0.25)",
                        }}
                      />
                    </LibIuhSpacedStack>
                    <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionDisplayMtSx}>
                      {cameraRoleDescription(cam.camera_id)}
                    </LibIuhTypography>
                  </LibIuhFlexibleBox>
                </LibIuhStartAlignedStack>
              </LibIuhPaper>
            );
          })}
        </LibIuhStack>
      )}
    </LibIuhDashboardCard>
  );
}

