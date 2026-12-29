import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

// Google Analytics 4 Measurement ID for www.floydmethod.com.
// The tag is added to every page only when this holds a real ID (G-...); empty means off.
const GA_ID = "";

function googleAnalytics() {
  const valid = /^G-[A-Z0-9]{6,}$/.test(GA_ID);
  return {
    name: "tfm-google-analytics",
    transformIndexHtml(html) {
      if (!valid || html.includes("googletagmanager.com/gtag/js")) return html;
      const tag = `<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
    <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","${GA_ID}");</script>`;
      return html.replace(/<head>/i, (m) => `${m}\n    ${tag}`);
    },
  };
}

export default defineConfig({
  plugins: [googleAnalytics()],
  build: {
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL("./index.html", import.meta.url)),
        storefront: fileURLToPath(new URL("./digital-factory/index.html", import.meta.url)),
        daycare: fileURLToPath(new URL("./digital-factory/home-daycare-tax-kit/index.html", import.meta.url)),
        agentRelease: fileURLToPath(new URL("./digital-factory/ai-agent-release-kit/index.html", import.meta.url)),
        makerMargin: fileURLToPath(new URL("./tools/maker-margin/index.html", import.meta.url)),
        rentalProperty: fileURLToPath(new URL("./tools/rental-property/index.html", import.meta.url)),
        tfmStudio: fileURLToPath(new URL("./tfm-studio/index.html", import.meta.url)),
        tfmStudioThanks: fileURLToPath(new URL("./tfm-studio/thanks.html", import.meta.url)),
        privacy: fileURLToPath(new URL("./privacy/index.html", import.meta.url)),
      },
    },
  },
});
