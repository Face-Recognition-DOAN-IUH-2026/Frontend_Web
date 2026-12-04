"use client";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhCard, LibIuhChip, LibIuhContainer, LibIuhDivider, LibIuhGrid, LibIuhIconButton, LibIuhInputAdornment, LibIuhPaper, LibIuhStack, LibIuhTextField, LibIuhTypography, LibIuhCenteredStack } from "@/shared/primitives";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { alpha, useTheme } from "@mui/material";
import LibraryBooksIcon from "@mui/icons-material/LocalLibrary";
import SearchIcon from "@mui/icons-material/Search";
import FaceIcon from "@mui/icons-material/FaceRetouchingNatural";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScanner";
import ExploreIcon from "@mui/icons-material/Explore";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import LoginIcon from "@mui/icons-material/Login";
import HowToRegIcon from "@mui/icons-material/HowToReg";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SecurityIcon from "@mui/icons-material/Security";
import DoorFrontIcon from "@mui/icons-material/DoorFront";
import AndroidIcon from "@mui/icons-material/Android";
import { motion } from "framer-motion";
import MobileAppDownload from "./MobileAppDownload";

const boxWidthHeightSx = {
  width: 8,
  height: 8,
  borderRadius: "50%",
  bgcolor: LIB_IUH_LEGACY_COLORS["#059669"],
  boxShadow: "0 0 10px #059669",
} as const;
const boxBgcolorColorSx = {
  bgcolor: LIB_IUH_COLORS.textSecondary,
  color: LIB_IUH_COLORS.white,
  pt: 8,
  pb: 4,
  mt: "auto",
} as const;
const boxWidthHeightSx2 = { width: 40, height: 40, borderRadius: 2, bgcolor: LIB_IUH_LEGACY_COLORS["#1E6091"], display: "grid", placeItems: "center" } as const;
const libraryBooksIconColorFontSizeSx = { color: LIB_IUH_LEGACY_COLORS["#FFF"], fontSize: 22 } as const;
const typographySubtitle1FontWeightColorSx = { fontWeight: 850, color: LIB_IUH_COLORS.white } as const;
const locationOnIconFontSizeColorSx = { fontSize: 18, color: LIB_IUH_LEGACY_COLORS["#D97706"] } as const;
const typographySubtitle2FontWeightColorSx2 = { fontWeight: 700, color: LIB_IUH_LEGACY_COLORS["#D97706"], textTransform: "uppercase", letterSpacing: "0.05em" } as const;
const typographyBody2ColorTextDecorationSx = { color: "rgba(255,255,255,0.75)", textDecoration: "none", "&:hover": { color: LIB_IUH_COLORS.white } } as const;

