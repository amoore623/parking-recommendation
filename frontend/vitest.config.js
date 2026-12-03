import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// Settings for automated tests (run with: npm test)
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: "./src/setupTests.js",
    // Tests always use the real API code (with a fake fetch), never mock mode.
    env: { TZ: "America/Chicago", VITE_USE_MOCK: "false" },
  },
});