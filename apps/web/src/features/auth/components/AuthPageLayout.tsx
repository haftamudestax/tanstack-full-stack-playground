import type { ReactNode } from "react";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { BrandCard } from "@playground/ui";

interface AuthPageLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthPageLayout({ title, description, children, footer }: AuthPageLayoutProps) {
  return (
    <Container
      component="main"
      maxWidth="sm"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        py: 6,
      }}
    >
      <Stack
        spacing={3}
        sx={{
          width: "100%",
          maxWidth: 460,
        }}
      >
        <Stack spacing={1} sx={{ textAlign: "center" }}>
          <Typography variant="h3" sx={{ fontWeight: 800 }}>
            TanStack Full-Stack Playground
          </Typography>

          <Typography color="text.secondary">
            Your workspace for building better applications.
          </Typography>
        </Stack>

        <BrandCard title={title} subtitle={description} variant="outlined" size="large" fullWidth>
          {children}
        </BrandCard>

        {footer && (
          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              textAlign: "center",
            }}
          >
            {footer}
          </Typography>
        )}
      </Stack>
    </Container>
  );
}