const boxMinHeightBgcolorSx = { minHeight: "100vh", bgcolor: "transparent", color: "text.primary", display: "flex", flexDirection: "column", position: "relative", zIndex: 1 } as const;
const stackPyAlignItemsSx = { py: 1.5, alignItems: "center", justifyContent: "space-between" } as const;
const stackAlignItemsTextDecorationSx = { alignItems: "center", textDecoration: "none" } as const;
const boxHeightWidthSx = {
  height: { xs: 36, sm: 42 },
  width: "auto",
  objectFit: "contain",
} as const;
const typographySubtitle2FontWeightColorSx = { fontWeight: 700, color: "primary.main", lineHeight: 1.1 } as const;
const typographyCaptionColorFontSizeSx = { color: "text.secondary", fontSize: "0.7rem", fontWeight: 500 } as const;
const buttonTextTransformFontWeightSx = { textTransform: "none", fontWeight: 600, display: { xs: "none", md: "inline-flex" } } as const;
const buttonTextTransformFontWeightSx2 = { textTransform: "none", fontWeight: 600, display: { xs: "none", sm: "inline-flex" } } as const;
const buttonContainedTextTransformFontWeightSx = {
  textTransform: "none",
  fontWeight: 700,
  borderRadius: 2,
  px: 2.5,
  boxShadow: "0 4px 14px rgba(30,96,145,0.25)",
} as const;
const boxPtPbSx = {
  pt: { xs: 7, md: 11 },
  pb: { xs: 8, md: 13 },
  position: "relative",
  overflow: "hidden",
} as const;
const containerPositionZIndexSx = { position: "relative", zIndex: 1 } as const;
const stackAlignItemsTextAlignSx = { alignItems: "center", textAlign: "center", maxWidth: 880, mx: "auto" } as const;
const typographyH2FontWeightFontSizeSx = {
  fontWeight: 900,
  fontSize: { xs: "2.3rem", sm: "3.2rem", md: "3.85rem" },
  lineHeight: 1.15,
  letterSpacing: "-0.025em",
} as const;
const typographyBody1ColorFontSizeSx = {
  color: "text.secondary",
  fontSize: { xs: "1rem", md: "1.18rem" },
  lineHeight: 1.75,
  maxWidth: 720,
} as const;
const textFieldStandardInputSx = { input: { py: 1.3, fontSize: "0.98rem" } } as const;
const inputAdornmentPlSx = { pl: 1.5 } as const;
const searchIconColorSx = { color: "primary.main" } as const;
const buttonContainedPxPySx = {
  px: 3.5,
  py: 1.2,
  borderRadius: 1,
  fontWeight: 700,
  flexShrink: 0,
  boxShadow: "0 4px 14px rgba(30,96,145,0.3)",
} as const;
const stackPtSx = { pt: 1 } as const;
const buttonContainedPxPySx2 = {
  px: 4,
  py: 1.5,
  borderRadius: 1,
  fontWeight: 700,
  fontSize: "1rem",
  boxShadow: "0 4px 16px rgba(30,96,145,0.3)",
} as const;
const containerPySx = { py: { xs: 6, md: 10 } } as const;
const stackTextAlignMbSx = { textAlign: "center", mb: 6 } as const;
const typographyOverlineColorFontWeightSx = { color: "primary.main", fontWeight: 700, letterSpacing: "0.12em" } as const;
const typographyH4FontWeightLetterSpacingSx = { fontWeight: 850, letterSpacing: "-0.015em" } as const;
const typographyBody1ColorMaxWidthSx = { color: "text.secondary", maxWidth: 640, mx: "auto" } as const;
const boxLayoutSx = { display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }, gap: 3 } as const;
const boxLayoutSx2 = { display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2.5 } as const;
const typographyH6FontWeightMbSx = { fontWeight: 700, mb: 1, lineHeight: 1.3 } as const;
const typographyBody2ColorLineHeightSx = { color: "text.secondary", lineHeight: 1.6, flex: 1 } as const;
const boxLayoutSx3 = { display: "grid", gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }, gap: 4, textAlign: "center" } as const;
const typographyBody2ColorFontWeightSx = { color: "text.secondary", fontWeight: 600 } as const;
const containerPySx2 = { py: { xs: 8, md: 12 } } as const;
const stackTextAlignMbSx2 = { textAlign: "center", mb: 8 } as const;
const typographyOverlineColorFontWeightSx2 = { color: "secondary.main", fontWeight: 700, letterSpacing: "0.12em" } as const;
const boxLayoutSx4 = { display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 4 } as const;
const typographyH2FontWeightColorSx = {
  fontWeight: 900,
  color: "primary.main",
  opacity: 0.15,
  position: "absolute",
  top: 16,
  right: 20,
  lineHeight: 1,
} as const;
const typographyH6FontWeightMbSx2 = { fontWeight: 700, mb: 1.5, mt: 1 } as const;
const typographyBody2ColorLineHeightSx2 = { color: "text.secondary", lineHeight: 1.7 } as const;
const boxLayoutSx5 = { display: "grid", gridTemplateColumns: { xs: "1fr", md: "2fr 1fr 1fr" }, gap: 6, mb: 6 } as const;
const typographyCaptionColorSx = { color: "rgba(255,255,255,0.7)" } as const;
const typographyBody2ColorLineHeightSx3 = { color: "rgba(255,255,255,0.75)", lineHeight: 1.7 } as const;
const typographyBody2ColorSx = { color: "rgba(255,255,255,0.85)" } as const;
const typographyCaptionColorPtSx = { color: "rgba(255,255,255,0.6)", pt: 1 } as const;
const dividerBorderColorMySx = { borderColor: "rgba(255,255,255,0.12)", my: 3 } as const;
const stackAlignItemsJustifyContentSx = { alignItems: "center", justifyContent: "space-between", gap: 2 } as const;
const typographyCaptionColorSx2 = { color: "rgba(255,255,255,0.6)" } as const;

