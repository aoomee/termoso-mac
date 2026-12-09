import { createTheme, alpha } from "@mui/material/styles";
import { tr } from "@/i18n";

declare module "@mui/material/styles" {
  interface Palette {
    surface: { lowest: string; base: string; high: string; highest: string; strong: string };
    border: { light: string; basic: string; strong: string };
  }
  interface PaletteOptions {
    surface?: { lowest: string; base: string; high: string; highest: string; strong: string };
    border?: { light: string; basic: string; strong: string };
  }
}

declare module "@mui/material/Button" {
  interface ButtonPropsVariantOverrides {
    /** Neutral filled button; `contained` is reserved for the primary action. */
    tonal: true;
  }
}

export const emerald = {
  main: "#2BB884",
  dark: "#1F8F66",
  light: "#5FD0A4",
};

export const accent = {
  main: "#0071E3",
  dark: "#005BB5",
  light: "#3898FF",
};

export const sky = {
  main: "#5AA9E6",
  dark: "#3D86BF",
  light: "#8CC5F0",
};

/** Four stacked layers, lowest → highest. Cards sit cleanly with subtle hairline elevation. */
export const dark = {
  lowest: "#0F121A",
  base: "#161A24",
  high: "#1E2331",
  highest: "#272D3E",
  strong: "#333B50",
  disabled: "#5A6275",
  secondary: "#8E97AA",
  text: "#F3F5F9",
};

export const light = {
  lowest: "#F3F5F8",
  base: "#FFFFFF",
  high: "#FFFFFF",
  highest: "#EBEEF4",
  strong: "#DFE4ED",
  disabled: "#94A3B8",
  secondary: "#64748B",
  text: "#111827",
};

const grey = "#8D91A5";

const fontFamily = [
  "'Inter Variable'",
  "Inter",
  "system-ui",
  "-apple-system",
  "'PingFang SC'",
  "'Hiragino Sans GB'",
  "'Microsoft YaHei'",
  "'Segoe UI'",
  "Roboto",
  "sans-serif",
].join(",");

export const monoFontFamily = [
  "'JetBrains Mono Variable'",
  "'JetBrains Mono'",
  "ui-monospace",
  "SFMono-Regular",
  "Menlo",
  "monospace",
].join(",");

/** Control heights shared by buttons, inputs and list rows. */
export const sizes = {
  control: 32,
  input: 38,
  row: 44,
  sidebar: 232,
  topbar: 52,
  content: 880,
} as const;

