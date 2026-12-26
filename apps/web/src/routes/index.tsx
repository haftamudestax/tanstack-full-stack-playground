import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { shape, typography } from "@playground/design-tokens";
import { createFileRoute } from "@tanstack/react-router";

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
      <Typography
        variant="h1"
        sx={{ fontSize: { xs: "2.75rem", md: typography.fontSize.display } }}
      >
        {title}
      </Typography>
      <Typography sx={{ mt: 3, maxWidth: "34rem", fontSize: typography.fontSize.lg }}>
        {description} This is the foundation: the workspaces are in place, and features come next.
      </Typography>

      <Box
        component="ul"
        aria-label="Workspaces"
        sx={{
          mt: 6,
          mb: 0,
          p: 0,
          listStyle: "none",
          bgcolor: "background.paper",
          border: shape.borderWidth,
          borderColor: "divider",
          borderStyle: "solid",
          borderRadius: 1,
          boxShadow: 3,
        }}
      >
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
              "& + &": { borderTop: shape.borderWidth, borderTopStyle: "solid" },
            }}
          >
            <Box
              component="code"
              sx={{ fontFamily: typography.fontFamily.mono, color: "primary.main" }}
            >
              {workspace.path}
            </Box>
            <Typography component="span" variant="body2" sx={{ color: "text.secondary" }}>
              {workspace.role}
            </Typography>
          </Box>
        ))}
      </Box>
    </Container>
  );
}
