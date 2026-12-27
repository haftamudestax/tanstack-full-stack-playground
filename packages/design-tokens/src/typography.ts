const fontFamily = {
  display: "'Bricolage Grotesque', 'Segoe UI', sans-serif",
  body: "'IBM Plex Sans', 'Segoe UI', sans-serif",
  mono: "'IBM Plex Mono', ui-monospace, monospace",
} as const;

const fontWeight = { regular: 400, medium: 500, bold: 700, heavy: 800 } as const;

const fontSize = {
  xs: "0.75rem",
  sm: "0.875rem",
  md: "1rem",
  lg: "1.125rem",
  xl: "1.25rem",
  "2xl": "1.5rem",
  "3xl": "1.875rem",
  "4xl": "2.25rem",
  "5xl": "2.75rem",
  "6xl": "3.5rem",
} as const;

const lineHeight = { tight: 1.1, snug: 1.3, normal: 1.6 } as const;

const letterSpacing = { tight: "-0.02em", normal: "0em", wide: "0.02em", caps: "0.08em" } as const;

const heading = {
  fontFamily: fontFamily.display,
  fontWeight: fontWeight.heavy,
} as const;

const text = {
  fontFamily: fontFamily.body,
  letterSpacing: letterSpacing.normal,
} as const;

/**
 * Text styles. `fontSize` is the mobile size; `fontSizeWide`, where present, applies from the
 * `md` breakpoint up. Colors are not set here: they come from the color tokens.
 */
const styles = {
  h1: {
    ...heading,
    fontSize: fontSize["5xl"],
    fontSizeWide: fontSize["6xl"],
    lineHeight: lineHeight.tight,
    letterSpacing: letterSpacing.tight,
  },
  h2: {
    ...heading,
    fontSize: fontSize["3xl"],
    fontSizeWide: fontSize["4xl"],
    lineHeight: lineHeight.tight,
    letterSpacing: letterSpacing.tight,
  },
  h3: {
    ...heading,
    fontSize: fontSize["2xl"],
    fontSizeWide: fontSize["3xl"],
    lineHeight: lineHeight.snug,
    letterSpacing: letterSpacing.tight,
  },
  h4: {
    ...heading,
    fontSize: fontSize["2xl"],
    lineHeight: lineHeight.snug,
    letterSpacing: letterSpacing.normal,
  },
  h5: {
    ...heading,
    fontSize: fontSize.xl,
    lineHeight: lineHeight.snug,
    letterSpacing: letterSpacing.normal,
  },
  h6: {
    ...heading,
    fontSize: fontSize.lg,
    lineHeight: lineHeight.snug,
    letterSpacing: letterSpacing.normal,
  },
  subtitle1: {
    ...text,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.medium,
    lineHeight: lineHeight.normal,
  },
  subtitle2: {
    ...text,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    lineHeight: lineHeight.normal,
  },
  body1: {
    ...text,
    fontSize: fontSize.md,
    fontWeight: fontWeight.regular,
    lineHeight: lineHeight.normal,
  },
  body2: {
    ...text,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.regular,
    lineHeight: lineHeight.normal,
  },
  button: {
    ...text,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    lineHeight: lineHeight.normal,
    letterSpacing: letterSpacing.wide,
  },
  caption: {
    ...text,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.regular,
    lineHeight: lineHeight.normal,
  },
  overline: {
    ...text,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    lineHeight: lineHeight.normal,
    letterSpacing: letterSpacing.caps,
  },
} as const;

export const typography = {
  fontFamily,
  fontWeight,
  fontSize,
  lineHeight,
  letterSpacing,
  styles,
} as const;

export type TextStyleToken = keyof typeof styles;
