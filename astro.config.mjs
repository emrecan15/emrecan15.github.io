import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  site: "https://emrecan15.github.io",
  base: "/",
  redirects: { "/penflow/": "/penartis/", "/tr/penflow/": "/tr/penartis/" },
  trailingSlash: "always",
  vite: { plugins: [tailwindcss()] },
});
