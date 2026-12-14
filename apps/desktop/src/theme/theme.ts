import { createTheme, alpha } from "@mui/material/styles";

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
    /** Neutral filled button (`button-regular`); `contained` is reserved for the primary action. */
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
  high: "#F5F7FA",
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

/** Control heights shared by buttons, inputs, list rows. */
export const sizes = {
  control: 32,
  input: 38,
  row: 40,
  tile: 40,
  tileSmall: 32,
  sidebar: 160,
  panel: 360,
  topbar: 44,
} as const;

export const theme = createTheme({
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
    body1: { fontSize: "0.875rem", lineHeight: 1.5 },
    body2: { fontSize: "0.8125rem", lineHeight: 1.5 },
    caption: { fontSize: "0.75rem", lineHeight: 1.4 },
    button: { textTransform: "none", fontWeight: 500, fontSize: "0.8125rem" },
    overline: { letterSpacing: "0.04em", fontWeight: 600, fontSize: "0.6875rem" },
  },
  components: {
    MuiButtonBase: {
      defaultProps: {
        disableRipple: true,
        disableTouchRipple: true,
      },
    },
    MuiTypography: {
      styleOverrides: {
        // An inline `<span>` cannot clip, so an ellipsised line must lay out as a block.
        noWrap: { display: "block" },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        html: { backgroundColor: "transparent" },
        body: { minHeight: "100vh", backgroundColor: "transparent" },
        code: { fontFamily: monoFontFamily },
        "::selection": { backgroundColor: alpha(accent.main, 0.28) },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true, size: "small" },
      styleOverrides: {
        root: ({ theme: t }) => ({
          boxSizing: "border-box",
          borderRadius: 999,
          minHeight: sizes.control,
          paddingBlock: 0,
          paddingInline: 12,
          gap: 6,
          lineHeight: 1.2,
          transition:
            "background-color 180ms cubic-bezier(0.2, 0, 0, 1), box-shadow 180ms cubic-bezier(0.2, 0, 0, 1), border-color 180ms cubic-bezier(0.2, 0, 0, 1), transform 140ms cubic-bezier(0.2, 0, 0, 1), opacity 140ms ease",
          "&:active:not(.Mui-disabled)": {
            transform: "scale(0.98)",
          },
          "& .MuiButton-startIcon": { marginRight: 0, marginLeft: -2 },
          "& .MuiButton-endIcon": { marginLeft: 0, marginRight: -4 },
          "& .MuiButton-startIcon > *:nth-of-type(1), & .MuiButton-endIcon > *:nth-of-type(1)": {
            fontSize: 18,
          },
          variants: [
            {
              props: { variant: "tonal" },
              style: {
                backgroundColor: t.vars.palette.surface.high,
                border: `1px solid ${t.vars.palette.border.light}`,
                boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
                color: t.vars.palette.text.primary,
                "&:hover": {
                  backgroundColor: t.vars.palette.surface.highest,
                  borderColor: t.vars.palette.border.basic,
                },
                "&:active:not(.Mui-disabled)": {
                  backgroundColor: t.vars.palette.action.selected,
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
          "&:active:not(.Mui-disabled)": { boxShadow: "0 1px 4px rgba(0, 113, 227, 0.22)" },
          "&.Mui-disabled": { boxShadow: "none" },
        },
        sizeSmall: { height: sizes.control, minHeight: sizes.control, paddingBlock: 0, paddingInline: 12 },
        sizeMedium: { height: 36, minHeight: 36, paddingBlock: 0, paddingInline: 16 },
        sizeLarge: { height: 40, minHeight: 40, paddingBlock: 0, paddingInline: 20, fontSize: "0.875rem" },
        outlined: ({ theme: t }) => ({
          borderColor: t.vars.palette.border.basic,
          color: t.vars.palette.text.primary,
          "&:hover": {
            borderColor: t.vars.palette.border.strong,
            backgroundColor: t.vars.palette.action.hover,
          },
          "&:active:not(.Mui-disabled)": {
            backgroundColor: t.vars.palette.action.selected,
          },
        }),
        text: ({ theme: t }) => ({
          color: t.vars.palette.text.primary,
          "&:hover": { backgroundColor: t.vars.palette.action.hover },
          "&:active:not(.Mui-disabled)": { backgroundColor: t.vars.palette.action.selected },
        }),
      },
    },
    MuiIconButton: {
      defaultProps: { size: "small" },
      styleOverrides: {
        root: ({ theme: t }) => ({
          borderRadius: 999,
          color: t.vars.palette.text.secondary,
          transition:
            "background-color 180ms cubic-bezier(0.2, 0, 0, 1), color 180ms cubic-bezier(0.2, 0, 0, 1), transform 140ms cubic-bezier(0.2, 0, 0, 1)",
          "&:hover": {
            backgroundColor: t.vars.palette.action.hover,
            color: t.vars.palette.text.primary,
          },
          "&:active:not(.Mui-disabled)": {
            backgroundColor: t.vars.palette.action.selected,
            transform: "scale(0.94)",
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
          boxSizing: "border-box",
          height: sizes.control,
          alignItems: "center",
          backgroundColor: t.vars.palette.surface.high,
          border: `1px solid ${t.vars.palette.border.light}`,
          borderRadius: 999,
          padding: 2,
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
          height: sizes.control - 6,
          minHeight: sizes.control - 6,
          padding: "0 10px",
          color: t.vars.palette.text.secondary,
          textTransform: "none",
          fontWeight: 500,
          transition:
            "background-color 180ms cubic-bezier(0.2, 0, 0, 1), color 180ms cubic-bezier(0.2, 0, 0, 1), box-shadow 180ms cubic-bezier(0.2, 0, 0, 1)",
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
        outlined: ({ theme: t }) => ({
          borderColor: t.vars.palette.border.light,
        }),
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
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
        size: "small",
        fullWidth: true,
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: { fontSize: "0.875rem" },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme: t }) => ({
          borderRadius: 14,
          backgroundColor: t.vars.palette.surface.base,
          fontSize: "0.875rem",
          transition:
            "background-color 180ms cubic-bezier(0.2, 0, 0, 1), box-shadow 180ms cubic-bezier(0.2, 0, 0, 1)",
          "&.MuiInputBase-multiline": { borderRadius: 14, padding: "8.5px 12px" },
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: t.vars.palette.border.basic,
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
          "& .MuiInputAdornment-root": { color: t.vars.palette.text.secondary },
          "& .MuiInputBase-inputAdornedStart": { paddingLeft: 0 },
        }),
        input: {
          paddingBlock: 8.5,
          paddingInline: 12,
          "&.MuiInputBase-inputMultiline": { padding: 0 },
        },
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
          flexShrink: 0,
          minHeight: 32,
          fontSize: "0.875rem",
          paddingInline: 10,
          gap: 10,
          transition: "background-color 160ms cubic-bezier(0.2, 0, 0, 1), color 160ms ease",
          "&:active": { backgroundColor: t.vars.palette.action.selected },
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
    MuiAutocomplete: {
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
        option: { borderRadius: 12, flexShrink: 0, minHeight: 32, fontSize: "0.875rem" },
        listbox: { padding: 6, display: "flex", flexDirection: "column", gap: 3 },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: ({ theme: t }) => ({
          fontWeight: 500,
          borderRadius: 999,
          backgroundColor: t.vars.palette.surface.highest,
          "&.MuiChip-filled.MuiChip-colorPrimary": {
            backgroundColor: alpha(accent.main, 0.12),
            color: accent.main,
            "&:hover": { backgroundColor: alpha(accent.main, 0.2) },
            ...t.applyStyles("dark", {
              backgroundColor: alpha(accent.light, 0.18),
              color: accent.light,
            }),
          },
          "&.MuiChip-filled.MuiChip-colorSuccess": {
            backgroundColor: alpha(emerald.main, 0.16),
            color: emerald.dark,
            "&:hover": { backgroundColor: alpha(emerald.main, 0.24) },
            ...t.applyStyles("dark", { color: emerald.light }),
          },
          "&.MuiChip-filled.MuiChip-colorSecondary, &.MuiChip-filled.MuiChip-colorInfo": {
            backgroundColor: alpha(sky.main, 0.18),
            color: sky.light,
            ...t.applyStyles("light", { color: sky.dark }),
          },
          "&.MuiChip-filled.MuiChip-colorWarning": {
            backgroundColor: alpha("#F8AA4B", 0.18),
            color: "#F8AA4B",
            ...t.applyStyles("light", { color: "#C67D1A" }),
          },
          "&.MuiChip-filled.MuiChip-colorError": {
            backgroundColor: alpha("#F25E61", 0.18),
            color: "#F25E61",
            ...t.applyStyles("light", { color: "#D93F42" }),
          },
          "& .MuiChip-icon, & .MuiChip-deleteIcon": { color: "inherit" },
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
          paddingBlock: 5,
          marginBottom: 3,
          transition:
            "background-color 180ms cubic-bezier(0.2, 0, 0, 1), color 180ms cubic-bezier(0.2, 0, 0, 1), box-shadow 180ms cubic-bezier(0.2, 0, 0, 1)",
          "&:active": { backgroundColor: t.vars.palette.action.selected },
          "&:last-child": { marginBottom: 0 },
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
        }),
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: { fontSize: "1rem", fontWeight: 600, padding: "20px 24px 8px" },
      },
    },
    MuiDialogActions: {
      styleOverrides: { root: { padding: "12px 24px 20px", gap: 4 } },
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
          padding: "10px 12px",
          fontSize: "0.875rem",
        }),
        head: ({ theme: t }) => ({
          fontWeight: 600,
          color: t.vars.palette.text.secondary,
          fontSize: "0.8125rem",
          paddingBlock: 8,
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
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          fontSize: "0.8125rem",
          alignItems: "center",
          padding: "8px 14px",
        },
        icon: { marginRight: 10, padding: 0, fontSize: 18 },
        message: { padding: 0 },
        action: {
          padding: 0,
          marginRight: -4,
          display: "flex",
          alignItems: "center",
          gap: 4,
        },
        standard: ({ theme: t }) => ({
          color: t.vars.palette.text.primary,
          border: `1px solid ${t.vars.palette.border.light}`,
          "&.MuiAlert-colorInfo": { backgroundColor: alpha(accent.main, 0.08) },
          "&.MuiAlert-colorWarning": { backgroundColor: alpha("#F8AA4B", 0.12) },
          "&.MuiAlert-colorError": { backgroundColor: alpha("#F25E61", 0.11) },
          "&.MuiAlert-colorSuccess": { backgroundColor: alpha(emerald.main, 0.11) },
        }),
        outlined: ({ theme: t }) => ({
          borderRadius: 16,
          backgroundColor: t.vars.palette.surface.base,
          color: t.vars.palette.text.primary,
        }),
        filled: {
          "& .MuiAlert-action .MuiIconButton-root": { color: "inherit" },
        },
      },
    },
    MuiSwitch: {
      defaultProps: { size: "small" },
      styleOverrides: {
        root: {
          width: 40,
          height: 24,
          padding: 0,
          "& .MuiSwitch-switchBase": {
            padding: 3,
            "&.Mui-checked": {
              transform: "translateX(16px)",
              color: "#fff",
              "& + .MuiSwitch-track": { opacity: 1 },
            },
          },
          "& .MuiSwitch-thumb": {
            width: 18,
            height: 18,
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.24)",
          },
        },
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
    MuiBreadcrumbs: {
      styleOverrides: {
        separator: ({ theme: t }) => ({
          color: t.vars.palette.text.disabled,
          marginInline: 4,
        }),
      },
    },
  },
});
