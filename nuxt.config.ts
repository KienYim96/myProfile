// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],

  ssr: true,

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Yim Chik Kien — Full-Stack Developer',
      meta: [
        { name: 'description', content: 'Full-Stack Developer · Vue + Laravel · 5 years shipping healthcare, fintech, and brand-marketing web applications across Malaysia & Singapore.' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#141416' },
        { name: 'author', content: 'Yim Chik Kien' },
        { property: 'og:title', content: 'Yim Chik Kien — Full-Stack Developer' },
        { property: 'og:description', content: 'Vue + Laravel · 5 years · KL / Singapore' },
        { property: 'og:type', content: 'website' }
      ],
      link: [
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
            'gsap':  ['gsap'],
            'lenis': ['lenis']
          }
        }
      }
    }
  }
})
