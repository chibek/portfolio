// @ts-check
import { defineConfig } from "astro/config";

import preact from "@astrojs/preact";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  site: "https://sergio-belena.pages.dev",
  i18n: {
    defaultLocale: "en",
    locales: ["es", "en"],
  },
  integrations: [
    // src/styles/index.css already pulls in the Tailwind layers.
    tailwind({ applyBaseStyles: false }),
    preact(),
    sitemap(),
  ],
});
