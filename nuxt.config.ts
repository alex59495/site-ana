export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  modules: ['@nuxt/ui', '@nuxt/content'],
  css: ['~/assets/css/main.css'],
  app: {
    // GitHub Pages project site: https://alex59495.github.io/site-ana/
    baseURL: '/site-ana/',
    head: {
      htmlAttrs: { lang: 'fr' },
      link: [
        { rel: 'icon', type: 'image/png', href: '/site-ana/favicon.png' },
        { rel: 'apple-touch-icon', href: '/site-ana/apple-touch-icon.png' },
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
