import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// For GitHub Pages deployment, change base to '/FlashCards/'
// For local dev or Netlify/Cloudflare Pages, keep as '/'
export default defineConfig({
  base: '/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'FlashCards — Interview Prep',
        short_name: 'FlashCards',
        description: 'OS, Firmware & Embedded systems interview prep cards',
        theme_color: '#1e1b4b',
        background_color: '#0f172a',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        scope: '/',
        // Add icon files to public/icons/ for full PWA install support:
        // icon-192x192.png and icon-512x512.png (maskable)
        icons: [],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,woff2}'],
        navigateFallback: 'index.html',
      },
      devOptions: {
        enabled: true,
      },
    }),
  ],
})
