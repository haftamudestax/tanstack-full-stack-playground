import { shadows as tokens } from "@playground/design-tokens";
import type { Shadows } from "@mui/material/styles";

/**
 * MUI needs 25 elevation levels, but the brand has two shadows:
 * levels 1-3 are cards, level 4 and above are raised surfaces and overlays.
 */
export const shadows = Array.from({ length: 25 }, (_, elevation) => {
  if (elevation === 0) return "none";
  return elevation <= 3 ? tokens.card : tokens.elevated;
}) as Shadows;
