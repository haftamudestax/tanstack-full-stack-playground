# @playground/ui

The shared Material UI theme, theme provider and components. Import everything from the package root.

## Theme

`src/theme/` turns `@playground/design-tokens` into an MUI theme: `palette.ts`, `typography.ts`,
`shape.ts`, `breakpoints.ts`, `shadows.ts`, `components.ts` (overrides and defaults), `createTheme.ts`
and `augmentation.ts` (the extra theme fields).

- **Palette:** `primary` is brand (light: accent, dark: brand dark), `secondary` is accent, and
  `success`, `warning`, `error`, `info`, `divider`, `text` map to the tokens of the same meaning.
  `background.soft` is brand soft and `background.surfaceAlt` is surface alternative.
- **Shape:** `shape.borderRadius` is the medium radius. All four are on `theme.radius`.
- **Spacing:** `theme.spacing(1)` is 8px.
- **Shadows:** elevations 1-3 are the card shadow, 4-24 the elevated shadow.
- **Z-index:** `theme.zIndex`, including `theme.zIndex.popover`.
- **Contrast:** text on the yellows is dark, because white on brand is hard to read. Outlined and
  text buttons have dark labels, with the brand or accent color as border or underline.

### Extending

To change every app, edit the matching file in `src/theme/`. For one app, build a variant:

```ts
import { createBuildMeTheme } from "@playground/ui";

const compactTheme = createBuildMeTheme({
  components: { MuiButton: { defaultProps: { size: "small" } } },
});
```

`AppThemeProvider` always applies the default `buildMeTheme`; wrap a variant in MUI's
`ThemeProvider` where it is needed.

## AppThemeProvider

Render it once at the root of an app. It adds the theme, `CssBaseline` and a per-render Emotion
cache, so it is safe with server rendering.

```tsx
import { AppThemeProvider } from "@playground/ui";

<AppThemeProvider>
  <App />
</AppThemeProvider>;
```

## Components

```tsx
import {
  BrandButton,
  BrandCard,
  BrandInput,
  BrandModal,
  BrandProgress,
  BrandTextArea,
} from "@playground/ui";
```

| Component       | Main props                                                                                 |
| --------------- | ------------------------------------------------------------------------------------------ |
| `BrandButton`   | `variant`, `color`, `size`, `disabled`, `loading`, `startIcon`, `endIcon`, `fullWidth`     |
| `BrandInput`    | `label` (required), `type`, `helperText`, `errorMessage`, `required`, `fullWidth`          |
| `BrandTextArea` | `label` (required), `helperText`, `errorMessage`, `minRows` (3), `maxRows`                 |
| `BrandCard`     | `variant`, `size`, `title`, `subtitle`, `actions`, `padding`, `fullWidth`                  |
| `BrandModal`    | `open`, `onClose`, `title`, `actions`, `showCloseButton`, `maxWidth`, `fullScreenOnMobile` |
| `BrandProgress` | `variant`, `value` (omit for indeterminate), `label`, `showPercentage`, `color`            |

```tsx
const [open, setOpen] = useState(false);

<BrandCard title="Profile" actions={<BrandButton onClick={() => setOpen(true)}>Edit</BrandButton>}>
  <BrandProgress label="Complete" value={60} showPercentage />
</BrandCard>;

<BrandModal open={open} onClose={() => setOpen(false)} title="Edit profile">
  <BrandInput label="Name" errorMessage="Enter your name" fullWidth />
  <BrandTextArea label="About" fullWidth />
</BrandModal>;
```

## Adding a component

1. Create `src/components/BrandName/BrandName.tsx` with a typed `BrandNameProps`, and an `index.ts`
   that re-exports both.
2. Take colors, spacing and radius from the theme. Put styling that every instance of an MUI part
   should share in `theme/components.ts`.
3. Export it from `src/index.ts`.
4. Add a test in `test/` and an example in `apps/web/src/features/design-system/`.
