import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL("./index.html", import.meta.url)),
        storefront: fileURLToPath(new URL("./digital-factory/index.html", import.meta.url)),
        makerMargin: fileURLToPath(new URL("./tools/maker-margin/index.html", import.meta.url)),
        rentalProperty: fileURLToPath(new URL("./tools/rental-property/index.html", import.meta.url)),
      },
    },
  },
});
