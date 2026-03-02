import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/",
  build: {
    rollupOptions: {
      output: {
        entryFileNames: "calculator.js",
        chunkFileNames: "calculator.[name].js",
        assetFileNames: (assetInfo) =>
          assetInfo.name?.endsWith(".css") ? "calculator.css" : "calculator.[name][extname]",
      },
    },
  },
});
