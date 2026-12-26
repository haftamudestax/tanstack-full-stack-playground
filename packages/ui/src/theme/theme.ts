import { createTheme } from "@mui/material/styles";
import {
  breakpoints,
  colors,
  shadows,
  shape,
  spacing,
  typography,
} from "@playground/design-tokens";

const heading = {
  fontFamily: typography.fontFamily.display,
  fontWeight: typography.fontWeight.heavy,
  lineHeight: typography.lineHeight.tight,
};

export const theme = createTheme({
  palette: {
    primary: {
      main: colors.primary.main,
      light: colors.primary.light,
      dark: colors.primary.dark,
      contrastText: colors.primary.contrast,
    },
    secondary: {
      main: colors.secondary.main,
      light: colors.secondary.light,
      dark: colors.secondary.dark,
      contrastText: colors.secondary.contrast,
    },
    background: { default: colors.background.default, paper: colors.background.paper },
    text: { primary: colors.text.primary, secondary: colors.text.secondary },
    divider: colors.border,
  },
  breakpoints: { values: breakpoints },
  spacing: spacing.unit,
  shape: { borderRadius: shape.borderRadius },
  typography: {
    fontFamily: typography.fontFamily.body,
    h1: { ...heading, fontSize: typography.fontSize.display },
    h2: { ...heading, fontSize: typography.fontSize.xl },
    h3: { ...heading, fontSize: typography.fontSize.lg },
    body1: { fontSize: typography.fontSize.md, lineHeight: typography.lineHeight.normal },
    body2: { fontSize: typography.fontSize.sm, lineHeight: typography.lineHeight.normal },
  },
});

theme.shadows[1] = shadows.sm;
theme.shadows[2] = shadows.md;
theme.shadows[3] = shadows.lg;
