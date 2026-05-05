import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({ 
      registerType: 'autoUpdate',
      manifest: {
        name: 'La Mia App Offline',
        short_name: 'MiaApp',
        description: 'Il mio programma in JSX',
        theme_color: '#ffffff',
        icons: [
          {
            src: 'pwa-192x192.png', // Devi avere queste icone nella cartella public
            sizes: '192x192',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})