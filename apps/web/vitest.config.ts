/// <reference types="node" />

import { fileURLToPath } from "node:url";

import { defineConfig } from "vitest/config";

const coverageDirectory = fileURLToPath(new URL("../../test/coverage/vitest/", import.meta.url));

export default defineConfig({
  test: {
    environment: "node",
    globals: true,
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    setupFiles: ["./src/test/setup.ts"],
    clearMocks: true,
    restoreMocks: true,

    coverage: {
      provider: "v8",
      reportsDirectory: coverageDirectory,
      reporter: ["text", "html", "lcov", "json"],
      include: ["src/**/*.{ts,tsx}"],
      exclude: [
        "src/**/*.{test,spec}.{ts,tsx}",
        "src/test/**",
        "src/routeTree.gen.ts",
        "src/**/*.d.ts",
      ],
    },
  },

  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
