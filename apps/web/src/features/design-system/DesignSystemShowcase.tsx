import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import MuiLink from "@mui/material/Link";
import Typography from "@mui/material/Typography";

import { ComponentSections } from "./ComponentSections";
import { TokenSections } from "./TokenSections";

const sections = [
  ["colors", "Colors"],
  ["radius", "Radius"],
  ["spacing", "Spacing"],
  ["shadows", "Shadows"],
  ["typography", "Typography"],
  ["breakpoints", "Breakpoints"],
  ["z-index", "Z-index"],
  ["buttons", "Buttons"],
  ["inputs", "Inputs"],
  ["text-areas", "Text areas"],
  ["cards", "Cards"],
  ["modal", "Modal"],
  ["progress", "Progress"],
] as const;

export function DesignSystemShowcase() {
  return (
    <Container component="main" maxWidth="lg" sx={{ py: { xs: 4, md: 8 } }}>
      <Box
        component="header"
        sx={(theme) => ({
          p: { xs: 3, md: 6 },
          bgcolor: "background.soft",
          borderRadius: `${theme.radius.large}px`,
        })}
      >
        <Typography variant="h1">Design System</Typography>
        <Typography variant="subtitle1" sx={{ mt: 2, maxWidth: "40rem" }}>
          One set of values, one theme and one set of components, shared so every app in the monorepo
          looks and behaves the same way.
        </Typography>
        <Typography variant="body2" sx={{ mt: 2, color: "text.secondary" }}>
          Packages: <strong>@playground/design-tokens</strong> and <strong>@playground/ui</strong>
        </Typography>
      </Box>

      <Box
        component="nav"
        aria-label="Sections"
        sx={{ mt: 3, display: "flex", flexWrap: "wrap", gap: 2 }}
      >
        {sections.map(([id, label]) => (
          <MuiLink key={id} href={`#${id}`} variant="body2" color="textPrimary">
            {label}
          </MuiLink>
        ))}
      </Box>

      <Box sx={{ mt: 8, display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 8 }}>
        <TokenSections />
        <ComponentSections />
      </Box>
    </Container>
  );
}
