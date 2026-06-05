import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// On GitHub Pages the app is served from /garmin-screen-designer/, but local dev
// runs at the root — so only apply the sub-path base for production builds.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/garmin-screen-designer/' : '/',
  plugins: [react(), tailwindcss()],
}))
