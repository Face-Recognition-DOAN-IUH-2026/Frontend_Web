"use client";

import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import { LIB_IUH_COLORS as C, LIB_IUH_FONT_FAMILY } from "@/constants/colors";
import { LIB_IUH_DESIGN as D } from "@/constants/design";
import { libIuhButtonStyles, libIuhTableStyles, libIuhTableCellStyles, libIuhTableHeadStyles, libIuhTablePaginationStyles } from "@/shared/lib-iuh-styles";
import type { PaletteMode } from "@mui/material";
import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";

type ColorModePreference = "auto" | "light" | "dark";
type ReducedMotionPreference = "reduce" | "no-preference" | "unknown";

type ColorModeContextValue = {
  mode: PaletteMode;
  effectiveMode: PaletteMode;
  preference: ColorModePreference;
  reducedMotion: ReducedMotionPreference;
  toggleMode: () => void;
  setMode: (mode: ColorModePreference) => void;
};

const ColorModeContext = createContext<ColorModeContextValue>({
  mode: "dark",
  effectiveMode: "dark",
  preference: "auto",
  reducedMotion: "unknown",
  toggleMode: () => {},
  setMode: () => {},
});

export function useColorMode() {
  return useContext(ColorModeContext);
}

function getSystemPreference(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function getReducedMotionPreference(): ReducedMotionPreference {
  if (typeof window === "undefined") return "unknown";
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  return mq.matches ? "reduce" : "no-preference";
}

function buildTheme(mode: PaletteMode, reducedMotion: ReducedMotionPreference) {
  const dark = mode === "dark";
  const reduce = reducedMotion === "reduce";
  return createTheme({
    palette: {
      mode,
      primary: { main: C.primary, dark: C.primaryDark, light: C.primaryLight, contrastText: C.white },
      secondary: { main: C.orange, contrastText: C.white },
      success: { main: dark ? C.darkSuccess : C.success, light: C.successLight, contrastText: C.text },
      warning: { main: C.warning, light: C.warningLight, contrastText: C.text },
      error: { main: dark ? C.darkError : C.error, light: C.errorLight, contrastText: C.white },
      info: { main: C.primary, light: C.infoLight, contrastText: C.white },
      background: { default: dark ? C.darkBackground : C.background, paper: dark ? C.darkPaper : C.white },
      text: { primary: dark ? C.darkText : C.text, secondary: dark ? C.darkSecondary : C.textSecondary, disabled: C.muted },
      divider: dark ? C.darkBorder : C.border,
      action: { hover: "rgba(48,79,254,0.04)", selected: "rgba(48,79,254,0.08)" },
    },
    shape: { borderRadius: 4 },
    typography: {
      fontFamily: LIB_IUH_FONT_FAMILY,
      h1: { fontSize: 36, fontWeight: 600, lineHeight: 1.5 },
      h2: { fontSize: 32, fontWeight: 600, lineHeight: 1.5 },
      h3: { fontSize: 28, fontWeight: 600, lineHeight: 1.5 },
      h4: { fontSize: 24, fontWeight: 600, lineHeight: 1.5 },
      h5: { fontSize: 24, fontWeight: 600, lineHeight: 1.5 },
      h6: { fontSize: 20, fontWeight: 600, lineHeight: 1.5 },
      body1: { fontSize: 16, fontWeight: 400, lineHeight: 1.5 },
      body2: { fontSize: 14, fontWeight: 400, lineHeight: 1.5 },
      caption: { fontSize: 12, fontWeight: 400, lineHeight: 1.5 },
      button: { fontSize: D.button.fontSize, fontWeight: D.button.fontWeight, lineHeight: 1.5, letterSpacing: 0, textTransform: "none" },
      overline: { fontSize: 12, fontWeight: 600, lineHeight: 1.5, letterSpacing: 0 },
    },
    ...(reduce ? { transitions: { create: () => "none", duration: {
      shortest: 0, shorter: 0, short: 0, standard: 0, complex: 0, enteringScreen: 0, leavingScreen: 0,
    } } } : {}),
    components: {
      MuiCssBaseline: { styleOverrides: {
        body: { backgroundColor: dark ? C.darkBackground : C.background, fontFamily: LIB_IUH_FONT_FAMILY },
        "::-webkit-scrollbar": { width: 6, height: 6 },
        "::-webkit-scrollbar-thumb": { backgroundColor: C.borderStrong, borderRadius: 4 },
      } },
      MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: ({ theme }) => libIuhButtonStyles(theme) } },
      MuiTextField: { defaultProps: { variant: "outlined", fullWidth: true } },
      MuiInputLabel: { styleOverrides: { root: { fontFamily: LIB_IUH_FONT_FAMILY, fontSize: D.fontSize.body, fontWeight: D.fontWeight.regular } } },
      MuiFormHelperText: { styleOverrides: { root: { fontFamily: LIB_IUH_FONT_FAMILY, fontSize: D.fontSize.caption, fontWeight: D.fontWeight.regular } } },
      MuiOutlinedInput: { styleOverrides: {
        root: { borderRadius: 4, "& fieldset": { borderColor: dark ? C.darkBorder : C.border } },
        input: { fontSize: D.fontSize.body, fontWeight: D.fontWeight.regular, padding: "12px 16px", "&::placeholder": { color: C.muted, opacity: 1 } },
      } },
      MuiCard: { styleOverrides: { root: { borderRadius: 4, boxShadow: "none", backgroundImage: "none", borderColor: dark ? C.darkBorder : C.border } } },
      MuiPaper: { styleOverrides: { root: { backgroundImage: "none" }, rounded: { borderRadius: 4 }, elevation1: { boxShadow: "none" } } },
      MuiChip: { styleOverrides: { root: { borderRadius: 4, fontWeight: 500, fontSize: 12 },
        colorSuccess: { backgroundColor: dark ? C.darkBorder : C.successLight, color: dark ? C.darkSuccess : C.success },
        colorWarning: { backgroundColor: dark ? C.darkBorder : C.warningLight, color: C.warning },
        colorError: { backgroundColor: dark ? C.darkBorder : C.errorLight, color: dark ? C.darkError : C.error },
      } },
      MuiTable: { styleOverrides: { root: ({ theme }) => libIuhTableStyles(theme) } },
      MuiTableHead: { styleOverrides: { root: ({ theme }) => libIuhTableHeadStyles(theme) } },
      MuiTableCell: { styleOverrides: { root: ({ theme }) => libIuhTableCellStyles(theme) } },
      MuiTablePagination: { styleOverrides: { root: ({ theme }) => libIuhTablePaginationStyles(theme) } },
      MuiTableRow: { styleOverrides: { root: { "&.MuiTableRow-hover:hover": { backgroundColor: "rgba(48,79,254,0.04)" } } } },
      MuiTab: { styleOverrides: { root: { textTransform: "none", fontSize: 14, fontWeight: 600 } } },
      MuiDialog: { styleOverrides: { paper: { borderRadius: 8, backgroundImage: "none" } } },
      MuiDialogTitle: { styleOverrides: { root: { fontSize: 20, fontWeight: 600 } } },
      MuiDialogActions: { styleOverrides: { root: { padding: "16px 24px", gap: 8 } } },
      MuiTooltip: { defaultProps: { arrow: true } },
      MuiAlert: { styleOverrides: { root: { borderRadius: 4 } } },
      MuiListItemButton: { styleOverrides: { root: { borderRadius: 4 } } },
    },
  });
}

