import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: [
  "src/**/*.test.ts",
],
exclude: [
  "src/core/typing/tests/speed.test.ts",
  "src/core/typing/tests/errors.test.ts",
],
    clearMocks: true,
  },
});