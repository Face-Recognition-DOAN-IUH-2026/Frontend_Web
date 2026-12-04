// Measurements from the 1920px Project-library-iuh Figma frames.
export const LIB_IUH_DESIGN = {
  radius: 4,
  button: { fontSize: 16, fontWeight: 700, lineHeight: 24, padding: "8px 12px", iconSize: 24, height: 40 },
  search: { height: 48, horizontalPadding: 20, verticalPadding: 12, iconSize: 24, iconGap: 12 },
  table: { headerHeight: 40, rowHeight: 52, footerHeight: 44, fontSize: 16, numericFontSize: 14, secondaryFontSize: 14, horizontalPadding: 16 },
  sidebar: { designWidth: 336, canvasWidth: 1920, desktopWidth: "clamp(240px, 17.5vw, 336px)", mobileWidth: "min(336px, calc(100vw - 32px))", itemHeight: 48, iconSize: 24 },
  fontSize: { caption: 12, small: 14, body: 16, subtitle: 20, title: 24 },
  fontWeight: { regular: 400, medium: 500, semiBold: 600, bold: 700 },
} as const;
