// https://nuxt.com/docs/api/configuration/nuxt-config
// Paths in app.head don't get the base URL added, so the tab icon needs it by hand
const base = (process.env.NUXT_APP_BASE_URL || '/').replace(/\/?$/, '/')

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@nuxt/icon'],

  components: [{ path: '~/components', pathPrefix: false }],

  // Bundle simple-icons locally — no runtime requests to the Iconify API
  icon: {
    serverBundle: 'local',
    clientBundle: { scan: true }
  },

  ssr: true,

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Yim Chik Kien — Full-Stack Developer',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#141416' },
        { name: 'author', content: 'Yim Chik Kien' },
        { property: 'og:title', content: 'Yim Chik Kien — Full-Stack Developer' },
        { property: 'og:type', content: 'website' }
      ],
      link: [
        { rel: 'icon', href: `${base}favicon.ico`, sizes: '16x16 32x32 48x48' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Source+Sans+Pro:wght@300;400;600;700;900&family=JetBrains+Mono:wght@400;500&display=swap' }
      ]
    }
  },

  css: ['~/assets/css/main.css'],

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/']
    },
    compressPublicAssets: { gzip: true, brotli: true }
  },

  vite: {
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'three': ['three'],
            'gsap':  ['gsap']
          }
        }
      }
    }
  }
})
