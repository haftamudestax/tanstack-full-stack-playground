import { createFileRoute } from "@tanstack/react-router";

import { DesignSystemShowcase } from "@/features/design-system/DesignSystemShowcase";

const title = "Design System | TanStack Full-Stack Playground";
const description = "The shared design tokens, Material UI theme and reusable components.";

export const Route = createFileRoute("/design-system")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DesignSystemShowcase,
});
