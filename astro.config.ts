export default defineConfig({
  site: "https://aspizu.github.io",
  base: "/business-card/",
  devToolbar: {enabled: false},
  vite: {plugins: [tailwindcss()]},
})

import tailwindcss from "@tailwindcss/vite"
import {defineConfig} from "astro/config"
