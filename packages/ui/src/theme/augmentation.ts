import type { radius } from "@playground/design-tokens";
import type { CSSProperties } from "react";

declare module "@mui/material/styles" {
  interface TypeBackground {
    /** `brandSoft`: highlight backgrounds and hover states. */
    soft: string;
    /** `surfaceAlt`: tinted panels. */
    surfaceAlt: string;
  }

  interface Theme {
    /** Corner radii in pixels. `shape.borderRadius` is `radius.medium`. */
    radius: typeof radius;
  }

  interface ThemeOptions {
    radius?: typeof radius;
  }

  interface ZIndex {
    popover: number;
  }

  interface TypographyVariants {
    fontFamilyMono: CSSProperties["fontFamily"];
  }

  interface TypographyVariantsOptions {
    fontFamilyMono?: CSSProperties["fontFamily"];
  }
}

export {};
