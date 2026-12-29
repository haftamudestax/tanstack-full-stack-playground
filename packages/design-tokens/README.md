# @playground/design-tokens

The design values shared by every app. Plain TypeScript: no React, MUI, TanStack or browser APIs.

## Structure

| File                 | Exports                                          |
| -------------------- | ------------------------------------------------ |
| `src/tokens.ts`      | `designTokens`: the official brand values        |
| `src/colors.ts`      | `colors` (alias of `designTokens.color`)         |
| `src/shape.ts`       | `radius` (alias of `designTokens.radius`)        |
| `src/spacing.ts`     | `spacing` (alias), `spacingSteps`                |
| `src/shadows.ts`     | `shadows` (alias of `designTokens.shadow`)       |
| `src/typography.ts`  | `typography`: fonts, sizes, weights, text styles |
| `src/breakpoints.ts` | `breakpoints`                                    |
| `src/z-index.ts`     | `zIndex`                                         |

## Official brand values

These are authoritative. Change them only as a deliberate brand decision.

| Color         | Value     | Color           | Value     |
| ------------- | --------- | --------------- | --------- |
| `brand`       | `#D99B16` | `surfaceAlt`    | `#FFF4D9` |
| `brandAccent` | `#F7B733` | `border`        | `#F1E5CA` |
| `brandDark`   | `#9F6D0C` | `text`          | `#171717` |
| `brandSoft`   | `#FFF0CC` | `textSecondary` | `#625943` |
| `black`       | `#171717` | `success`       | `#D99B16` |
| `white`       | `#FFFFFF` | `warning`       | `#D97706` |
| `background`  | `#FFFAF0` | `error`         | `#C2410C` |
| `surface`     | `#FFFFFF` | `info`          | `#9F6D0C` |

`success` is brand yellow on purpose: the identity has no green.

- **Radius:** small 8, medium 12, large 20, pill 999 (pixels).
- **Spacing:** unit 8. Steps 1, 2, 3, 4, 6, 8 give 8, 16, 24, 32, 48, 64px.
- **Shadows:** card `0 8px 30px rgba(55, 42, 16, 0.08)`, elevated `0 16px 48px rgba(55, 42, 16, 0.14)`.

## Other scales

- **Breakpoints:** `xs` 0 (mobile), `sm` 600 (large phones, portrait tablets), `md` 900 (landscape
  tablets, small laptops), `lg` 1200 (desktop), `xl` 1536 (large desktop).
- **Z-index:** app bar 1100, drawer 1200, modal 1300, popover 1350, snackbar 1400, tooltip 1500.

## Usage

```ts
import { colors, radius, spacing, spacingSteps } from "@playground/design-tokens";

colors.brand; // "#D99B16"
radius.large; // 20
spacingSteps.map((step) => step * spacing.unit); // [8, 16, 24, 32, 48, 64]
```

Inside React components, prefer the theme (`theme.palette`, `theme.spacing`, `theme.radius`) over
importing tokens directly.

## Adding a token

1. Add the value to the file for its category. A new brand color, radius or shadow goes in
   `src/tokens.ts`; the alias picks it up.
2. Export a new category from `src/index.ts`.
3. If MUI should use it, map it in `packages/ui/src/theme/`.
4. Update `test/tokens.test.ts`, which pins the official values.
