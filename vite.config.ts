import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ isSsrBuild }) => ({
  base: "/",
  plugins: [react()],
  // Each HTML page is listed here. The server build only prerenders the home page (scripts/prerender.mjs).
  build: isSsrBuild ? { copyPublicDir: false } : { rollupOptions: { input: ["index.html", "ai-eal-planning-workflow/index.html", "appearances/index.html", "ai-as-an-additional-language/index.html"] } },
}));
