import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { existsSync } from "node:fs";

export default defineConfig({
  base: "/",
  plugins: [react()],
  define: {
    __CV_AVAILABLE__: JSON.stringify(existsSync(new URL("./public/assets/resources/federico-orozco-cv.pdf", import.meta.url))),
  },
});
