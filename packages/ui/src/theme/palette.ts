import { colors } from "@playground/design-tokens";
import { alpha, type PaletteOptions } from "@mui/material/styles";

// Dark text goes on the yellows: white on `brand` is only about 2.4:1, below readable contrast.
export const palette: PaletteOptions = {
  mode: "light",
  common: { black: colors.black, white: colors.white },
  primary: {
    main: colors.brand,
    light: colors.brandAccent,
    dark: colors.brandDark,
    contrastText: colors.text,
  },
  secondary: {
    main: colors.brandAccent,
    light: colors.brandSoft,
    dark: colors.brand,
    contrastText: colors.text,
  },
  success: { main: colors.success, contrastText: colors.text },
  warning: { main: colors.warning, contrastText: colors.text },
  error: { main: colors.error, contrastText: colors.white },
  info: { main: colors.info, contrastText: colors.white },
  background: {
    default: colors.background,
    paper: colors.surface,
    soft: colors.brandSoft,
    surfaceAlt: colors.surfaceAlt,
  },
  text: {
    primary: colors.text,
    secondary: colors.textSecondary,
    disabled: alpha(colors.text, 0.38),
  },
  divider: colors.border,
  action: {
    active: colors.textSecondary,
    hover: alpha(colors.brand, 0.08),
    selected: alpha(colors.brand, 0.16),
    focus: alpha(colors.brand, 0.2),
    disabled: alpha(colors.text, 0.38),
    disabledBackground: alpha(colors.text, 0.12),
  },
};
