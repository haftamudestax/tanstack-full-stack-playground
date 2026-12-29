import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { BrandCard } from "@playground/ui";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_auth/dashboard")({
  component: DashboardPage,
});

function DashboardPage() {
  const { authUser } = Route.useRouteContext();

  return (
    <Container component="main" maxWidth="md" sx={{ py: 8 }}>
      <Typography variant="h1" gutterBottom>
        Dashboard
      </Typography>

      <BrandCard title="Welcome" subtitle="Your authenticated workspace" variant="outlined">
        <Typography variant="body2" color="text.secondary">
          Signed in as {authUser?.email ?? "Authenticated user"}.
        </Typography>
      </BrandCard>
    </Container>
  );
}
