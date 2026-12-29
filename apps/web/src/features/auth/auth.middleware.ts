import { createMiddleware } from "@tanstack/react-start";
import { setResponseStatus } from "@tanstack/react-start/server";

import { getSupabaseServerClient } from "@/lib/supabase/server";

/**
 * Protect server functions that require an authenticated user.
 *
 * The user is verified against Supabase Auth on the server.
 * Never trust a user ID supplied by the browser.
 */
export const requireAuthMiddleware = createMiddleware({
  type: "function",
}).server(async ({ next }) => {
  const supabase = getSupabaseServerClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    setResponseStatus(401, "Unauthorized");

    throw new Error("Authentication required.");
  }

  return next({
    context: {
      authUser: {
        id: user.id,
        email: user.email ?? null,
      },
    },
  });
});
