import { defineConfig } from "vite";
import solidPlugin from "vite-plugin-solid";

export default defineConfig({
  plugins: [solidPlugin()],
  server: {
    port: 5173,
    proxy: {
      "/items": "http://localhost:8000",
      "/health": "http://localhost:8000",
    },
  },
});
