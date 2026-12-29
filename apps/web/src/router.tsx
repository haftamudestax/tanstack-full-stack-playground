import { createRouter } from "@tanstack/react-router";

import type { AuthUser } from "./features/auth/auth.types";
import { createQueryClient } from "./lib/query-client";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = createQueryClient();

  return createRouter({
    routeTree,
    context: {
      queryClient,
      authUser: null as AuthUser | null,
    },
    scrollRestoration: true,
    defaultPreload: "intent",
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
  });
};
