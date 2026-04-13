import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import Unfonts from "unplugin-fonts/vite";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    Unfonts({
      custom: {
        preload: true,
        display: "swap",
        families: {
          Roboto: {
            src: "./src/assets/fonts/Roboto*",
            transform(font) {
              if (font.basename === "Roboto-Bold") font.weight = 700;
              if (font.basename === "Roboto-Regular") font.weight = 400;
              return font;
            },
          },
          Europa: {
            src: "./src/assets/fonts/Europa*",
            transform(font) {
              if (font.basename === "Europa-Bold") font.weight = 700;

              return font;
            },
          },
        },
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      crypto: "crypto-browserify",
      assert: "assert",
      http: "stream-http",
      https: "https-browserify",
      os: "os-browserify",
      url: "url",
      zlib: "browserify-zlib",
      stream: "stream-browserify",
    },
  },
  define: {
    global: "globalThis",
  },
  server: { port: 3000 },
  build: {
    // Set the sourcemap option to false to disable source map generation
    sourcemap: false,
  },
  optimizeDeps: {
    exclude: [
      // "@tkey-mpc/service-provider-torus",
      // "@tkey-mpc/storage-layer-torus",
      // "@tkey-mpc/share-serialization",
      // "@tkey-mpc/core",
    ],
  },
});
