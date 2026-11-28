import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Allow HTTPS tunnels so the dev server can be opened inside Telegram.
    allowedHosts: [".trycloudflare.com", ".ngrok-free.app"],
    // In dev, /api calls go to the Spring Boot backend.
    proxy: { "/api": "http://localhost:8080" },
  },
  test: {
    environment: "jsdom",
  },
});
