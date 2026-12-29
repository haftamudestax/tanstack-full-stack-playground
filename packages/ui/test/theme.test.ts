import { breakpoints, colors, shadows, typography, zIndex } from "@playground/design-tokens";
import { describe, expect, it } from "vitest";

import { buildMeTheme, createBuildMeTheme } from "../src";

describe("Shared MUI theme", () => {
  it("maps the palette to the official colors", () => {
    const { palette } = buildMeTheme;

    expect(palette.primary).toMatchObject({
      main: colors.brand,
      light: colors.brandAccent,
      dark: colors.brandDark,
    });
    expect(palette.secondary.main).toBe(colors.brandAccent);
    expect(palette.background).toMatchObject({
      default: colors.background,
      paper: colors.surface,
      soft: colors.brandSoft,
      surfaceAlt: colors.surfaceAlt,
    });
    expect(palette.text).toMatchObject({
      primary: colors.text,
      secondary: colors.textSecondary,
    });
    expect(palette.divider).toBe(colors.border);
    expect(palette.success.main).toBe(colors.success);
    expect(palette.warning.main).toBe(colors.warning);
    expect(palette.error.main).toBe(colors.error);
    expect(palette.info.main).toBe(colors.info);
    expect(palette.common).toMatchObject({ black: colors.black, white: colors.white });
  });

  it("uses the official radius values and 8px spacing", () => {
    expect(buildMeTheme.shape.borderRadius).toBe(12);
    expect(buildMeTheme.radius).toStrictEqual({ small: 8, medium: 12, large: 20, pill: 999 });
    expect([1, 2, 3, 4].map((step) => buildMeTheme.spacing(step))).toEqual([
      "8px",
      "16px",
      "24px",
      "32px",
    ]);
  });

  it("uses only the two official shadows", () => {
    expect(buildMeTheme.shadows).toHaveLength(25);
    expect(buildMeTheme.shadows[1]).toBe(shadows.card);
    expect(buildMeTheme.shadows[24]).toBe(shadows.elevated);
    expect(new Set(buildMeTheme.shadows)).toEqual(
      new Set(["none", shadows.card, shadows.elevated]),
    );
  });

  it("takes typography, breakpoints and layers from the tokens", () => {
    expect(buildMeTheme.typography.fontFamily).toBe(typography.fontFamily.body);
    expect(buildMeTheme.typography.h1.fontFamily).toBe(typography.fontFamily.display);
    expect(buildMeTheme.typography.body1.fontSize).toBe(typography.styles.body1.fontSize);
    expect(buildMeTheme.breakpoints.values).toEqual(breakpoints);
    expect(buildMeTheme.zIndex).toMatchObject(zIndex);
  });

  it("defines overrides for the shared MUI components", () => {
    const overridden = Object.keys(buildMeTheme.components ?? {});

    expect(overridden).toEqual(
      expect.arrayContaining([
        "MuiButton",
        "MuiTextField",
        "MuiOutlinedInput",
        "MuiInputLabel",
        "MuiCard",
        "MuiCardContent",
        "MuiPaper",
        "MuiDialog",
        "MuiDialogTitle",
        "MuiDialogContent",
        "MuiDialogActions",
        "MuiLinearProgress",
        "MuiCircularProgress",
        "MuiTooltip",
        "MuiAppBar",
        "MuiDrawer",
        "MuiSnackbar",
      ]),
    );
  });

  it("can be extended without losing the defaults", () => {
    const extended = createBuildMeTheme({ typography: { h1: { fontWeight: 500 } } });

    expect(extended.typography.h1.fontWeight).toBe(500);
    expect(extended.palette.primary.main).toBe(colors.brand);
  });
});
