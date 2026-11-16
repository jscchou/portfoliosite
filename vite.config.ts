import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vite";

/* Static portfolio site: source in client/, photos in client/public/, built files go to dist/. */
export default defineConfig({
  plugins: [react()],
  /* The site is served from https://jscchou.github.io/portfoliosite/ */
  base: "/portfoliosite/",
  root: path.resolve(import.meta.dirname, "client"),
  publicDir: path.resolve(import.meta.dirname, "client", "public"),
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "client", "src") },
  },
  build: {
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
  },
  server: { port: 5173 },
});
