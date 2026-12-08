import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL("./index.html", import.meta.url)),
        storefront: fileURLToPath(new URL("./digital-factory/index.html", import.meta.url)),
      },
    },
  },
});
