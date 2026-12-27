import "./augmentation";

import { spacing, zIndex } from "@playground/design-tokens";
import { createTheme, type Theme, type ThemeOptions } from "@mui/material/styles";

import { breakpoints } from "./breakpoints";
import { components } from "./components";
import { palette } from "./palette";
import { shadows } from "./shadows";
import { radius, shape } from "./shape";
import { typography } from "./typography";

const themeOptions: ThemeOptions = {
  palette,
  typography,
  shape,
  radius,
  breakpoints,
  shadows,
  components,
  spacing: spacing.unit,
  zIndex: { ...zIndex },
};

/** Builds the shared theme. Pass options to extend it; they are deep-merged over the defaults. */
export function createBuildMeTheme(overrides: ThemeOptions = {}): Theme {
  return createTheme(themeOptions, overrides);
}

export const buildMeTheme = createBuildMeTheme();
