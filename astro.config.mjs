// @ts-check
import { defineConfig, envField } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";
// https://astro.build/config
export default defineConfig({
  output: "static",
  devToolbar: {
    enabled: false,
  },

  env: {
    schema: {
      PUBLIC_API_URL_CONTACT: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
      PUBLIC_TURNSTILE_SITE_KEY: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
    },
  },

  vite: {
    plugins: [tailwindcss()]  
  },
  integrations: [react()],
});
