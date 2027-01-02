
import { fileURLToPath } from "node:url";

import { defineConfig } from "vitest/config";

const repositoryRoot = fileURLToPath(new URL("../../", import.meta.url));

export default defineConfig({
  root: repositoryRoot,

  test: {
    name: "integration",

    include: ["test/integration/**/*.{test,spec}.{ts,tsx}"],

    environment: "node",

    passWithNoTests: true,

    clearMocks: true,
    restoreMocks: true,

    setupFiles: [
      fileURLToPath(new URL("./src/test/setup.ts", import.meta.url)),
    ],
  },

  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
