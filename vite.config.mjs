import solid from "vite-plugin-solid";
import { defineConfig } from "vite";
export default defineConfig({
  plugins: [solid()],
  publicDir: false,
  build: {
    lib: {
      entry: "src.jsx",
      formats: ["iife"],
      name: "Kestrel",
      fileName: () => "site.js",
    },
  },
});
