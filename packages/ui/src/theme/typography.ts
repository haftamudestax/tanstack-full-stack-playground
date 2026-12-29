import { breakpoints as breakpointTokens, typography as tokens } from "@playground/design-tokens";
import type { TypographyVariantsOptions } from "@mui/material/styles";

type Style = (typeof tokens.styles)[keyof typeof tokens.styles];

const wide = `@media (min-width:${breakpointTokens.md}px)`;

function variant(style: Style) {
  if (!("fontSizeWide" in style)) return style;

  const { fontSizeWide, ...base } = style;
  return { ...base, [wide]: { fontSize: fontSizeWide } };
}

export const typography: TypographyVariantsOptions = {
  fontFamily: tokens.fontFamily.body,
  fontFamilyMono: tokens.fontFamily.mono,
  fontWeightRegular: tokens.fontWeight.regular,
  fontWeightMedium: tokens.fontWeight.medium,
  fontWeightBold: tokens.fontWeight.bold,
  h1: variant(tokens.styles.h1),
  h2: variant(tokens.styles.h2),
  h3: variant(tokens.styles.h3),
  h4: variant(tokens.styles.h4),
  h5: variant(tokens.styles.h5),
  h6: variant(tokens.styles.h6),
  subtitle1: variant(tokens.styles.subtitle1),
  subtitle2: variant(tokens.styles.subtitle2),
  body1: variant(tokens.styles.body1),
  body2: variant(tokens.styles.body2),
  button: { ...tokens.styles.button, textTransform: "none" },
  caption: variant(tokens.styles.caption),
  overline: { ...tokens.styles.overline, textTransform: "uppercase" },
};
