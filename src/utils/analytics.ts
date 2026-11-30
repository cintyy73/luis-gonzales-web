/**
 * Medicion con Google Analytics 4.
 *
 * Propiedad GA4 de luisgonzalez.com.ar. Si GA_MEASUREMENT_ID queda vacio no se carga nada.
 * Para activarlo: crear una propiedad GA4 en analytics.google.com con la cuenta de Luis,
 * agregar un flujo de datos "Web" para luisgonzalez.com.ar y pegar aca el ID (G-XXXXXXXXXX).
 *
 * Eventos que se registran (ver en GA4 > Informes > Interaccion > Eventos):
 *  - contacto_whatsapp  { ubicacion, promo? }  clic en cualquier boton/link a WhatsApp
 *  - contacto_llamada   { ubicacion }          clic en "Llamar"
 *  - contacto_email     { ubicacion }          clic en un link de email
 *  - contacto_formulario { servicio }          envio del formulario de contacto
 * "ubicacion" es el id de la seccion donde estaba el boton (promos, hero, contacto, ...).
 */
export const GA_MEASUREMENT_ID: string = 'G-F17R4WC3BF'

/**
 * Contenedor de Google Tag Manager (para pixeles/etiquetas que se agreguen desde GTM).
 * IMPORTANTE: GA4 ya se carga directo desde aca. No crear en GTM una etiqueta GA4 con
 * G-F17R4WC3BF, porque cada visita se contaria dos veces.
 */
export const GTM_CONTAINER_ID: string = 'GTM-WTLKNWTC'

type Params = Record<string, string | number | undefined>

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

const enabled = () => typeof window !== 'undefined' && GA_MEASUREMENT_ID !== ''

export const trackEvent = (name: string, params: Params = {}): void => {
  if (!enabled() || !window.gtag) return
  window.gtag('event', name, params)
}

const sectionOf = (el: Element): string =>
  el.closest('section[id], header, footer')?.getAttribute('id') ??
  el.closest('header, footer')?.tagName.toLowerCase() ??
  'otro'

/** Registra los clics de contacto de toda la pagina con un solo listener. */
const onDocumentClick = (e: MouseEvent) => {
  const link = (e.target as Element | null)?.closest?.('a[href]')
  if (!link) return
  const href = link.getAttribute('href') ?? ''
  const ubicacion = link.getAttribute('data-track-location') ?? sectionOf(link)

  if (href.startsWith('https://wa.me/')) {
    trackEvent('contacto_whatsapp', { ubicacion, promo: link.getAttribute('data-promo') ?? undefined })
  } else if (href.startsWith('tel:')) {
    trackEvent('contacto_llamada', { ubicacion })
  } else if (href.startsWith('mailto:')) {
    trackEvent('contacto_email', { ubicacion })
  }
}

const loadScript = (src: string) => {
  const script = document.createElement('script')
  script.async = true
  script.src = src
  document.head.appendChild(script)
}

/** Carga Google Tag Manager (equivale al snippet oficial de GTM). */
const initTagManager = () => {
  if (typeof window === 'undefined' || GTM_CONTAINER_ID === '') return
  if (document.querySelector('script[src*="googletagmanager.com/gtm.js"]')) return
  window.dataLayer = window.dataLayer ?? []
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
  loadScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`)
}

export const initAnalytics = (): void => {
  initTagManager()
  if (!enabled() || window.gtag) return

  loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`)

  window.dataLayer = window.dataLayer ?? []
  window.gtag = function gtag() {
    // gtag necesita el objeto `arguments` original, no un array
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_MEASUREMENT_ID)

  document.addEventListener('click', onDocumentClick, { capture: true })
}
