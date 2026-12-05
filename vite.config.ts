import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

// GitHub Pages sirve en https://jrodri22.github.io/Invitacion/
export default defineConfig({
  base: "/Invitacion/",
  plugins: [
    react(),
    tailwindcss(),
  ],
})