const features = [
  {
    icon: FaceIcon,
    title: "Kiểm soát Cổng AI",
    desc: "Nhận diện khuôn mặt độc giả tự động tại cổng vào/ra với công nghệ chống giả mạo (Anti-spoofing).",
    badge: "AI Powered",
    color: LIB_IUH_COLORS.text,
    bg: "rgba(10, 37, 64, 0.08)",
  },
  {
    icon: AutoStoriesIcon,
    title: "Mượn / Trả Sách Nhanh",
    desc: "Quét mã vạch tự động, theo dõi hạn trả theo thời gian thực và tự động gửi nhắc nhở khi đến hạn.",
    badge: "Tiện lợi",
    color: LIB_IUH_LEGACY_COLORS["#059669"],
    bg: "rgba(5, 150, 105, 0.08)",
  },
  {
    icon: LibraryBooksIcon,
    title: "Kho Sách & Tài liệu Số",
    desc: "Tra cứu hàng chục nghìn đầu sách giáo trình, tài liệu chuyên ngành, luận văn và sách tham khảo.",
    badge: "10,000+ Sách",
    color: LIB_IUH_LEGACY_COLORS["#D97706"],
    bg: "rgba(217, 119, 6, 0.08)",
  },
  {
    icon: SupportAgentIcon,
    title: "Trợ lý AI & Không gian 3D",
    desc: "Trợ lý thông minh giải đáp quy chế 24/7, gợi ý sách theo ngành học và trải nghiệm tham quan ảo 360°.",
    badge: "Công nghệ mới",
    color: LIB_IUH_COLORS.primary,
    bg: "rgba(48, 79, 254, 0.08)",
  },
];

const stats = [
  { value: "15,000+", label: "Độc giả sinh viên & Giảng viên", color: LIB_IUH_COLORS.text },
  { value: "20,000+", label: "Đầu sách & Giáo trình số", color: LIB_IUH_LEGACY_COLORS["#D97706"] },
  { value: "99.2%", label: "Độ chính xác nhận diện khuôn mặt", color: LIB_IUH_LEGACY_COLORS["#059669"] },
  { value: "24/7", label: "Hỗ trợ tra cứu & Đặt mượn sách", color: LIB_IUH_COLORS.primary },
];

const steps = [
  {
    num: "01",
    title: "Quét thẻ / Nhận diện",
    desc: "Xác thực nhanh chóng tại cổng Kiosk bằng thẻ sinh viên hoặc camera nhận diện khuôn mặt.",
  },
  {
    num: "02",
    title: "Chọn & Quét mã sách",
    desc: "Tìm sách tại kho hoặc tra cứu trên hệ thống, quét mã vạch để tạo phiếu mượn tự động.",
  },
  {
    num: "03",
    title: "Theo dõi & Trả đúng hạn",
    desc: "Nhận thông báo nhắc nhở qua ứng dụng di động và hoàn tất trả sách nhanh tại quầy.",
  },
];

