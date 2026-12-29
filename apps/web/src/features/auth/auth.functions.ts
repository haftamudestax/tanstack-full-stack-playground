import { createServerFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";

import { getSupabaseServerClient } from "@/lib/supabase/server";

import { requireAuthMiddleware } from "./auth.middleware";

import {
  exchangeCodeSchema,
  resetPasswordSchema,
  signInSchema,
  signUpSchema,
  updatePasswordSchema,
} from "./auth.schemas";

/**
 * Return only the user information needed by the application.
 *
 * Never return access tokens or refresh tokens to the browser.
 */
function getSafeUser(user: { id: string; email?: string }) {
  return {
    id: user.id,
    email: user.email ?? null,
  };
}

/**
 * Register a new user.
 *
 * Supabase Auth manages identity creation and email verification.
 * The display name is stored in Supabase user metadata.
 */
export const signUp = createServerFn({ method: "POST" })
  .validator(signUpSchema)
  .handler(async ({ data }) => {
    const supabase = getSupabaseServerClient();
    const origin = getRequestUrl().origin;

    const { data: result, error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: {
          display_name: data.displayName,
        },
        emailRedirectTo: `${origin}/auth/callback`,
      },
    });

    if (error) {
      throw new Error(error.message);
    }

    return {
      user: result.user ? getSafeUser(result.user) : null,
      needsEmailConfirmation: !result.session,
    };
  });

/**
 * Sign in an existing user using email and password.
 */
export const signIn = createServerFn({ method: "POST" })
  .validator(signInSchema)
  .handler(async ({ data }) => {
    const supabase = getSupabaseServerClient();

    const { data: result, error } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });

    if (error) {
      throw new Error(error.message);
    }

    return {
      user: getSafeUser(result.user),
    };
  });

/**
 * Sign out the current user and clear the Supabase session.
 */
export const signOut = createServerFn({ method: "POST" }).handler(async () => {
  const supabase = getSupabaseServerClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    throw new Error(error.message);
  }

  return {
    success: true,
  };
});

/**
 * Retrieve the currently authenticated user.
 *
 * getUser() verifies the identity with Supabase Auth.
 * Returns null when there is no valid authenticated user.
 */
export const getCurrentUser = createServerFn({ method: "GET" }).handler(async () => {
  const supabase = getSupabaseServerClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return {
      user: null,
    };
  }

  return {
    user: getSafeUser(user),
  };
});

/**
 * Request a password-reset email.
 */
export const requestPasswordReset = createServerFn({
  method: "POST",
})
  .validator(resetPasswordSchema)
  .handler(async ({ data }) => {
    const supabase = getSupabaseServerClient();
    const origin = getRequestUrl().origin;

    const { error } = await supabase.auth.resetPasswordForEmail(data.email, {
      redirectTo: `${origin}/auth/reset-password`,
    });

    if (error) {
      throw new Error(error.message);
    }

    // Avoid exposing whether an email address has an account.
    return {
      success: true,
      message: "If an account exists for this email, a password reset link will be sent.",
    };
  });

/**
 * Update the password of the authenticated user.
 *
 * The middleware verifies the Supabase identity before this handler runs.
 */
export const updatePassword = createServerFn({
  method: "POST",
})
  .middleware([requireAuthMiddleware])
  .validator(updatePasswordSchema)
  .handler(async ({ data, context }) => {
    // The identity comes from the server-side authentication middleware.
    const authenticatedUserId = context.authUser.id;

    const supabase = getSupabaseServerClient();

    const { data: result, error } = await supabase.auth.updateUser({
      password: data.password,
    });

    if (error) {
      throw new Error(error.message);
    }

    // Confirm that Supabase updated the authenticated account.
    if (result.user.id !== authenticatedUserId) {
      throw new Error("The authenticated user could not be verified.");
    }

    return {
      success: true,
    };
  });

/**
 * Exchange the one-time PKCE authorization code for a session.
 *
 * Used by the email-verification and authentication callback route.
 */
export const exchangeAuthCode = createServerFn({
  method: "POST",
})
  .validator(exchangeCodeSchema)
  .handler(async ({ data }) => {
    const supabase = getSupabaseServerClient();

    const { data: result, error } = await supabase.auth.exchangeCodeForSession(data.code);

    if (error) {
      throw new Error(error.message);
    }

    return {
      user: result.user ? getSafeUser(result.user) : null,
    };
  });
