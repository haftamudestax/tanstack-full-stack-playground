import { createBrowserClient } from "@supabase/ssr";

export function getSupabaseBrowserClient() {
  const supabaseUrl = import.meta.env["VITE_SUPABASE_URL"];
  const supabasePublishableKey = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];

  if (!supabaseUrl || !supabasePublishableKey) {
    throw new Error("Supabase configuration is missing. Check apps/web/.env.local.");
  }

  return createBrowserClient(supabaseUrl, supabasePublishableKey, {
    auth: {
      flowType: "pkce",
    },
    cookieOptions: {
      path: "/",
      sameSite: "lax",
      secure: import.meta.env.PROD,
    },
  });
}
