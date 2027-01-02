import { useState } from "react";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { BrandButton, BrandInput } from "@playground/ui";
import { useForm } from "@tanstack/react-form";
import { Link, createFileRoute } from "@tanstack/react-router";

import { AuthPageLayout } from "@/features/auth/components/AuthPageLayout";
import { signIn } from "@/features/auth/auth.functions";
import { signInSchema } from "@/features/auth/auth.schemas";

export const Route = createFileRoute("/auth/sign-in")({
  validateSearch: (search: Record<string, unknown>) => ({
    redirect: typeof search["redirect"] === "string" ? search["redirect"] : undefined,

    passwordUpdated:
      search["passwordUpdated"] === "1" ||
      search["passwordUpdated"] === 1 ||
      search["passwordUpdated"] === true,
  }),
  component: SignInPage,
});

function SignInPage() {
  const search = Route.useSearch();

  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    validators: {
      onSubmit: signInSchema,
    },
    onSubmit: async ({ value }) => {
      setServerError(null);

      try {
        await signIn({
          data: value,
        });

        const redirect = search.redirect;

        // Only allow internal relative URLs to prevent open redirects.
        const destination =
          redirect?.startsWith("/") && !redirect.startsWith("//") ? redirect : "/dashboard";

        // Reload so the root route reads the newly established session.
        window.location.assign(destination);
      } catch (error) {
        setServerError(
          error instanceof Error ? error.message : "Unable to sign in. Please try again.",
        );
      }
    },
  });

  return (
    <AuthPageLayout
      title="Welcome back"
      description="Sign in to access your workspace."
      footer={
        <>
          Don't have an account? <Link to="/auth/sign-up">Create an account</Link>
        </>
      }
    >
      <Box
        component="form"
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          void form.handleSubmit();
        }}
      >
        <Stack spacing={2.5}>
          {search.passwordUpdated && (
            <Typography color="success.main" variant="body2">
              Your password has been updated. You can now sign in.
            </Typography>
          )}

          <form.Field name="email">
            {(field) => (
              <BrandInput
                label="Email address"
                type="email"
                name={field.name}
                value={field.state.value}
                onChange={(event) => field.handleChange(event.target.value)}
                onBlur={field.handleBlur}
                errorMessage={
                  field.state.meta.errors.length > 0
                    ? String(field.state.meta.errors[0])
                    : undefined
                }
                autoComplete="email"
                required
                fullWidth
              />
            )}
          </form.Field>

          <form.Field name="password">
            {(field) => (
              <BrandInput
                label="Password"
                type="password"
                name={field.name}
                value={field.state.value}
                onChange={(event) => field.handleChange(event.target.value)}
                onBlur={field.handleBlur}
                errorMessage={
                  field.state.meta.errors.length > 0
                    ? String(field.state.meta.errors[0])
                    : undefined
                }
                autoComplete="current-password"
                required
                fullWidth
              />
            )}
          </form.Field>

          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <Link to="/auth/forgot-password">Forgot password?</Link>
          </Box>

          {serverError && (
            <Typography color="error" variant="body2">
              {serverError}
            </Typography>
          )}

          <form.Subscribe selector={(state) => state.isSubmitting}>
            {(isSubmitting) => (
              <BrandButton type="submit" fullWidth loading={isSubmitting} disabled={isSubmitting}>
                Sign in
              </BrandButton>
            )}
          </form.Subscribe>
        </Stack>
      </Box>
    </AuthPageLayout>
  );
}
