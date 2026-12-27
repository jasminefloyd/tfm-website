import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL("./index.html", import.meta.url)),
        storefront: fileURLToPath(new URL("./digital-factory/index.html", import.meta.url)),
        daycare: fileURLToPath(new URL("./digital-factory/home-daycare-tax-kit/index.html", import.meta.url)),
        agentRelease: fileURLToPath(new URL("./digital-factory/ai-agent-release-kit/index.html", import.meta.url)),
        makerMargin: fileURLToPath(new URL("./tools/maker-margin/index.html", import.meta.url)),
        rentalProperty: fileURLToPath(new URL("./tools/rental-property/index.html", import.meta.url)),
      },
    },
  },
});
