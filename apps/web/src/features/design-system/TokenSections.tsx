import Box from "@mui/material/Box";
import { useTheme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import {
  breakpoints,
  colors,
  radius,
  shadows,
  spacing,
  spacingSteps,
  typography,
  zIndex,
  type TextStyleToken,
} from "@playground/design-tokens";
import { BrandCard } from "@playground/ui";
import type { ReactNode } from "react";

import { Grid, Section } from "./Section";

/** `brandAccent` -> "Brand accent" */
function tokenLabel(token: string) {
  const words = token.replace(/([A-Z])/g, " $1").toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function Mono({ children }: { children: ReactNode }) {
  return (
    <Typography
      component="code"
      variant="body2"
      sx={(theme) => ({ fontFamily: theme.typography.fontFamilyMono, color: "text.secondary" })}
    >
      {children}
    </Typography>
  );
}

function Colors() {
  return (
    <Section id="colors" title="Brand colors" description="Read from the color tokens.">
      <Grid min={150}>
        {Object.entries(colors).map(([token, value]) => (
          <BrandCard key={token} variant="outlined" size="small" padding={1.5} fullWidth>
            <Box
              aria-hidden
              sx={{
                height: 64,
                borderRadius: 1,
                bgcolor: value,
                border: 1,
                borderColor: "divider",
                mb: 1,
              }}
            />
            <Typography variant="subtitle2" component="p">
              {tokenLabel(token)}
            </Typography>
            <Mono>{value}</Mono>
          </BrandCard>
        ))}
      </Grid>
    </Section>
  );
}

function Radius() {
  return (
    <Section id="radius" title="Radius">
      <Grid min={150}>
        {Object.entries(radius).map(([token, value]) => (
          <Box key={token}>
            <Box
              aria-hidden
              sx={{
                height: 88,
                borderRadius: `${value}px`,
                bgcolor: "background.soft",
                border: 2,
                borderColor: "primary.main",
                mb: 1,
              }}
            />
            <Typography variant="subtitle2" component="p">
              {tokenLabel(token)}
            </Typography>
            <Mono>{value}px</Mono>
          </Box>
        ))}
      </Grid>
    </Section>
  );
}

function Spacing() {
  return (
    <Section
      id="spacing"
      title="Spacing"
      description={`Every step is a multiple of the ${spacing.unit}px base unit.`}
    >
      <BrandCard fullWidth>
        <Box sx={{ display: "grid", gap: 1.5 }}>
          {spacingSteps.map((step) => (
            <Box key={step} sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Box sx={{ width: 120, flexShrink: 0 }}>
                <Mono>
                  {step} = {step * spacing.unit}px
                </Mono>
              </Box>
              <Box
                aria-hidden
                sx={{ width: step * spacing.unit, height: 16, bgcolor: "primary.main" }}
              />
            </Box>
          ))}
        </Box>
      </BrandCard>
    </Section>
  );
}

function Shadows() {
  return (
    <Section id="shadows" title="Shadows">
      <Grid min={260}>
        {Object.entries(shadows).map(([token, value]) => (
          <Box
            key={token}
            sx={(theme) => ({
              p: 3,
              bgcolor: "background.paper",
              borderRadius: `${theme.radius.large}px`,
              boxShadow: value,
            })}
          >
            <Typography variant="subtitle2" component="p">
              {tokenLabel(token)} shadow
            </Typography>
            <Mono>{value}</Mono>
          </Box>
        ))}
      </Grid>
    </Section>
  );
}

function Typefaces() {
  const styles = Object.keys(typography.styles) as TextStyleToken[];

  return (
    <Section id="typography" title="Typography" description="The theme's text styles.">
      <BrandCard fullWidth>
        <Box sx={{ display: "grid", gap: 2.5 }}>
          {styles.map((name) => {
            const style = typography.styles[name];
            const wide = "fontSizeWide" in style ? ` / ${style.fontSizeWide} wide` : "";

            return (
              <Box key={name} sx={{ minWidth: 0, overflowWrap: "anywhere" }}>
                <Typography variant={name} component="p">
                  {tokenLabel(name)} sample text
                </Typography>
                <Mono>
                  {name}: {style.fontSize}
                  {wide}, weight {style.fontWeight}
                </Mono>
              </Box>
            );
          })}
        </Box>
      </BrandCard>
    </Section>
  );
}

function ValueList({ entries, unit }: { entries: [string, number][]; unit: string }) {
  return (
    <BrandCard fullWidth>
      <Box component="dl" sx={{ m: 0, display: "grid", gap: 1 }}>
        {entries.map(([name, value]) => (
          <Box key={name} sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
            <Typography component="dt" variant="subtitle2">
              {name}
            </Typography>
            <Box component="dd" sx={{ m: 0 }}>
              <Mono>
                {value}
                {unit}
              </Mono>
            </Box>
          </Box>
        ))}
      </Box>
    </BrandCard>
  );
}

function Breakpoints() {
  const theme = useTheme();

  return (
    <Section
      id="breakpoints"
      title="Breakpoints"
      description="Minimum widths: xs mobile, sm and md tablet, lg desktop, xl large desktop."
    >
      <ValueList entries={theme.breakpoints.keys.map((key) => [key, breakpoints[key]])} unit="px" />
    </Section>
  );
}

function Layers() {
  return (
    <Section id="z-index" title="Z-index" description="Stacking order for floating layers.">
      <ValueList
        entries={Object.entries(zIndex).map(([layer, value]) => [tokenLabel(layer), value])}
        unit=""
      />
    </Section>
  );
}

export function TokenSections() {
  return (
    <>
      <Colors />
      <Radius />
      <Spacing />
      <Shadows />
      <Typefaces />
      <Breakpoints />
      <Layers />
    </>
  );
}
