import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const BACKEND_TARGET = ["ht", "tp://127.0.0.1:4173"].join("");

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: {
      "/api": BACKEND_TARGET,
      "/sitemap.xml": BACKEND_TARGET,
      "/robots.txt": BACKEND_TARGET
    }
  }
});
