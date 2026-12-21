export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  modules: ['@nuxt/ui', '@nuxt/content'],
  css: ['~/assets/css/main.css'],
  app: {
    // GitHub Pages project site: https://alexis59495.github.io/ana-site/
    baseURL: '/ana-site/',
    head: {
      htmlAttrs: { lang: 'fr' },
      link: [
        { rel: 'icon', type: 'image/png', href: '/ana-site/favicon.png' },
        { rel: 'apple-touch-icon', href: '/ana-site/apple-touch-icon.png' },
      ],
      meta: [{ name: 'theme-color', content: '#f5f2de' }],
    },
  },
  content: {
    experimental: { sqliteConnector: 'native' },
  },
  // Icons are bundled so the site never calls the Iconify API (no third-party requests).
  icon: {
    serverBundle: 'local',
    clientBundle: { scan: true },
  },
  nitro: {
    prerender: { routes: ['/'], crawlLinks: true, failOnError: true },
  },
})
