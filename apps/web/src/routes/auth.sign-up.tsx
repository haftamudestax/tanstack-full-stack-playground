import { useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { BrandButton, BrandInput } from "@playground/ui";
import { useForm } from "@tanstack/react-form";
import { Link, createFileRoute } from "@tanstack/react-router";

import { AuthPageLayout } from "@/features/auth/components/AuthPageLayout";
import { signUp } from "@/features/auth/auth.functions";
import { signUpSchema } from "@/features/auth/auth.schemas";

export const Route = createFileRoute("/auth/sign-up")({
  component: SignUpPage,
});

function SignUpPage() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const form = useForm({
    defaultValues: {
      displayName: "",
      email: "",
      password: "",
    },
    validators: {
      onSubmit: signUpSchema,
    },
    onSubmit: async ({ value }) => {
      setServerError(null);
      setSuccessMessage(null);

      try {
        const result = await signUp({
          data: value,
        });

        if (result.needsEmailConfirmation) {
          setSuccessMessage(
            "Your account has been created. Check your email to verify your address before signing in.",
          );
          return;
        }

        // Reload so the root route reads the newly established session.
        window.location.assign("/dashboard");
      } catch (error) {
        setServerError(
          error instanceof Error
            ? error.message
            : "Unable to create your account. Please try again.",
        );
      }
    },
  });

  return (
    <AuthPageLayout
      title="Create your account"
      description="Get started by creating your account."
      footer={
        <>
          Already have an account?{" "}
          <Link
            to="/auth/sign-in"
            search={{
              redirect: undefined,
              passwordUpdated: false,
            }}
          >
            Sign in
          </Link>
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
          <form.Field name="displayName">
            {(field) => (
              <BrandInput
                label="Full name"
                name={field.name}
                value={field.state.value}
                onChange={(event) => field.handleChange(event.target.value)}
                onBlur={field.handleBlur}
                errorMessage={
                  field.state.meta.errors.length > 0
                    ? String(field.state.meta.errors[0])
                    : undefined
                }
                autoComplete="name"
                required
                fullWidth
              />
            )}
          </form.Field>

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
                autoComplete="new-password"
                required
                fullWidth
              />
            )}
          </form.Field>

          <Typography variant="caption" color="text.secondary">
            Your password must contain at least 8 characters.
          </Typography>

          {serverError && (
            <Typography color="error" variant="body2" role="alert">
              {serverError}
            </Typography>
          )}

          {successMessage && (
            <Stack spacing={1}>
              <Typography color="success.main" variant="body2" role="status">
                {successMessage}
              </Typography>

              <Link
                to="/auth/sign-in"
                search={{
                  redirect: undefined,
                  passwordUpdated: false,
                }}
              >
                Go to sign in
              </Link>
            </Stack>
          )}

          <form.Subscribe selector={(state) => state.isSubmitting}>
            {(isSubmitting) => (
              <BrandButton type="submit" fullWidth loading={isSubmitting} disabled={isSubmitting}>
                Create account
              </BrandButton>
            )}
          </form.Subscribe>
        </Stack>
      </Box>
    </AuthPageLayout>
  );
}
