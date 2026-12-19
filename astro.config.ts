export default defineConfig({
  site: "https://aspizu.github.io",
  base: "/business-card/",
  devToolbar: {enabled: false},
  vite: {
    plugins: [tailwindcss()],
    build: {target: "chrome80"},
    css: {postcss: {plugins: [postcssPresetEnv()]}},
  },
})

import tailwindcss from "@tailwindcss/vite"
import {defineConfig} from "astro/config"
import postcssPresetEnv from "postcss-preset-env"
