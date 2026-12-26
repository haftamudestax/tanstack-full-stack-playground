import { colors, spacing } from "@playground/design-tokens";
import { theme } from "@playground/ui";
import { describe, expect, it } from "vitest";

describe("Shared MUI theme", () => {
  it("takes its values from the design tokens", () => {
    expect(theme.palette.primary.main).toBe(colors.primary.main);
    expect(theme.palette.background.default).toBe(colors.background.default);
    expect(theme.spacing(2)).toBe(`${2 * spacing.unit}px`);
  });
});
