export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  modules: ['@nuxt/ui', '@nuxt/content'],
  css: ['~/assets/css/main.css'],
  app: {
    // GitHub Pages project site: https://alexis59495.github.io/ana-site/
    baseURL: '/ana-site/',
    head: {
      htmlAttrs: { lang: 'fr' },
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/ana-site/logo.svg' }],
    },
  },
  runtimeConfig: {
    // Set NUXT_PUBLIC_LIGHTWIDGET_ID at generate time; empty hides the Instagram feed.
    public: { lightwidgetId: '' },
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
