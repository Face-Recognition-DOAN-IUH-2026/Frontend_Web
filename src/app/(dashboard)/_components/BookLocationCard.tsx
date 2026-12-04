"use client";



import { LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhBox, LibIuhButton, LibIuhCard, LibIuhCardContent, LibIuhChip, LibIuhDialog, LibIuhDialogContent, LibIuhDialogTitle, LibIuhIconButton, LibIuhTypography, LibIuhBoldText, LibIuhInlineRow } from "@/shared/primitives";
import { useState } from "react";

import CloseIcon from "@mui/icons-material/Close";
import LocationOnIcon from "@mui/icons-material/LocationOnOutlined";
import MapIcon from "@mui/icons-material/MapOutlined";
import ViewInArIcon from "@mui/icons-material/ViewInArOutlined";
import dynamic from "next/dynamic";
import type { BookCardData } from "./BookCard";

const dialogTitleLayoutSx2 = { m: 0, p: 2, display: "flex", justifyContent: "space-between", alignItems: "center", bgcolor: LIB_IUH_LEGACY_COLORS["#0F172A"], color: "white" } as const;

const cardMaxWidthBorderSx = {
  maxWidth: 360,
  border: "1px solid",
  borderColor: "divider",
  borderRadius: 2,
  overflow: "hidden",
  my: 1,
} as const;
const cardContentPSx = { p: 2 } as const;
const typographyH6FontWeightMbSx = { fontWeight: 600, mb: 0.5 } as const;
const typographyBody2MbSx = { mb: 1 } as const;
const boxDisplayFlexWrapSx = { display: "flex", flexWrap: "wrap", gap: 0.5, mb: 1 } as const;
const boxLayoutSx = {
  display: "flex",
  alignItems: "center",
  gap: 0.5,
  mt: 1,
  p: 1,
  bgcolor: "action.hover",
  borderRadius: 1,
} as const;
const chipOutlinedMlSx = { ml: "auto" } as const;
const buttonOutlinedMtSx = { mt: 1.5 } as const;
const dialogTitleLayoutSx = { display: "flex", alignItems: "center", justifyContent: "space-between" } as const;
const boxPTextAlignSx = {
  p: 4,
  textAlign: "center",
  color: "text.secondary",
} as const;
const mapIconFontSizeMbSx = { fontSize: 48, mb: 1, opacity: 0.4 } as const;
const iconButtonColorSx = { color: "white" } as const;
const dialogContentPOverflowSx = { p: 0, overflow: "hidden" } as const;

const LibIuhVRViewer = dynamic(
  () => import("@/shared/LibIuhVRViewer"),
  { ssr: false }
);

interface BookLocationCardProps {
  data: BookCardData & { shelf_location?: string };
}

export default function BookLocationCard({ data }: BookLocationCardProps) {
  const [mapOpen, setMapOpen] = useState(false);
  const [vrOpen, setVrOpen] = useState(false);

  const floorMatch = data.shelf_location?.match(/^([A-Za-z]+\d+)/);
  const floorLabel = floorMatch ? `Tầng ${floorMatch[1]}` : null;

  return (
    <>
      <LibIuhCard
        sx={cardMaxWidthBorderSx}
      >
        <LibIuhCardContent sx={cardContentPSx}>
          <LibIuhTypography variant="h6" component="h3" sx={typographyH6FontWeightMbSx}>
            {data.title}
          </LibIuhTypography>

          {data.author && (
            <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2MbSx}>
              Tác giả: {data.author}
            </LibIuhTypography>
          )}

          <LibIuhBox sx={boxDisplayFlexWrapSx}>
            {data.isbn && (
              <LibIuhChip label={`ISBN: ${data.isbn}`} size="small" variant="outlined" />
            )}
            {data.categories && (
              <LibIuhChip label={data.categories} size="small" color="primary" variant="outlined" />
            )}
            {data.source && (
              <LibIuhChip
                label={data.source === "database" ? "Trong thư viện" : "Google Books"}
                size="small"
                color={data.source === "database" ? "success" : "info"}
              />
            )}
          </LibIuhBox>

          {data.shelf_location && (
            <LibIuhBox
              sx={boxLayoutSx}
            >
              <LocationOnIcon fontSize="small" color="primary" />
              <LibIuhTypography variant="body2" color="text.secondary">
                Vị trí: <strong>{data.shelf_location}</strong>
              </LibIuhTypography>
              {floorLabel && (
                <LibIuhChip label={floorLabel} size="small" variant="outlined" sx={chipOutlinedMlSx} />
              )}
            </LibIuhBox>
          )}

          <LibIuhButton
            variant="outlined"
            size="small"
            startIcon={<MapIcon />}
            onClick={() => setMapOpen(true)}
            fullWidth
            sx={buttonOutlinedMtSx}
            disabled={!floorLabel}
          >
            Xem trên bản đồ
          </LibIuhButton>
          {data.shelf_location ? (
            <LibIuhButton
              variant="contained"
              size="small"
              startIcon={<ViewInArIcon />}
              onClick={() => setVrOpen(true)}
              fullWidth
              sx={{ mt: 1, background: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#10B981"]} 0%, ${LIB_IUH_LEGACY_COLORS["#059669"]} 100%)`, "&:hover": { background: `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#059669"]} 0%, ${LIB_IUH_LEGACY_COLORS["#047857"]} 100%)` } }}
            >
              Chỉ đường 3D
            </LibIuhButton>
          ) : null}
        </LibIuhCardContent>
      </LibIuhCard>

      <LibIuhDialog
        open={mapOpen}
        onClose={() => setMapOpen(false)}
        maxWidth="md"
        fullWidth
        slotProps={{ paper: { sx: { borderRadius: 2 } } }}
      >
        <>
          <LibIuhDialogTitle sx={dialogTitleLayoutSx}>
            <LibIuhInlineRow>
              <MapIcon color="primary" />
              <LibIuhBoldText variant="h6">
                {data.title} — {floorLabel || "Bản đồ thư viện"}
              </LibIuhBoldText>
            </LibIuhInlineRow>
            <LibIuhIconButton onClick={() => setMapOpen(false)} size="small">
              <CloseIcon />
            </LibIuhIconButton>
          </LibIuhDialogTitle>
          <LibIuhDialogContent>
            <LibIuhBox
              sx={boxPTextAlignSx}
            >
              <MapIcon sx={mapIconFontSizeMbSx} />
              <LibIuhTypography variant="body1" sx={typographyBody2MbSx}>
                Bản đồ tầng đang được tải
              </LibIuhTypography>
              <LibIuhTypography variant="body2">
                Sách nằm tại vị trí <strong>{data.shelf_location}</strong>
                {floorLabel ? ` (${floorLabel})` : ""}
              </LibIuhTypography>
            </LibIuhBox>
          </LibIuhDialogContent>
        </>
      </LibIuhDialog>

      <LibIuhDialog open={vrOpen} onClose={() => setVrOpen(false)} maxWidth="lg" fullWidth fullScreen>
        <LibIuhDialogTitle sx={dialogTitleLayoutSx2}>
          <LibIuhTypography variant="h6">Chỉ đường đến kệ — {data.shelf_location}</LibIuhTypography>
          <LibIuhIconButton onClick={() => setVrOpen(false)} sx={iconButtonColorSx}>
            <CloseIcon />
          </LibIuhIconButton>
        </LibIuhDialogTitle>
        <LibIuhDialogContent dividers sx={dialogContentPOverflowSx}>
          {vrOpen ? <LibIuhVRViewer /> : null}
        </LibIuhDialogContent>
      </LibIuhDialog>
    </>
  );
}
