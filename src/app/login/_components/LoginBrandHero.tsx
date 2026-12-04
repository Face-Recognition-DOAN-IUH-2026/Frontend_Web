"use client";




import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhBox, LibIuhTypography } from "@/shared/primitives";
import AutoStoriesOutlinedIcon from "@mui/icons-material/AutoStoriesOutlined";
import FaceRetouchingNaturalOutlinedIcon from "@mui/icons-material/FaceRetouchingNaturalOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";

const boxDisplayFlexDirectionSx = {
  display: { xs: "none", md: "flex" },
  flexDirection: "column",
  justifyContent: "space-between",
  p: { md: 5, lg: 6 },
  background: LIB_IUH_COLORS.primary,
  position: "relative",
  overflow: "hidden",
} as const;
const boxColorSx = { color: LIB_IUH_LEGACY_COLORS["#FCD34D"] } as const;
const boxWidthHeightSx = {
  width: 32,
  height: 32,
  borderRadius: 1.5,
  bgcolor: "rgba(255,255,255,0.12)",
  display: "grid",
  placeItems: "center",
  color: LIB_IUH_LEGACY_COLORS["#FCD34D"],
  flexShrink: 0,
} as const;

const faceRetouchingNaturalOutlinedIconFontSizeSx = { fontSize: 18 } as const;
const boxPositionInsetSx = { position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" } as const;
const boxPositionTopSx = { position: "absolute", top: -80, right: -80, width: 320, height: 320, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.08)" } as const;
const boxPositionTopSx2 = { position: "absolute", top: 60, right: 60, width: 180, height: 180, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.06)" } as const;
const boxPositionBottomSx = { position: "absolute", bottom: 80, left: -60, width: 280, height: 280, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.06)" } as const;
const boxPositionBottomSx2 = { position: "absolute", bottom: -30, right: 100, width: 200, height: 200, borderRadius: "50%", bgcolor: "rgba(217,119,6,0.12)" } as const;
const boxPositionTopSx3 = {
  position: "absolute",
  top: "40%",
  right: -40,
  width: 200,
  height: 200,
  background: "radial-gradient(circle, rgba(41,128,185,0.4) 0%, transparent 70%)",
} as const;
const boxPositionZIndexSx = { position: "relative", zIndex: 1 } as const;
const boxHeightWidthSx = { height: 42, width: "auto", objectFit: "contain" } as const;
const typographyH2ColorFontWeightSx = {
  color: "white",
  fontWeight: 700,
  lineHeight: 1.15,
  mb: 2.5,
  fontSize: { md: "2.4rem", lg: "2.8rem" },
  fontFamily: "Wix Madefor Display, sans-serif",
} as const;
const typographyColorFontSizeSx = { color: "rgba(255,255,255,0.8)", fontSize: "1.05rem", lineHeight: 1.7, mb: 4 } as const;
const boxLayoutSx = { display: "flex", alignItems: "center", gap: 1.5, mb: 1.5 } as const;
const typographyColorFontSizeSx2 = { color: "rgba(255,255,255,0.9)", fontSize: "0.9rem" } as const;
const boxBorderLeftPlSx = { borderLeft: "2px solid rgba(252,211,77,0.6)", pl: 2 } as const;
const typographyColorFontSizeSx3 = { color: "rgba(255,255,255,0.6)", fontSize: "0.82rem", fontStyle: "italic" } as const;
const typographyColorFontSizeSx4 = { color: "rgba(255,255,255,0.4)", fontSize: "0.75rem", mt: 0.5 } as const;

export default function LoginBrandHero() {
  const features = [
    { icon: <FaceRetouchingNaturalOutlinedIcon sx={faceRetouchingNaturalOutlinedIconFontSizeSx} />, text: "Đăng nhập bằng khuôn mặt không cần thẻ" },
    { icon: <AutoStoriesOutlinedIcon sx={faceRetouchingNaturalOutlinedIconFontSizeSx} />, text: "Theo dõi mượn trả sách thời gian thực" },
    { icon: <ShieldOutlinedIcon sx={faceRetouchingNaturalOutlinedIconFontSizeSx} />, text: "Kiểm soát ra vào tự động, bảo mật cao" },
  ];

  return (
    <LibIuhBox
      sx={boxDisplayFlexDirectionSx}
    >
      {/* Decorative geometric shapes */}
      <LibIuhBox sx={boxPositionInsetSx}>
        <LibIuhBox sx={boxPositionTopSx} />
        <LibIuhBox sx={boxPositionTopSx2} />
        <LibIuhBox sx={boxPositionBottomSx} />
        <LibIuhBox sx={boxPositionBottomSx2} />
        <LibIuhBox
          sx={boxPositionTopSx3}
        />
      </LibIuhBox>

      {/* Logo + Brand */}
      <LibIuhBox sx={boxPositionZIndexSx}>
        <LibIuhBox
          component="img"
          src="/logo-white.png"
          alt="IUH Logo"
          sx={boxHeightWidthSx}
        />
      </LibIuhBox>

      {/* Main hero content */}
      <LibIuhBox sx={boxPositionZIndexSx}>
        <LibIuhTypography
          variant="h2"
          sx={typographyH2ColorFontWeightSx}
        >
          Hệ thống Quản lý<br />
          <LibIuhBox component="span" sx={boxColorSx}>Thư viện Thông minh</LibIuhBox>
        </LibIuhTypography>
        <LibIuhTypography sx={typographyColorFontSizeSx}>
          Quản lý độc giả, mượn trả sách và kiểm soát ra vào tự động bằng công nghệ nhận diện khuôn mặt AI.
        </LibIuhTypography>

        {/* Feature highlights */}
        {features.map((f, i) => (
          <LibIuhBox key={i} sx={boxLayoutSx}>
            <LibIuhBox
              sx={boxWidthHeightSx}
            >
              {f.icon}
            </LibIuhBox>
            <LibIuhTypography sx={typographyColorFontSizeSx2}>{f.text}</LibIuhTypography>
          </LibIuhBox>
        ))}
      </LibIuhBox>

      {/* Bottom quote */}
      <LibIuhBox sx={boxPositionZIndexSx}>
        <LibIuhBox sx={boxBorderLeftPlSx}>
          <LibIuhTypography sx={typographyColorFontSizeSx3}>
            &ldquo;Tri thức là nền tảng của sự phát triển&rdquo;
          </LibIuhTypography>
          <LibIuhTypography sx={typographyColorFontSizeSx4}>
            — Trường Đại học Công nghiệp TP.HCM
          </LibIuhTypography>
        </LibIuhBox>
      </LibIuhBox>
    </LibIuhBox>
  );
}
