import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/components/**/*.{vue,js,ts}',
    './app/layouts/**/*.vue',
    './app/pages/**/*.vue',
    './app/composables/**/*.{js,ts}',
    './app/plugins/**/*.{js,ts}',
    './app/app.vue',
    './app/error.vue'
  ],
  theme: {
    extend: {
      colors: {
        bg:       '#0a0a0a',
        surface:  '#141414',
        surface2: '#1c1c1f',
        border:   'rgba(255,255,255,0.08)',
        muted:    '#8a8a92',
        secondary:'#c8c8d2',
        accent:   '#f4a949',
        green:    '#9ae17b',
        purple:   '#a855f7'
      },
      fontFamily: {
        sans: ['Source Sans Pro', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace']
      },
      letterSpacing: {
        tightest: '-0.055em'
      },
      keyframes: {
        scrollHint: {
          '0%, 100%': { transform: 'translateY(0)', opacity: '0.5' },
          '50%':       { transform: 'translateY(10px)', opacity: '1' }
        },
        rubberBand: {
          '0%':   { transform: 'scale3d(1,1,1)' },
          '30%':  { transform: 'scale3d(1.25,0.75,1)' },
          '40%':  { transform: 'scale3d(0.75,1.25,1)' },
          '50%':  { transform: 'scale3d(1.15,0.85,1)' },
          '65%':  { transform: 'scale3d(0.95,1.05,1)' },
          '75%':  { transform: 'scale3d(1.05,0.95,1)' },
          '100%': { transform: 'scale3d(1,1,1)' }
        },
        availPulse: {
          '0%, 100%': { boxShadow: '0 0 0 2px rgba(74,222,128,0.25)' },
          '50%':       { boxShadow: '0 0 0 6px rgba(74,222,128,0.04)' }
        }
      },
      animation: {
        'scroll-hint': 'scrollHint 2.4s ease-in-out infinite',
        'rubber-band': 'rubberBand 0.8s',
        'avail-pulse': 'availPulse 2.2s ease-in-out infinite'
      }
    }
  },
  plugins: []
} satisfies Config
