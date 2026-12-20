

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import vueDevTools from 'vite-plugin-vue-devtools'

// Configuration de Vite pour SmartCampus
export default defineConfig({
  plugins: [
    vue(),         // Prise en charge de Vue.js
    tailwindcss(), // Intégration de Tailwind CSS v4
    vueDevTools(), // Outils de développement Vue
  ],
})

