import { designTokens } from "./tokens";

/** Base spacing unit in pixels. Layout spacing is expressed as multiples of it. */
export const spacing = designTokens.spacing;

/** The multiples of the base unit used for layout: 8, 16, 24, 32, 48 and 64px. */
export const spacingSteps = [1, 2, 3, 4, 6, 8] as const;

export type SpacingStep = (typeof spacingSteps)[number];
