import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { BrandButton, BrandCard } from "@playground/ui";
import { createFileRoute, createLink } from "@tanstack/react-router";

const title = "TanStack Full-Stack Playground";
const description =
  "A place to learn and test the TanStack full-stack tools inside one well-organised monorepo.";

const workspaces = [
  { path: "apps/web", role: "TanStack Start application" },
  { path: "packages/design-tokens", role: "Colors, type and spacing" },
  { path: "packages/ui", role: "Material UI theme and providers" },
  { path: "packages/config", role: "Shared TypeScript settings" },
  { path: "database", role: "Reserved for Supabase and Drizzle" },
];

const ButtonLink = createLink(BrandButton);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <Container component="main" maxWidth="md" sx={{ py: { xs: 6, md: 12 } }}>
      <Typography variant="h1">{title}</Typography>
      <Typography variant="subtitle1" sx={{ mt: 3, maxWidth: "34rem" }}>
        {description} The workspaces and the shared design system are in place.
      </Typography>
      <ButtonLink to="/design-system" size="large" sx={{ mt: 3 }}>
        View the design system
      </ButtonLink>

      <BrandCard padding={0} fullWidth sx={{ mt: 6 }}>
        <Box component="ul" aria-label="Workspaces" sx={{ m: 0, p: 0, listStyle: "none" }}>
          {workspaces.map((workspace) => (
            <Box
              component="li"
              key={workspace.path}
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                justifyContent: "space-between",
                gap: 1,
                px: 3,
                py: 2,
                "& + &": { borderTop: 1, borderColor: "divider" },
              }}
            >
              <Box
                component="code"
                sx={(theme) => ({ fontFamily: theme.typography.fontFamilyMono })}
              >
                {workspace.path}
              </Box>
              <Typography component="span" variant="body2" sx={{ color: "text.secondary" }}>
                {workspace.role}
              </Typography>
            </Box>
          ))}
        </Box>
      </BrandCard>
    </Container>
  );
}
