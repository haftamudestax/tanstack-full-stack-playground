// @lovable.dev/vite-tanstack-config already includes tanstackStart, viteReact, tsconfig paths,
// the `@` alias, React dedupe and the nitro production build. Do not add them again.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Server entry with an SSR error page: src/server.ts.
    server: { entry: "server" },
  },
  vite: {
    // As in TanStack's Material UI example: let Vite process MUI during server rendering.
    ssr: { noExternal: ["@mui/*"] },
  },
});
