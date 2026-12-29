import { useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { BrandButton, BrandInput } from "@playground/ui";
import { useForm } from "@tanstack/react-form";
import { Link, createFileRoute } from "@tanstack/react-router";

import { AuthPageLayout } from "@/features/auth/components/AuthPageLayout";
import { exchangeAuthCode, updatePassword } from "@/features/auth/auth.functions";
import { updatePasswordSchema } from "@/features/auth/auth.schemas";

export const Route = createFileRoute("/auth/reset-password")({
  validateSearch: (search: Record<string, unknown>) => ({
    code: typeof search["code"] === "string" ? search["code"] : undefined,
    error:
      typeof search["error_description"] === "string"
        ? search["error_description"]
        : typeof search["error"] === "string"
          ? search["error"]
          : undefined,
  }),

  loaderDeps: ({ search }) => ({
    code: search.code,
    error: search.error,
  }),

  loader: async ({ deps }) => {
    if (deps.error) {
      return {
        error: "The password recovery link is invalid or has expired.",
      };
    }

    if (!deps.code) {
      return {
        error: "A valid password recovery link is required.",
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
          error: "Unable to verify the password recovery session.",
        };
      }

      return { error: null };
    } catch {
      return {
        error: "The password recovery link is invalid or has expired.",
      };
    }
  },

  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const loaderData = Route.useLoaderData();

  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const form = useForm({
    defaultValues: {
      password: "",
    },
    validators: {
      onSubmit: updatePasswordSchema,
    },
    onSubmit: async ({ value }) => {
      setServerError(null);

      try {
        await updatePassword({
          data: value,
        });

        setSuccess(true);
      } catch (error) {
        setServerError(
          error instanceof Error
            ? error.message
            : "Unable to update your password. Please try again.",
        );
      }
    },
  });

  return (
    <AuthPageLayout
      title="Reset your password"
      description="Choose a new password for your account."
      footer={
        <Link
          to="/auth/sign-in"
          search={{
            redirect: undefined,
            passwordUpdated: false,
          }}
        >
          Return to sign in
        </Link>
      }
    >
      {loaderData.error ? (
        <Stack spacing={2}>
          <Typography color="error" variant="body2" role="alert">
            {loaderData.error}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Request a new password recovery email to continue.
          </Typography>

          <Link
            to="/auth/forgot-password"
            style={{
              display: "block",
              width: "100%",
              padding: "12px 16px",
              borderRadius: "8px",
              backgroundColor: "var(--mui-palette-primary-main)",
              color: "var(--mui-palette-primary-contrastText)",
              textAlign: "center",
              textDecoration: "none",
              fontWeight: 600,
              boxSizing: "border-box",
            }}
          >
            Request another reset link
          </Link>
        </Stack>
      ) : success ? (
        <Stack spacing={2}>
          <Typography color="success.main" variant="body1" role="status">
            Your password has been updated successfully.
          </Typography>

          <Link
            to="/auth/sign-in"
            search={{
              redirect: undefined,
              passwordUpdated: true,
            }}
            style={{
              display: "block",
              width: "100%",
              padding: "12px 16px",
              borderRadius: "8px",
              backgroundColor: "var(--mui-palette-primary-main)",
              color: "var(--mui-palette-primary-contrastText)",
              textAlign: "center",
              textDecoration: "none",
              fontWeight: 600,
              boxSizing: "border-box",
            }}
          >
            Continue to sign in
          </Link>
        </Stack>
      ) : (
        <Box
          component="form"
          onSubmit={(event) => {
            event.preventDefault();
            event.stopPropagation();
            void form.handleSubmit();
          }}
        >
          <Stack spacing={2.5}>
            <form.Field name="password">
              {(field) => (
                <BrandInput
                  label="New password"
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

            <form.Subscribe selector={(state) => state.isSubmitting}>
              {(isSubmitting) => (
                <BrandButton type="submit" fullWidth loading={isSubmitting} disabled={isSubmitting}>
                  Update password
                </BrandButton>
              )}
            </form.Subscribe>
          </Stack>
        </Box>
      )}
    </AuthPageLayout>
  );
}
