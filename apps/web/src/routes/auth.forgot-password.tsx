import { useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { BrandButton, BrandInput } from "@playground/ui";
import { useForm } from "@tanstack/react-form";
import { Link, createFileRoute } from "@tanstack/react-router";

import { AuthPageLayout } from "@/features/auth/components/AuthPageLayout";
import { requestPasswordReset } from "@/features/auth/auth.functions";
import { resetPasswordSchema } from "@/features/auth/auth.schemas";

export const Route = createFileRoute("/auth/forgot-password")({
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const form = useForm({
    defaultValues: {
      email: "",
    },
    validators: {
      onSubmit: resetPasswordSchema,
    },
    onSubmit: async ({ value }) => {
      setServerError(null);
      setSuccessMessage(null);

      try {
        const result = await requestPasswordReset({
          data: value,
        });

        setSuccessMessage(result.message);
      } catch (error) {
        setServerError(
          error instanceof Error
            ? error.message
            : "Unable to request a password reset. Please try again.",
        );
      }
    },
  });

  return (
    <AuthPageLayout
      title="Forgot your password?"
      description="Enter your email address and we'll send you a password reset link."
      footer={
        <>
          Remember your password?{" "}
          <Link
            to="/auth/sign-in"
            search={{
              redirect: undefined,
              passwordUpdated: false,
            }}
          >
            Back to sign in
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

          {serverError && (
            <Typography color="error" variant="body2" role="alert">
              {serverError}
            </Typography>
          )}

          {successMessage && (
            <Typography color="success.main" variant="body2" role="status">
              {successMessage}
            </Typography>
          )}

          <form.Subscribe selector={(state) => state.isSubmitting}>
            {(isSubmitting) => (
              <BrandButton type="submit" fullWidth loading={isSubmitting} disabled={isSubmitting}>
                Send reset link
              </BrandButton>
            )}
          </form.Subscribe>
        </Stack>
      </Box>
    </AuthPageLayout>
  );
}
