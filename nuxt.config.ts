// https://nuxt.com/docs/api/configuration/nuxt-config
import tsconfigPaths from 'vite-tsconfig-paths'
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  components: false, // отключаем автоподхват

  ui: {
    colorMode: false,
  },
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@pinia/nuxt',
    'pinia-plugin-persistedstate/nuxt',
    '@nuxtjs/seo',
  ],
  pinia: {
    storesDirs: ['./stores/**'],
  },
  dir: {
    layouts: './src/app/layouts',
    pages: './src/pages',
  },
  imports: {
    dirs: ['src/shared/utils'],
  },
  vite: {
    plugins: [tsconfigPaths(), tailwindcss()],
    // Добавляем правильную обработку SVG-файлов
    assetsInclude: ['**/*.svg'],
  },
  sitemap: {
    sources: ['/api/sitemap/urls'],
    defaults: {
      lastmod: new Date().toISOString(),
      changefreq: 'daily',
      priority: 0.5,
    },
  },
  css: ['./src/app/styles/main.css'],
})