export default function LandingOverlay() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/books?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push("/books");
    }
  };

  return (
    <LibIuhBox sx={boxMinHeightBgcolorSx}>
      {/* ── Top Navigation Bar ────────────────────────────────────────── */}
      <LibIuhBox
        component="header"
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          bgcolor: isDark ? "rgba(7, 19, 33, 0.78)" : "rgba(255, 255, 255, 0.82)",
          borderBottom: "1px solid",
          borderColor: isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(30, 96, 145, 0.12)",
          backdropFilter: "blur(16px)",
          boxShadow: isDark ? "0 4px 20px rgba(0,0,0,0.35)" : "0 4px 20px rgba(10,37,64,0.04)",
          transition: "all 0.3s ease",
        }}
      >
        <LibIuhContainer maxWidth="lg">
          <LibIuhStack direction="row" sx={stackPyAlignItemsSx}>
            {/* Logo */}
            <LibIuhStack direction="row" spacing={1.5} sx={stackAlignItemsTextDecorationSx} component={Link} href="/">
              <LibIuhBox
                component="img"
                src={isDark ? "/logo-white.png" : "/logo.png"}
                alt="IUH Logo"
                sx={boxHeightWidthSx}
              />
              <LibIuhBox sx={{ borderLeft: "1.5px solid", borderColor: isDark ? "rgba(255,255,255,0.15)" : "divider", pl: 1.5, display: { xs: "none", sm: "block" } }}>
                <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightColorSx}>
                  THƯ VIỆN THÔNG MINH
                </LibIuhTypography>
                <LibIuhTypography variant="caption" sx={typographyCaptionColorFontSizeSx}>
                  Smart Library System
                </LibIuhTypography>
              </LibIuhBox>
            </LibIuhStack>

            {/* Nav Links */}
            <LibIuhCenteredStack direction="row" spacing={1}>
              <LibIuhButton component={Link} href="/library/vr-tour" startIcon={<ExploreIcon />} sx={buttonTextTransformFontWeightSx}>
                Tham quan 3D
              </LibIuhButton>
              <LibIuhButton component={Link} href="/gate" startIcon={<DoorFrontIcon />} sx={buttonTextTransformFontWeightSx2}>
                Cổng Kiosk
              </LibIuhButton>
              <LibIuhButton component={Link} href="#tai-app" startIcon={<AndroidIcon />} sx={buttonTextTransformFontWeightSx}>
                Tải app
              </LibIuhButton>

              <LibIuhButton
                component={Link}
                href="/login"
                variant="contained"
                startIcon={<LoginIcon />}
                sx={buttonContainedTextTransformFontWeightSx}
              >
                Đăng nhập
              </LibIuhButton>
            </LibIuhCenteredStack>
          </LibIuhStack>
        </LibIuhContainer>
      </LibIuhBox>

      {/* ── Hero Section ────────────────────────────────────────────── */}
      <LibIuhBox
        sx={boxPtPbSx}
      >
        <LibIuhContainer maxWidth="lg" sx={containerPositionZIndexSx}>
          <LibIuhStack spacing={4} sx={stackAlignItemsTextAlignSx}>
            {/* Top Pill Badge */}
            <LibIuhBox
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1.2,
                px: 2,
                py: 0.8,
                borderRadius: 99,
                bgcolor: isDark ? "rgba(56, 189, 248, 0.1)" : "rgba(30, 96, 145, 0.08)",
                border: "1px solid",
                borderColor: isDark ? "rgba(56, 189, 248, 0.3)" : "rgba(30, 96, 145, 0.22)",
                backdropFilter: "blur(12px)",
                boxShadow: isDark
                  ? "0 4px 16px rgba(0,0,0,0.2)"
                  : "0 4px 16px rgba(30, 96, 145, 0.08)",
              }}
            >
              <LibIuhBox
                sx={boxWidthHeightSx}
              />
              <LibIuhTypography
                variant="caption"
                sx={{
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: isDark ? LIB_IUH_LEGACY_COLORS["#38BDF8"] : LIB_IUH_LEGACY_COLORS["#1E6091"],
                  fontSize: "0.78rem",
                }}
              >
                Hệ Thống Thư Viện Thông Minh Thế Hệ Mới IUH
              </LibIuhTypography>
            </LibIuhBox>

            {/* Main Headline */}
            <LibIuhTypography
              variant="h2"
              sx={typographyH2FontWeightFontSizeSx}
            >
              Không Gian Tri Thức &{" "}
              <LibIuhBox
                component="span"
                sx={{
                  background: isDark
                    ? `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#38BDF8"]} 0%, ${LIB_IUH_LEGACY_COLORS["#818CF8"]} 50%, ${LIB_IUH_LEGACY_COLORS["#F59E0B"]} 100%)`
                    : `linear-gradient(135deg, ${LIB_IUH_COLORS.text} 0%, ${LIB_IUH_LEGACY_COLORS["#1E6091"]} 50%, ${LIB_IUH_LEGACY_COLORS["#0284C7"]} 100%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  display: "inline-block",
                }}
              >
                Công Nghệ Số IUH
              </LibIuhBox>
            </LibIuhTypography>

            {/* Subtitle */}
            <LibIuhTypography
              variant="body1"
              sx={typographyBody1ColorFontSizeSx}
            >
              Tra cứu tài liệu số, mượn trả tự động, kiểm soát ra vào bằng công nghệ nhận diện khuôn mặt và trợ lý AI thông minh phục vụ học tập, nghiên cứu.
            </LibIuhTypography>

            {/* Search Bar on Landing Page */}
            <LibIuhBox
              component="form"
              onSubmit={handleSearch}
              sx={{
                width: "100%",
                maxWidth: 680,
                bgcolor: isDark ? "rgba(15, 23, 42, 0.78)" : "rgba(255, 255, 255, 0.88)",
                backdropFilter: "blur(20px)",
                p: 0.85,
                borderRadius: 3.5,
                boxShadow: isDark
                  ? "0 12px 40px rgba(0, 0, 0, 0.5), inset 0 0 0 1px rgba(255, 255, 255, 0.1)"
                  : "0 12px 40px rgba(10, 37, 64, 0.12), inset 0 0 0 1px rgba(255, 255, 255, 0.8)",
                border: "1px solid",
                borderColor: isDark ? "rgba(56, 189, 248, 0.25)" : "rgba(30, 96, 145, 0.22)",
                display: "flex",
                gap: 1,
                transition: "all 0.3s ease",
                "&:focus-within": {
                  boxShadow: isDark
                    ? "0 16px 48px rgba(14, 165, 233, 0.3), 0 0 0 2px rgba(56, 189, 248, 0.4)"
                    : "0 16px 48px rgba(30, 96, 145, 0.18), 0 0 0 2px rgba(30, 96, 145, 0.3)",
                  borderColor: "primary.main",
                },
              }}
            >
              <LibIuhTextField
                fullWidth
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Nhập tên sách, tác giả, mã ISBN hoặc chuyên ngành..."
                variant="standard"
                slotProps={{
                  input: {
                    disableUnderline: true,
                    startAdornment: (
                      <LibIuhInputAdornment position="start" sx={inputAdornmentPlSx}>
                        <SearchIcon sx={searchIconColorSx} />
                      </LibIuhInputAdornment>
                    ),
                  },
                }}
                sx={textFieldStandardInputSx}
              />
              <LibIuhButton
                type="submit"
                variant="contained"
                sx={buttonContainedPxPySx}
              >
                Tìm sách
              </LibIuhButton>
            </LibIuhBox>

            {/* Quick action buttons */}
            <LibIuhStack direction={{ xs: "column", sm: "row" }} spacing={2} sx={stackPtSx}>
              <LibIuhButton
                component={Link}
                href="/login"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={buttonContainedPxPySx2}
              >
                Vào trang quản lý
              </LibIuhButton>
              <LibIuhButton
                component={Link}
                href="/library/vr-tour"
                variant="outlined"
                size="large"
                startIcon={<ExploreIcon />}
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: 1,
                  fontWeight: 700,
                  fontSize: "1rem",
                  backdropFilter: "blur(8px)",
                  bgcolor: isDark ? "rgba(15, 23, 42, 0.4)" : "rgba(255, 255, 255, 0.5)",
                }}
              >
                Khám phá 3D Tour
              </LibIuhButton>
            </LibIuhStack>
          </LibIuhStack>
        </LibIuhContainer>
      </LibIuhBox>

      {/* ── Key Features Grid ────────────────────────────────────────── */}
      <LibIuhContainer maxWidth="lg" sx={containerPySx}>
        <LibIuhStack spacing={2} sx={stackTextAlignMbSx}>
          <LibIuhTypography variant="overline" sx={typographyOverlineColorFontWeightSx}>
            TÍNH NĂNG NỔI BẬT
          </LibIuhTypography>
          <LibIuhTypography variant="h4" sx={typographyH4FontWeightLetterSpacingSx}>
            Giải Pháp Thư Viện Toàn Diện & Hiện Đại
          </LibIuhTypography>
          <LibIuhTypography variant="body1" sx={typographyBody1ColorMaxWidthSx}>
            Tích hợp công nghệ AI tiên tiến giúp tối ưu hóa trải nghiệm mượn trả và quản lý tài nguyên.
          </LibIuhTypography>
        </LibIuhStack>

        <LibIuhBox sx={boxLayoutSx}>
          {features.map((f) => (
            <LibIuhCard
              key={f.title}
              sx={{
                p: 3.5,
                borderRadius: 3.5,
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                bgcolor: isDark ? "rgba(15, 23, 42, 0.7)" : "rgba(255, 255, 255, 0.78)",
                backdropFilter: "blur(16px)",
                border: "1px solid",
                borderColor: isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(255, 255, 255, 0.7)",
                boxShadow: isDark
                  ? "0 8px 30px rgba(0,0,0,0.35)"
                  : "0 8px 30px rgba(10, 37, 64, 0.06)",
                display: "flex",
                flexDirection: "column",
                position: "relative",
                overflow: "hidden",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: isDark
                    ? `0 20px 40px rgba(0,0,0,0.5), 0 0 20px ${alpha(f.color, 0.25)}`
                    : `0 20px 40px rgba(10,37,64,0.12), 0 0 16px ${alpha(f.color, 0.18)}`,
                  borderColor: f.color,
                },
              }}
            >
              <LibIuhBox sx={boxLayoutSx2}>
                <LibIuhBox
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 1,
                    bgcolor: f.bg,
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <f.icon sx={{ color: f.color, fontSize: 26 }} />
                </LibIuhBox>
                <LibIuhChip label={f.badge} size="small" sx={{ fontWeight: 700, fontSize: "0.7rem", bgcolor: f.bg, color: f.color }} />
              </LibIuhBox>
              <LibIuhTypography variant="h6" sx={typographyH6FontWeightMbSx}>
                {f.title}
              </LibIuhTypography>
              <LibIuhTypography variant="body2" sx={typographyBody2ColorLineHeightSx}>
                {f.desc}
              </LibIuhTypography>
            </LibIuhCard>
          ))}
        </LibIuhBox>
      </LibIuhContainer>

      {/* ── Live Stats Strip ────────────────────────────────────────── */}
      <LibIuhBox
        sx={{
          bgcolor: isDark ? "rgba(15, 23, 42, 0.65)" : "rgba(255, 255, 255, 0.72)",
          backdropFilter: "blur(18px)",
          borderTop: "1px solid",
          borderBottom: "1px solid",
          borderColor: isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(30, 96, 145, 0.1)",
          py: 6,
          boxShadow: isDark ? "inset 0 1px 0 rgba(255,255,255,0.05)" : "inset 0 1px 0 rgba(255,255,255,0.8)",
        }}
      >
        <LibIuhContainer maxWidth="lg">
          <LibIuhBox sx={boxLayoutSx3}>
            {stats.map((s) => (
              <LibIuhBox key={s.label}>
                <LibIuhTypography variant="h3" sx={{ fontWeight: 900, color: s.color, lineHeight: 1.1, mb: 0.5 }}>
                  {s.value}
                </LibIuhTypography>
                <LibIuhTypography variant="body2" sx={typographyBody2ColorFontWeightSx}>
                  {s.label}
                </LibIuhTypography>
              </LibIuhBox>
            ))}
          </LibIuhBox>
        </LibIuhContainer>
      </LibIuhBox>

      {/* ── 3-Step Process Guide ────────────────────────────────────── */}
      <LibIuhContainer maxWidth="lg" sx={containerPySx2}>
        <LibIuhStack spacing={2} sx={stackTextAlignMbSx2}>
          <LibIuhTypography variant="overline" sx={typographyOverlineColorFontWeightSx2}>
            QUY TRÌNH TIỆN LỢI
          </LibIuhTypography>
          <LibIuhTypography variant="h4" sx={typographyH4FontWeightLetterSpacingSx}>
            Mượn Sách Dễ Dàng Chỉ Với 3 Bước
          </LibIuhTypography>
        </LibIuhStack>

        <LibIuhBox sx={boxLayoutSx4}>
          {steps.map((st) => (
            <LibIuhPaper
              key={st.num}
              sx={{
                p: 4,
                borderRadius: 3.5,
                position: "relative",
                bgcolor: isDark ? "rgba(15, 23, 42, 0.7)" : "rgba(255, 255, 255, 0.78)",
                backdropFilter: "blur(16px)",
                border: "1px solid",
                borderColor: isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(255, 255, 255, 0.7)",
                boxShadow: isDark ? "0 8px 32px rgba(0,0,0,0.3)" : "0 8px 32px rgba(10, 37, 64, 0.05)",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-4px)",
                  borderColor: "primary.main",
                  boxShadow: isDark ? "0 16px 36px rgba(0,0,0,0.4)" : "0 16px 36px rgba(10, 37, 64, 0.1)",
                },
              }}
            >
              <LibIuhTypography
                variant="h2"
                sx={typographyH2FontWeightColorSx}
              >
                {st.num}
              </LibIuhTypography>
              <LibIuhTypography variant="h6" sx={typographyH6FontWeightMbSx2}>
                {st.title}
              </LibIuhTypography>
              <LibIuhTypography variant="body2" sx={typographyBody2ColorLineHeightSx2}>
                {st.desc}
              </LibIuhTypography>
            </LibIuhPaper>
          ))}
        </LibIuhBox>
      </LibIuhContainer>

      {/* ── Mobile App Download ─────────────────────────────────────── */}
      <MobileAppDownload />

      {/* ── Footer ─────────────────────────────────────────────────── */}
      <LibIuhBox
        component="footer"
        sx={boxBgcolorColorSx}
      >
        <LibIuhContainer maxWidth="lg">
          <LibIuhBox sx={boxLayoutSx5}>
            {/* Column 1: School info */}
            <LibIuhStack spacing={2}>
              <LibIuhCenteredStack direction="row" spacing={1.5}>
                <LibIuhBox sx={boxWidthHeightSx2}>
                  <LibraryBooksIcon sx={libraryBooksIconColorFontSizeSx} />
                </LibIuhBox>
                <LibIuhBox>
                  <LibIuhTypography variant="subtitle1" sx={typographySubtitle1FontWeightColorSx}>
                    THƯ VIỆN ĐẠI HỌC CÔNG NGHIỆP TP.HCM
                  </LibIuhTypography>
                  <LibIuhTypography variant="caption" sx={typographyCaptionColorSx}>
                    Industrial University of Ho Chi Minh City
                  </LibIuhTypography>
                </LibIuhBox>
              </LibIuhCenteredStack>
              <LibIuhTypography variant="body2" sx={typographyBody2ColorLineHeightSx3}>
                Trung tâm Thông tin - Thư viện phục vụ nhu cầu nghiên cứu, giảng dạy và học tập của cán bộ, giảng viên và sinh viên trường.
              </LibIuhTypography>
              <LibIuhStack spacing={1} sx={stackPtSx}>
                <LibIuhCenteredStack direction="row" spacing={1}>
                  <LocationOnIcon sx={locationOnIconFontSizeColorSx} />
                  <LibIuhTypography variant="body2" sx={typographyBody2ColorSx}>
                    12 Nguyễn Văn Bảo, Phường 4, Quận Gò Vấp, TP. Hồ Chí Minh
                  </LibIuhTypography>
                </LibIuhCenteredStack>
                <LibIuhCenteredStack direction="row" spacing={1}>
                  <PhoneIcon sx={locationOnIconFontSizeColorSx} />
                  <LibIuhTypography variant="body2" sx={typographyBody2ColorSx}>
                    (028) 38940 390 - Hotline Thư viện
                  </LibIuhTypography>
                </LibIuhCenteredStack>
                <LibIuhCenteredStack direction="row" spacing={1}>
                  <EmailIcon sx={locationOnIconFontSizeColorSx} />
                  <LibIuhTypography variant="body2" sx={typographyBody2ColorSx}>
                    thuvien@iuh.edu.vn
                  </LibIuhTypography>
                </LibIuhCenteredStack>
              </LibIuhStack>
            </LibIuhStack>

            {/* Column 2: Quick Links */}
            <LibIuhStack spacing={1.5}>
              <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightColorSx2}>
                Liên kết nhanh
              </LibIuhTypography>
              <LibIuhTypography component={Link} href="/books" variant="body2" sx={typographyBody2ColorTextDecorationSx}>
                Tra cứu sách & tài liệu
              </LibIuhTypography>
              <LibIuhTypography component={Link} href="/gate" variant="body2" sx={typographyBody2ColorTextDecorationSx}>
                Cổng Kiosk tự động
              </LibIuhTypography>
              <LibIuhTypography component={Link} href="/library/vr-tour" variant="body2" sx={typographyBody2ColorTextDecorationSx}>
                Tham quan thực tế ảo 3D
              </LibIuhTypography>
              <LibIuhTypography component={Link} href="#tai-app" variant="body2" sx={typographyBody2ColorTextDecorationSx}>
                Tải ứng dụng di động (APK)
              </LibIuhTypography>

            </LibIuhStack>

            {/* Column 3: Hours */}
            <LibIuhStack spacing={1.5}>
              <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightColorSx2}>
                Giờ mở cửa
              </LibIuhTypography>
              <LibIuhTypography variant="body2" sx={typographyBody2ColorSx}>
                <strong>Thứ 2 - Thứ 6:</strong> 07:00 - 20:30
              </LibIuhTypography>
              <LibIuhTypography variant="body2" sx={typographyBody2ColorSx}>
                <strong>Thứ 7:</strong> 07:30 - 17:00
              </LibIuhTypography>
              <LibIuhTypography variant="body2" sx={typographyBody2ColorSx}>
                <strong>Chủ nhật & Ngày lễ:</strong> Nghỉ
              </LibIuhTypography>
              <LibIuhTypography variant="caption" sx={typographyCaptionColorPtSx}>
                * Hệ thống trực tuyến và Trợ lý AI hoạt động 24/7.
              </LibIuhTypography>
            </LibIuhStack>
          </LibIuhBox>

          <LibIuhDivider sx={dividerBorderColorMySx} />

          <LibIuhStack direction={{ xs: "column", sm: "row" }} sx={stackAlignItemsJustifyContentSx}>
            <LibIuhTypography variant="caption" sx={typographyCaptionColorSx2}>
              © {new Date().getFullYear()} Thư viện Đại học Công nghiệp TP.HCM (IUH). Bảo lưu mọi quyền.
            </LibIuhTypography>
            <LibIuhTypography variant="caption" sx={typographyCaptionColorSx2}>
              Hệ thống Quản lý Thư viện Thông minh v2.0
            </LibIuhTypography>
          </LibIuhStack>
        </LibIuhContainer>
      </LibIuhBox>
    </LibIuhBox>
  );
}
