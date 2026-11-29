import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { tanstackRouter } from "@tanstack/router-plugin/vite";

// GitHub Pages serves the site from /<repo-name>/. Override with BASE_PATH if you add a custom domain ("/").
export default defineConfig({
  base: process.env["BASE_PATH"] ?? "/oak-and-ink-library/",
  plugins: [tanstackRouter({ target: "react", autoCodeSplitting: true }), react(), tailwindcss(), tsconfigPaths()],
});
