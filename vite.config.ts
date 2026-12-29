import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [{ find: "@iconify/react/dist/iconify.js", replacement: "@iconify/react" }],
  },


  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/setupTests.ts",
    // Optional: Include if you're using CSS modules
    css: true,
  },
});