export function createWebTheme() {
  return createTheme({
    cssVariables: { colorSchemeSelector: "data-termoso-scheme" },
    colorSchemes: {
      dark: {
        palette: {
          mode: "dark",
          primary: {
            main: accent.light,
            dark: accent.main,
            light: "#6AB3FF",
            contrastText: "#FFFFFF",
          },
          secondary: {
            main: sky.main,
            dark: sky.dark,
            light: sky.light,
            contrastText: "#FFFFFF",
          },
          error: { main: "#F25E61", contrastText: "#FFFFFF" },
          warning: { main: "#F8AA4B", contrastText: "#FFFFFF" },
          success: { main: emerald.main, contrastText: "#FFFFFF" },
          info: { main: sky.main, contrastText: "#FFFFFF" },
          background: { default: dark.lowest, paper: dark.base },
          surface: {
            lowest: dark.lowest,
            base: dark.base,
            high: dark.high,
            highest: dark.highest,
            strong: dark.strong,
          },
          border: {
            light: "rgba(255, 255, 255, 0.08)",
            basic: "rgba(255, 255, 255, 0.15)",
            strong: "#3E465E",
          },
          text: {
            primary: dark.text,
            secondary: dark.secondary,
            disabled: dark.disabled,
          },
          divider: "rgba(255, 255, 255, 0.08)",
          action: {
            hover: alpha(grey, 0.1),
            selected: alpha(grey, 0.16),
            focus: alpha(accent.light, 0.24),
            disabledBackground: alpha(grey, 0.1),
          },
        },
      },
      light: {
        palette: {
          mode: "light",
          primary: {
            main: accent.main,
            dark: accent.dark,
            light: accent.light,
            contrastText: "#FFFFFF",
          },
          secondary: {
            main: sky.dark,
            dark: "#2C6B9C",
            light: sky.main,
            contrastText: "#FFFFFF",
          },
          error: { main: "#D93F42", contrastText: "#FFFFFF" },
          warning: { main: "#C67D1A", contrastText: "#FFFFFF" },
          success: { main: emerald.dark, contrastText: "#FFFFFF" },
          info: { main: sky.dark, contrastText: "#FFFFFF" },
          background: { default: light.lowest, paper: light.base },
          surface: {
            lowest: light.lowest,
            base: light.base,
            high: light.high,
            highest: light.highest,
            strong: light.strong,
          },
          border: {
            light: "rgba(15, 23, 42, 0.07)",
            basic: "rgba(15, 23, 42, 0.12)",
            strong: "#CBD5E1",
          },
          text: {
            primary: light.text,
            secondary: light.secondary,
            disabled: light.disabled,
          },
          divider: "rgba(15, 23, 42, 0.07)",
          action: {
            hover: "rgba(15, 23, 42, 0.045)",
            selected: "rgba(15, 23, 42, 0.08)",
            focus: "rgba(0, 113, 227, 0.18)",
            disabledBackground: "rgba(15, 23, 42, 0.05)",
          },
        },
      },
    },
    shape: { borderRadius: 8 },
    typography: {
      fontFamily,
      fontSize: 14,
      h1: { fontSize: "1.75rem", fontWeight: 600, letterSpacing: "-0.01em" },
      h2: { fontSize: "1.375rem", fontWeight: 600, letterSpacing: "-0.01em" },
      h3: { fontSize: "1.125rem", fontWeight: 600 },
      h4: { fontSize: "1rem", fontWeight: 600 },
      h5: { fontSize: "0.9375rem", fontWeight: 600 },
      h6: { fontSize: "0.875rem", fontWeight: 600 },
      subtitle1: { fontSize: "0.9375rem", fontWeight: 600, lineHeight: 1.4 },
      subtitle2: { fontSize: "0.875rem", fontWeight: 600, lineHeight: 1.4 },
      body1: { fontSize: "0.875rem", lineHeight: 1.55 },
      body2: { fontSize: "0.8125rem", lineHeight: 1.55 },
      caption: { fontSize: "0.75rem", lineHeight: 1.45 },
      button: { textTransform: "none", fontWeight: 500, fontSize: "0.8125rem" },
      overline: { letterSpacing: "0.04em", fontWeight: 600, fontSize: "0.6875rem" },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: { minHeight: "100vh", WebkitFontSmoothing: "antialiased" },
          code: { fontFamily: monoFontFamily },
          "::selection": { backgroundColor: alpha(accent.main, 0.28) },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true, size: "small" },
        styleOverrides: {
          root: ({ theme: t }) => ({
            borderRadius: 999,
            minHeight: sizes.control,
            paddingInline: 14,
            gap: 6,
            whiteSpace: "nowrap",
            transition: "background-color 140ms, box-shadow 140ms, border-color 140ms",
            "& .MuiButton-startIcon": { marginRight: 0, marginLeft: -2 },
            "& .MuiButton-endIcon": { marginLeft: 0, marginRight: -4 },
            "& .MuiButton-startIcon > *:nth-of-type(1), & .MuiButton-endIcon > *:nth-of-type(1)": {
              fontSize: 18,
            },
            variants: [
              {
                props: { variant: "tonal" },
                style: {
                  backgroundColor: t.vars.palette.surface.highest,
                  border: `1px solid ${t.vars.palette.border.light}`,
                  boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
                  color: t.vars.palette.text.primary,
                  "&:hover": {
                    backgroundColor: t.vars.palette.surface.strong,
                    borderColor: t.vars.palette.border.basic,
                  },
                  "&.Mui-disabled": {
                    backgroundColor: t.vars.palette.action.disabledBackground,
                    borderColor: "transparent",
                    boxShadow: "none",
                  },
                },
              },
            ],
          }),
          contained: {
            borderRadius: 999,
            boxShadow: "0 2px 8px rgba(0, 113, 227, 0.22)",
            "&:hover": { boxShadow: "0 4px 12px rgba(0, 113, 227, 0.28)" },
            "&.Mui-disabled": { boxShadow: "none" },
          },
          sizeSmall: { minHeight: sizes.control, paddingInline: 14 },
          sizeMedium: { minHeight: 36, paddingInline: 16 },
          sizeLarge: { minHeight: 40, paddingInline: 20, fontSize: "0.875rem" },
          outlined: ({ theme: t }) => ({
            borderColor: t.vars.palette.border.basic,
            color: t.vars.palette.text.primary,
            "&:hover": {
              borderColor: t.vars.palette.border.strong,
              backgroundColor: t.vars.palette.action.hover,
            },
            "&.MuiButton-colorError": { color: t.vars.palette.error.main },
          }),
          text: ({ theme: t }) => ({
            color: t.vars.palette.text.primary,
            "&:hover": { backgroundColor: t.vars.palette.action.hover },
            "&.MuiButton-colorError": { color: t.vars.palette.error.main },
          }),
        },
      },
      MuiIconButton: {
        defaultProps: { size: "small" },
        styleOverrides: {
          root: ({ theme: t }) => ({
            borderRadius: 999,
            color: t.vars.palette.text.secondary,
            "&:hover": {
              backgroundColor: t.vars.palette.action.hover,
              color: t.vars.palette.text.primary,
            },
          }),
          sizeSmall: { width: sizes.control, height: sizes.control, padding: 0 },
        },
      },
      MuiSvgIcon: {
        styleOverrides: {
          fontSizeSmall: { fontSize: 18 },
          fontSizeMedium: { fontSize: 20 },
        },
      },
      MuiToggleButtonGroup: {
        styleOverrides: {
          root: ({ theme: t }) => ({
            backgroundColor: t.vars.palette.surface.highest,
            border: `1px solid ${t.vars.palette.border.light}`,
            borderRadius: 999,
            padding: 3,
            gap: 2,
          }),
        },
      },
      MuiToggleButton: {
        defaultProps: { size: "small" },
        styleOverrides: {
          root: ({ theme: t }) => ({
            border: 0,
            borderRadius: "999px !important",
            minHeight: sizes.control - 6,
            padding: "0 10px",
            color: t.vars.palette.text.secondary,
            textTransform: "none",
            fontWeight: 500,
            "&.Mui-selected": {
              backgroundColor: t.vars.palette.surface.base,
              color: t.vars.palette.text.primary,
              boxShadow: "0 1px 3px rgba(15, 23, 42, 0.08)",
              "&:hover": { backgroundColor: t.vars.palette.surface.base },
            },
          }),
        },
      },
      MuiPaper: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: { backgroundImage: "none" },
          outlined: ({ theme: t }) => ({ borderColor: t.vars.palette.border.light }),
        },
      },
      MuiCard: {
        defaultProps: { variant: "elevation" },
        styleOverrides: {
          root: ({ theme: t }) => ({
            backgroundColor: t.vars.palette.surface.high,
            border: `1px solid ${t.vars.palette.border.light}`,
            borderRadius: 18,
          }),
        },
      },
      MuiFormControl: {
        defaultProps: { size: "small" },
      },
      MuiTextField: {
        defaultProps: { variant: "outlined", size: "small", fullWidth: true },
      },
      // Labels sit above the field (no floating / notched outline).
      MuiInputLabel: {
        defaultProps: { shrink: true },
        styleOverrides: {
          root: ({ theme: t }) => ({
            position: "relative",
            transform: "none",
            maxWidth: "none",
            fontSize: "0.8125rem",
            fontWeight: 500,
            lineHeight: 1.3,
            marginBottom: 6,
            color: t.vars.palette.text.secondary,
            pointerEvents: "auto",
            "&.Mui-focused": { color: t.vars.palette.text.secondary },
            "&.Mui-error": { color: t.vars.palette.error.main },
            "&.Mui-disabled": { color: t.vars.palette.text.disabled },
            "& .MuiFormLabel-asterisk": { color: t.vars.palette.text.disabled },
          }),
        },
      },
      MuiFormHelperText: {
        styleOverrides: {
          root: { marginInline: 0, marginTop: 6, fontSize: "0.75rem" },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: ({ theme: t }) => ({
            borderRadius: 14,
            backgroundColor: t.vars.palette.surface.base,
            fontSize: "0.875rem",
            transition: "background-color 140ms, box-shadow 140ms",
            "&.MuiInputBase-multiline": { borderRadius: 16 },
            "& .MuiOutlinedInput-notchedOutline": {
              top: 0,
              borderColor: t.vars.palette.border.basic,
              "& legend": { display: "none" },
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: t.vars.palette.border.strong,
            },
            "&.Mui-focused": {
              backgroundColor: t.vars.palette.surface.base,
              boxShadow: `0 0 0 3px ${t.vars.palette.action.focus}`,
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: t.vars.palette.primary.main,
              borderWidth: 1,
            },
            "&.Mui-disabled .MuiOutlinedInput-notchedOutline": {
              borderColor: t.vars.palette.border.light,
            },
            "& .MuiInputAdornment-root": { color: t.vars.palette.text.secondary },
          }),
          input: { paddingBlock: 8.5, paddingInline: 12, height: "1.375em" },
          multiline: { padding: 0, "& textarea": { paddingBlock: 8.5, paddingInline: 12 } },
        },
      },
      MuiSelect: {
        defaultProps: { displayEmpty: true },
        styleOverrides: {
          icon: ({ theme: t }) => ({ color: t.vars.palette.text.secondary }),
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: ({ theme: t }) => ({
            backgroundColor: t.vars.palette.surface.base,
            borderRadius: 18,
            border: `1px solid ${t.vars.palette.border.light}`,
            boxShadow: "0 12px 32px rgba(15, 23, 42, 0.14)",
            ...t.applyStyles("dark", {
              backgroundColor: t.vars.palette.surface.high,
              boxShadow: "0 12px 32px rgba(0, 0, 0, 0.45)",
            }),
            marginTop: 6,
            minWidth: 180,
          }),
          list: { padding: 6, display: "flex", flexDirection: "column", gap: 3 },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: ({ theme: t }) => ({
            borderRadius: 12,
            minHeight: 34,
            fontSize: "0.875rem",
            paddingInline: 10,
            gap: 10,
            "& .MuiListItemIcon-root": { minWidth: 0, color: t.vars.palette.text.secondary },
            "&.Mui-selected": {
              backgroundColor: t.vars.palette.action.selected,
              "&:hover": { backgroundColor: t.vars.palette.action.selected },
            },
          }),
        },
      },
      MuiPopover: {
        styleOverrides: {
          paper: ({ theme: t }) => ({
            backgroundColor: t.vars.palette.surface.base,
            borderRadius: 18,
            border: `1px solid ${t.vars.palette.border.light}`,
            boxShadow: "0 12px 32px rgba(15, 23, 42, 0.14)",
            ...t.applyStyles("dark", {
              backgroundColor: t.vars.palette.surface.high,
              boxShadow: "0 12px 32px rgba(0, 0, 0, 0.45)",
            }),
          }),
        },
      },
      MuiChip: {
        styleOverrides: {
          root: ({ theme: t }) => ({
            fontWeight: 500,
            borderRadius: 999,
            backgroundColor: t.vars.palette.surface.highest,
            "&.MuiChip-colorPrimary": {
              backgroundColor: alpha(accent.main, 0.12),
              color: accent.main,
              ...t.applyStyles("dark", {
                backgroundColor: alpha(accent.light, 0.18),
                color: accent.light,
              }),
            },
            "&.MuiChip-colorSecondary, &.MuiChip-colorInfo": {
              backgroundColor: alpha(sky.main, 0.18),
              color: sky.light,
              ...t.applyStyles("light", { color: sky.dark }),
            },
            "&.MuiChip-colorSuccess": {
              backgroundColor: alpha(emerald.main, 0.16),
              color: emerald.dark,
              ...t.applyStyles("dark", { color: emerald.light }),
            },
            "&.MuiChip-colorWarning": {
              backgroundColor: alpha("#F8AA4B", 0.18),
              color: "#F8AA4B",
              ...t.applyStyles("light", { color: "#C67D1A" }),
            },
            "&.MuiChip-colorError": {
              backgroundColor: alpha("#F25E61", 0.18),
              color: "#F25E61",
              ...t.applyStyles("light", { color: "#D93F42" }),
            },
          }),
          sizeSmall: { height: 22, fontSize: "0.75rem" },
          outlined: ({ theme: t }) => ({
            backgroundColor: "transparent",
            borderColor: t.vars.palette.border.basic,
          }),
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: ({ theme: t }) => ({
            borderRadius: 12,
            paddingBlock: 6,
            "&.Mui-selected": {
              backgroundColor: t.vars.palette.surface.highest,
              "&:hover": { backgroundColor: t.vars.palette.surface.highest },
            },
          }),
        },
      },
      MuiListItemIcon: {
        styleOverrides: {
          root: ({ theme: t }) => ({
            minWidth: 32,
            color: t.vars.palette.text.secondary,
            "& svg": { fontSize: 18 },
          }),
        },
      },
      MuiListSubheader: {
        styleOverrides: {
          root: ({ theme: t }) => ({
            backgroundColor: "transparent",
            color: t.vars.palette.text.disabled,
            fontSize: "0.6875rem",
            fontWeight: 600,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            lineHeight: "28px",
            paddingInline: 10,
          }),
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: ({ theme: t }) => ({
            borderRadius: 20,
            backgroundColor: t.vars.palette.surface.base,
            border: `1px solid ${t.vars.palette.border.light}`,
            boxShadow: "0 24px 60px rgba(15, 23, 42, 0.22)",
            ...t.applyStyles("dark", {
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.55)",
            }),
            backgroundImage: "none",
          }),
        },
      },
      MuiDialogTitle: {
        styleOverrides: {
          root: { fontSize: "1rem", fontWeight: 600, padding: "20px 24px 8px" },
        },
      },
      MuiDialogContent: {
        styleOverrides: {
          root: { padding: "8px 24px 12px" },
        },
      },
      MuiDialogContentText: {
        styleOverrides: {
          root: { fontSize: "0.875rem" },
        },
      },
      MuiDialogActions: {
        styleOverrides: { root: { padding: "12px 24px 20px", gap: 6 } },
      },
      MuiTooltip: {
        defaultProps: { arrow: false, enterDelay: 400 },
        styleOverrides: {
          tooltip: ({ theme: t }) => ({
            backgroundColor: t.vars.palette.surface.highest,
            color: t.vars.palette.text.primary,
            fontSize: "0.75rem",
            fontWeight: 500,
            borderRadius: 10,
            border: `1px solid ${t.vars.palette.border.light}`,
            padding: "5px 8px",
          }),
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: ({ theme: t }) => ({
            borderBottomColor: t.vars.palette.border.light,
            padding: "10px 16px",
            fontSize: "0.875rem",
          }),
          head: ({ theme: t }) => ({
            fontWeight: 600,
            color: t.vars.palette.text.secondary,
            fontSize: "0.75rem",
            paddingBlock: 8,
            textTransform: "none",
            letterSpacing: 0,
            whiteSpace: "nowrap",
          }),
        },
      },
      MuiTableRow: {
        styleOverrides: {
          root: ({ theme: t }) => ({
            "&:last-child td": { borderBottom: 0 },
            "&.MuiTableRow-hover:hover": { backgroundColor: t.vars.palette.action.hover },
          }),
        },
      },
      MuiTablePagination: {
        defaultProps: {
          labelRowsPerPage: tr("Rows per page:"),
          labelDisplayedRows: ({ from, to, count }) =>
            count !== -1
              ? tr("{from}–{to} of {count}", { from, to, count })
              : tr("{from}–{to} of more than {to}", { from, to }),
          getItemAriaLabel: (type) => {
            if (type === "first") return tr("Go to first page");
            if (type === "last") return tr("Go to last page");
            if (type === "next") return tr("Go to next page");
            return tr("Go to previous page");
          },
        },
        styleOverrides: {
          root: ({ theme: t }) => ({
            borderTop: `1px solid ${t.vars.palette.border.light}`,
            color: t.vars.palette.text.secondary,
            fontSize: "0.8125rem",
          }),
          toolbar: { minHeight: 44 },
          selectLabel: { fontSize: "0.8125rem" },
          displayedRows: { fontSize: "0.8125rem" },
        },
      },
      MuiAlert: {
        styleOverrides: {
          root: { borderRadius: 14, fontSize: "0.8125rem", alignItems: "center" },
          icon: { fontSize: 18, alignItems: "center" },
          standard: ({ theme: t }) => ({
            color: t.vars.palette.text.primary,
            "&.MuiAlert-colorInfo": { backgroundColor: alpha(sky.main, 0.12) },
            "&.MuiAlert-colorWarning": { backgroundColor: alpha("#F8AA4B", 0.14) },
            "&.MuiAlert-colorError": { backgroundColor: alpha("#F25E61", 0.14) },
            "&.MuiAlert-colorSuccess": { backgroundColor: alpha(emerald.main, 0.14) },
          }),
          outlined: ({ theme: t }) => ({
            color: t.vars.palette.text.primary,
            borderColor: t.vars.palette.border.basic,
            "& .MuiAlert-icon": { color: t.vars.palette.text.secondary },
            "&.MuiAlert-colorError": {
              borderColor: t.vars.palette.error.main,
              backgroundColor: alpha("#F25E61", 0.08),
              "& .MuiAlert-icon, & .MuiAlertTitle-root": { color: t.vars.palette.error.main },
            },
          }),
        },
      },
      MuiSwitch: {
        defaultProps: { size: "small" },
        styleOverrides: {
          root: ({ theme: t }) => ({
            width: 40,
            height: 24,
            padding: 0,
            "& .MuiSwitch-switchBase": {
              padding: 3,
              "&.Mui-checked": {
                transform: "translateX(16px)",
                color: "#fff",
                "& + .MuiSwitch-track": {
                  opacity: 1,
                  backgroundColor: t.vars.palette.primary.main,
                },
              },
              "&.Mui-disabled + .MuiSwitch-track": { opacity: 0.4 },
            },
            "& .MuiSwitch-thumb": {
              width: 18,
              height: 18,
              boxShadow: "0 1px 3px rgba(0, 0, 0, 0.24)",
            },
          }),
          track: ({ theme: t }) => ({
            borderRadius: 12,
            opacity: 1,
            backgroundColor: "rgba(15, 23, 42, 0.16)",
            ...t.applyStyles("dark", {
              backgroundColor: "rgba(255, 255, 255, 0.2)",
            }),
          }),
        },
      },
      MuiCheckbox: {
        defaultProps: { size: "small" },
        styleOverrides: {
          root: ({ theme: t }) => ({ color: t.vars.palette.text.secondary, padding: 6 }),
        },
      },
      MuiRadio: {
        defaultProps: { size: "small" },
        styleOverrides: {
          root: ({ theme: t }) => ({ color: t.vars.palette.text.secondary, padding: 6 }),
        },
      },
      MuiFormControlLabel: {
        styleOverrides: {
          root: { marginLeft: -4, marginRight: 0 },
          label: { fontSize: "0.875rem", marginLeft: 6 },
        },
      },
      MuiTabs: {
        styleOverrides: {
          root: { minHeight: 36 },
          indicator: { height: 2, borderRadius: 999 },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: {
            minHeight: 36,
            textTransform: "none",
            fontWeight: 500,
            fontSize: "0.875rem",
            paddingInline: 12,
            minWidth: 0,
          },
        },
      },
      MuiDivider: {
        styleOverrides: {
          root: ({ theme: t }) => ({ borderColor: t.vars.palette.border.light }),
        },
      },
      MuiLinearProgress: {
        styleOverrides: {
          root: ({ theme: t }) => ({
            borderRadius: 999,
            backgroundColor: t.vars.palette.surface.highest,
          }),
        },
      },
      MuiAvatar: {
        styleOverrides: {
          root: ({ theme: t }) => ({
            backgroundColor: t.vars.palette.surface.highest,
            color: t.vars.palette.text.primary,
            fontWeight: 600,
          }),
        },
      },
      MuiLink: {
        defaultProps: { underline: "hover" },
      },
      MuiSkeleton: {
        styleOverrides: {
          root: ({ theme: t }) => ({ backgroundColor: t.vars.palette.surface.high }),
        },
      },
    },
  });
}

export const theme = createWebTheme();
