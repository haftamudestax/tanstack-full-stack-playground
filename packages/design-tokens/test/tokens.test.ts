import { describe, expect, it } from "vitest";

import { colors, designTokens, radius, shadows, spacing, spacingSteps, zIndex } from "../src";

describe("Official design tokens", () => {
  it("keeps the official colors exactly", () => {
    expect(colors).toStrictEqual({
      brand: "#D99B16",
      brandAccent: "#F7B733",
      brandDark: "#9F6D0C",
      brandSoft: "#FFF0CC",
      black: "#171717",
      white: "#FFFFFF",
      background: "#FFFAF0",
      surface: "#FFFFFF",
      surfaceAlt: "#FFF4D9",
      border: "#F1E5CA",
      text: "#171717",
      textSecondary: "#625943",
      success: "#D99B16",
      warning: "#D97706",
      error: "#C2410C",
      info: "#9F6D0C",
    });
  });

  it("keeps the official radius values", () => {
    expect(radius).toStrictEqual({ small: 8, medium: 12, large: 20, pill: 999 });
  });

  it("uses an 8px spacing unit", () => {
    expect(spacing.unit).toBe(8);
    expect(spacingSteps.map((step) => step * spacing.unit)).toEqual([8, 16, 24, 32, 48, 64]);
  });

  it("keeps the official shadows exactly", () => {
    expect(shadows).toStrictEqual({
      card: "0 8px 30px rgba(55, 42, 16, 0.08)",
      elevated: "0 16px 48px rgba(55, 42, 16, 0.14)",
    });
  });

  it("exports aliases that reference the original objects", () => {
    expect(colors).toBe(designTokens.color);
    expect(radius).toBe(designTokens.radius);
    expect(spacing).toBe(designTokens.spacing);
    expect(shadows).toBe(designTokens.shadow);
  });

  it("stacks the floating layers in order", () => {
    const { appBar, drawer, modal, popover, snackbar, tooltip } = zIndex;
    const layers = [appBar, drawer, modal, popover, snackbar, tooltip];

    expect(layers).toEqual([...layers].sort((a, b) => a - b));
  });
});
