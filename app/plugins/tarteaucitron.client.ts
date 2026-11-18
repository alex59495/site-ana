// Cookie consent (CNIL): third-party embeds load only after the visitor accepts them.
// tarteaucitron is served from /tarteaucitron/ (copied by scripts/copy-tarteaucitron.mjs).
declare global {
  interface Window {
    tarteaucitron?: any
    tarteaucitronForceLanguage?: string
  }
}

export default defineNuxtPlugin(() => {
  const base = useRuntimeConfig().app.baseURL
  window.tarteaucitronForceLanguage = 'fr'

  const script = document.createElement('script')
  script.src = `${base}tarteaucitron/tarteaucitron.min.js`
  script.onload = () => {
    const tac = window.tarteaucitron
    tac.services.lightwidget = {
      key: 'lightwidget',
      type: 'social',
      name: 'Instagram (LightWidget)',
      uri: 'https://lightwidget.com/privacy-policy/',
      needConsent: true,
      cookies: [],
      js() {
        tac.fallback(['lightwidget_feed'], (el: HTMLElement) =>
          `<iframe src="https://cdn.lightwidget.com/widgets/${encodeURIComponent(el.dataset.widgetId ?? '')}.html" title="Dernières publications Instagram d'ANA" scrolling="no" class="lightwidget-widget" style="width:100%;border:0;overflow:hidden;"></iframe>`)
        tac.addScript('https://cdn.lightwidget.com/widgets/lightwidget.js', 'lightwidget-js')
      },
      fallback() {
        tac.fallback(['lightwidget_feed'], tac.engage('lightwidget'))
      },
    }
    tac.init({
      privacyUrl: `${base}mentions-legales`,
      orientation: 'bottom',
      bodyPosition: 'top',
      showAlertSmall: false,
      showIcon: false,
      highPrivacy: true,
      DenyAllCta: true,
      AcceptAllCta: true,
      handleBrowserDNTRequest: false,
      removeCredit: true,
      moreInfoLink: true,
      mandatory: false,
      googleConsentMode: false,
      bingConsentMode: false,
      pianoConsentMode: false,
      piwikConsentMode: false,
    })
    tac.job = tac.job || []
    tac.job.push('lightwidget')
  }
  document.head.appendChild(script)
})
