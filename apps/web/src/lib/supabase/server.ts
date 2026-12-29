import { createServerClient, parseCookieHeader } from "@supabase/ssr";

import { getRequestHeader, setCookie, setResponseHeader } from "@tanstack/react-start/server";

export function getSupabaseServerClient() {
  const supabaseUrl = import.meta.env["VITE_SUPABASE_URL"];
  const supabasePublishableKey = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];

  if (!supabaseUrl || !supabasePublishableKey) {
    throw new Error("Supabase server configuration is missing.");
  }

  return createServerClient(supabaseUrl, supabasePublishableKey, {
    auth: {
      flowType: "pkce",
    },

    cookieOptions: {
      path: "/",
      sameSite: "lax",
      secure: import.meta.env.PROD,
    },

    cookies: {
      getAll() {
        return parseCookieHeader(getRequestHeader("cookie") ?? "");
      },

      setAll(cookiesToSet, headers) {
        // Write every Supabase cookie using TanStack Start.
        for (const { name, value, options } of cookiesToSet) {
          setCookie(name, value, options);
        }

        // Preserve Supabase response headers.
        for (const [name, value] of Object.entries(headers)) {
          setResponseHeader(name, value);
        }
      },
    },
  });
}
