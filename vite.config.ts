import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { VitePWA, VitePWAOptions } from 'vite-plugin-pwa'

const vitePWAconfig: Partial<VitePWAOptions> = {
  workbox: {
    globPatterns: ['**\/*.{ts,js,css,html,svg,png,gif,woff2}'],
    runtimeCaching: [
      {
        urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
        handler: 'CacheFirst',
        options: {
          cacheName: 'google-fonts-cache',
          expiration: {
            maxEntries: 10,
            maxAgeSeconds: 60 * 60 * 24 * 365 // <== 365 days
          },
          cacheableResponse: {
            statuses: [0, 200]
          }
        }
      },
      {
        urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
        handler: 'CacheFirst',
        options: {
          cacheName: 'gstatic-fonts-cache',
          expiration: {
            maxEntries: 10,
            maxAgeSeconds: 60 * 60 * 24 * 365 // <== 365 days
          },
          cacheableResponse: {
            statuses: [0, 200]
          },
        }
      }
    ]
  },
  devOptions: {
    enabled: true
  },
  //injectRegister: 'inline',
  registerType: "autoUpdate",
  manifest: {
    "background_color": "#ffffff",
    "theme_color": "#7E1F86",
    // "name": "Unixfy.net",
    // "short_name": "Unixfy.net",
    // "start_url": "/",
    // "display": "standalone",
    // "icons": [
    //   {
    //     "src": "/images/largeicon.png",
    //     "sizes": "1000x1000",
    //     "type": "image/png",
    //     "purpose": "maskable any"
    //   }
    // ]
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: '0.0.0.0'
  },
  plugins: [
    VitePWA(vitePWAconfig),
    svelte(), 
  ],
})
