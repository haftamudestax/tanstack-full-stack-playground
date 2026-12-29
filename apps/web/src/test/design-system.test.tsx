import { colors } from "@playground/design-tokens";
import { AppThemeProvider } from "@playground/ui";
import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { DesignSystemShowcase } from "@/features/design-system/DesignSystemShowcase";
import { routeTree } from "@/routeTree.gen";

describe("Design system page", () => {
  it("is routed at /design-system", () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient(), authUser: null },
    });

    expect(router.matchRoutes("/design-system").at(-1)?.routeId).toBe("/design-system");
  });

  it("renders on the server with the shared theme and every color token", () => {
    const html = renderToString(
      <AppThemeProvider>
        <DesignSystemShowcase />
      </AppThemeProvider>,
    );

    expect(html).toContain("BrandButton");
    for (const value of Object.values(colors)) expect(html).toContain(value);
  });
});
