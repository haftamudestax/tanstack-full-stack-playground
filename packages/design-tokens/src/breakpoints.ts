/**
 * Minimum viewport widths in pixels, mobile first.
 *
 * - xs: mobile
 * - sm: large phones and tablets in portrait
 * - md: tablets in landscape and small laptops
 * - lg: desktop
 * - xl: large desktop
 */
export const breakpoints = {
  xs: 0,
  sm: 600,
  md: 900,
  lg: 1200,
  xl: 1536,
} as const;

export type BreakpointToken = keyof typeof breakpoints;
