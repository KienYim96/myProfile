import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
//
// IMPORTANT: If this site is deployed to a project repo (e.g.
// `<user>/personal-blog` instead of `<user>.github.io`), set
// `base: '/personal-blog/'` below so asset paths resolve correctly.
export default defineConfig({
  title: 'Yim Chik Kien',
  description: 'Full-Stack Developer · Vue + Laravel · Kuala Lumpur / Singapore',
  lang: 'en-US',
  cleanUrls: true,
  lastUpdated: true,
  srcExclude: ['README.md', 'CLAUDE.md'],

  head: [
    ['meta', { name: 'author', content: 'Yim Chik Kien' }],
    ['meta', { name: 'theme-color', content: '#0ea5e9' }],
    ['link', { rel: 'preload', as: 'image', href: '/avatar.svg' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'preload', as: 'style', href: 'https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap', onload: "this.onload=null;this.rel='stylesheet'" }],
    ['noscript', {}, '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap">'],
  ],

  vite: {
    ssr: {
      noExternal: ['mark.js']
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/vue')) return 'vue'
            if (id.includes('node_modules/vitepress')) return 'vitepress'
          }
        }
      }
    }
  },

  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'About', link: '/#about' },
      { text: 'Projects', link: '/#projects' },
      { text: 'Skills', link: '/#skills' },
      { text: 'Blog', link: '/blog/' },
      { text: 'Contact', link: '/#contact' }
    ],

    sidebar: {
      '/blog/': [
        {
          text: 'Posts',
          items: [
            { text: 'From COBOL intern to full-stack', link: '/blog/from-cobol-to-fullstack' }
          ]
        }
      ]
    },

    socialLinks: [
      // TODO: replace with your GitHub username
      { icon: 'github', link: 'https://github.com/' }
    ],

    footer: {
      message: 'Built with VitePress + Tailwind CSS',
      copyright: '© Yim Chik Kien'
    },

    search: {
      provider: 'local'
    }
  }
})