const CYCLE_ORDER: ColorModePreference[] = ["auto", "light", "dark"];

export function MuiThemeProvider({ children }: { children: React.ReactNode }) {
  const [preference, setPreferenceState] = useState<ColorModePreference>("auto");
  const [systemPrefersDark, setSystemPrefersDark] = useState(() => getSystemPreference());
  const [reducedMotion, setReducedMotion] = useState<ReducedMotionPreference>("unknown");
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const stored = window.localStorage.getItem("themeMode") as ColorModePreference | null;
    if (stored && CYCLE_ORDER.includes(stored)) {
      setPreferenceState(stored);
    }
  }, []);

  useEffect(() => {
    const darkMq = window.matchMedia("(prefers-color-scheme: dark)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    setReducedMotion(getReducedMotionPreference());

    const handleDarkChange = (e: MediaQueryListEvent) => setSystemPrefersDark(e.matches);
    const handleMotionChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches ? "reduce" : "no-preference");
    };

    darkMq.addEventListener("change", handleDarkChange);
    motionMq.addEventListener("change", handleMotionChange);

    return () => {
      darkMq.removeEventListener("change", handleDarkChange);
      motionMq.removeEventListener("change", handleMotionChange);
    };
  }, []);

  const effectiveMode = useMemo(() => {
    if (preference === "auto") {
      return systemPrefersDark ? "dark" : "light";
    }
    return preference;
  }, [preference, systemPrefersDark]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", effectiveMode === "dark");
    document.documentElement.classList.toggle("light", effectiveMode === "light");
    const dark = effectiveMode === "dark";
    const cssColors = {
      "--color-bg": dark ? C.darkBackground : C.background,
      "--color-surface": dark ? C.darkPaper : C.white,
      "--color-surface-2": dark ? C.darkBorder : C.primaryLight,
      "--color-primary": C.primary,
      "--color-primary-dark": C.primaryDark,
      "--color-secondary": C.orange,
      "--color-secondary-dark": C.warningText,
      "--color-tertiary": dark ? C.darkSecondary : C.heading,
      "--color-text": dark ? C.darkText : C.text,
      "--color-text-2": dark ? C.darkSecondary : C.textSecondary,
      "--color-text-3": C.muted,
      "--color-border": dark ? C.darkBorder : C.border,
      "--color-border-2": dark ? C.darkBorder : C.borderStrong,
      "--color-success": dark ? C.darkSuccess : C.success,
      "--color-success-bg": dark ? C.darkBorder : C.successLight,
      "--color-warning": C.warning,
      "--color-warning-bg": dark ? C.darkBorder : C.warningLight,
      "--color-error": dark ? C.darkError : C.error,
      "--color-error-bg": dark ? C.darkBorder : C.errorLight,
      "--color-info": C.primary,
      "--color-info-bg": dark ? C.darkBorder : C.infoLight,
    };
    for (const [name, hex] of Object.entries(cssColors)) {
      const rgb = [1, 3, 5].map(offset => parseInt(hex.slice(offset, offset + 2), 16)).join(" ");
      document.documentElement.style.setProperty(name, rgb);
    }
  }, [effectiveMode]);

  const toggleMode = useCallback(() => {
    setPreferenceState((current) => {
      const idx = CYCLE_ORDER.indexOf(current);
      const next = CYCLE_ORDER[(idx + 1) % CYCLE_ORDER.length];
      window.localStorage.setItem("themeMode", next);
      return next;
    });
  }, []);

  const setMode = useCallback((mode: ColorModePreference) => {
    window.localStorage.setItem("themeMode", mode);
    setPreferenceState(mode);
  }, []);

  const value = useMemo<ColorModeContextValue>(() => ({
    mode: effectiveMode,
    effectiveMode,
    preference,
    reducedMotion,
    toggleMode,
    setMode,
  }), [effectiveMode, preference, reducedMotion, toggleMode, setMode]);

  const theme = useMemo(() => buildTheme(effectiveMode, reducedMotion), [effectiveMode, reducedMotion]);

  const emotionCache = useMemo(() => createCache({ key: "mui", prepend: true }), []);

  return (
    <CacheProvider value={emotionCache}>
      <ColorModeContext.Provider value={value}>
        <ThemeProvider theme={theme}>
          {mounted && <CssBaseline />}
          {children}
        </ThemeProvider>
      </ColorModeContext.Provider>
    </CacheProvider>
  );
}