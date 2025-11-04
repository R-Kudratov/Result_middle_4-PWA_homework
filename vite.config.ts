import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'

import { VitePWA } from 'vite-plugin-pwa'
import type { ManifestOptions } from 'vite-plugin-pwa'

const manifest: Partial<ManifestOptions> = {
  theme_color: '#242424',
  background_color: '#242424',
  icons: [
    {
      purpose: 'maskable',
      sizes: '512x512',
      src: 'icons/icon512_maskable.png',
      type: 'image/png',
    },
    {
      purpose: 'any',
      sizes: '512x512',
      src: 'icons/icon512_rounded.png',
      type: 'image/png',
    },
  ],
  orientation: 'any',
  display: 'standalone',
  name: 'Rick and Morty',
  short_name: 'Rick and Morty',
  start_url: '/',
}

const vitePWA = VitePWA({
  registerType: 'autoUpdate',
  workbox: {
    globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
  },
  manifest,
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), vitePWA],
  resolve: {
    alias: {
      '@shared': path.resolve(__dirname, 'src/shared'),
      '@widgets': path.resolve(__dirname, 'src/widgets'),
      '@features': path.resolve(__dirname, 'src/features'),
      '@entities': path.resolve(__dirname, 'src/entities'),
      '@pages': path.resolve(__dirname, 'src/pages'),
    },
  },
})
