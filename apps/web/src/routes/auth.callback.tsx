import { BrandCard } from "@playground/ui";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { createFileRoute, redirect } from "@tanstack/react-router";

import { exchangeAuthCode } from "@/features/auth/auth.functions";

export const Route = createFileRoute("/auth/callback")({
  validateSearch: (search: Record<string, unknown>) => ({
    code: typeof search["code"] === "string" ? search["code"] : undefined,
    error: typeof search["error"] === "string" ? search["error"] : undefined,
  }),

  loaderDeps: ({ search }) => ({
    code: search.code,
    error: search.error,
  }),

  loader: async ({ deps }) => {
    if (deps.error || !deps.code) {
      return {
        success: false,
        message: deps.error
          ? "Email verification could not be completed. Please try again."
          : "The authentication link is invalid or incomplete.",
      };
    }

    try {
      const result = await exchangeAuthCode({
        data: {
          code: deps.code,
        },
      });

      if (!result.user) {
        return {
          success: false,
          message: "Unable to verify your account. Please try again.",
        };
      }

      throw redirect({
        to: "/",
      });
    } catch (error) {
      // Preserve TanStack Router redirect responses.
      if (error != null && typeof error === "object" && "isRedirect" in error) {
        throw error;
      }

      return {
        success: false,
        message:
          "Your verification link may have expired or already been used. Please request a new one.",
      };
    }
  },

  component: AuthCallbackPage,
});

function AuthCallbackPage() {
  const result = Route.useLoaderData();

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
        py: 6,
      }}
    >
      <BrandCard
        fullWidth
        variant="outlined"
        size="large"
        sx={{
          maxWidth: 480,
          textAlign: "center",
        }}
        title="Email verification"
      >
        <Typography variant="body1" color="text.secondary">
          {result.message}
        </Typography>
      </BrandCard>
    </Box>
  );
}
