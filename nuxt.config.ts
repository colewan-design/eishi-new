export default defineNuxtConfig({
  // Pages are prerendered to static HTML by `nuxt generate`, so crawlers and
  // link previews get real content and per-page <head> tags without running JS.
  ssr: true,

  devtools: { enabled: false },

  // Keep CSS in cacheable files instead of inlining ~1.8MB into every page.
  features: {
    inlineStyles: false,
  },

  experimental: {
    viteEnvironmentApi: true,
    // The host serves /about as a 301 to /about/, so link straight to the
    // trailing-slash URL (which is also the canonical URL).
    defaults: {
      nuxtLink: {
        trailingSlash: 'append',
      },
    },
  },

  modules: [
    'vuetify-nuxt-module',
    '@pinia/nuxt',
  ],

  vuetify: {
    vuetifyOptions: {
      theme: {
        defaultTheme: 'light',
        themes: {
          light: {
            colors: {
              primary: '#0066CC',
              secondary: '#00B4D8',
              accent: '#6D28D9',
              background: '#FFFFFF',
              surface: '#F8FAFC',
              'surface-variant': '#F1F5F9',
              success: '#10B981',
              error: '#EF4444',
              warning: '#F59E0B',
              info: '#06B6D4',
              'text-primary': '#1E293B',
              'text-secondary': '#64748B',
              'text-tertiary': '#94A3B8',
              border: '#E2E8F0',
              divider: '#E2E8F0',
            },
          },
        },
      },
      // No icon font: the only icons (tour back buttons) are inline SVGs.
      // Leaving 'mdi' here makes the module inject ~300KB of render-blocking CSS.
      icons: false,
    },
  },

  css: [
    '~/assets/css/main.css',
    'swiper/css',
    'swiper/css/autoplay',
    'swiper/css/pagination',
    'swiper/css/navigation',
    'swiper/css/effect-fade',
    'aos/dist/aos.css',
  ],

  app: {
    head: {
      // Overridden per language by useRouteSeo(); Japanese is the default.
      htmlAttrs: { lang: 'ja' },
      meta: [
        { charset: 'UTF-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
        { name: 'apple-mobile-web-app-title', content: 'EISHI Partners' },
        { name: 'theme-color', content: '#0A1F44' },
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        // One stylesheet for all three families. Inter comes from Google too
        // (variable, split by script) instead of rsms.me, whose five full
        // static files added about 550KB to every first visit.
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&family=Inter:ital,wght@0,100..900;1,100..900&display=swap' },
      ],
      script: [
        {
          innerHTML: `window._analyticsId = '8jz5QPrSsMf7PQKX5z8yOl6IwhInGBnA'; window._analyticsUrl = 'https://alyse.salidumay.com';`,
        },
        {
          src: 'https://alyse.salidumay.com/tracker.js',
          defer: true,
        },
      ],
    },
  },

  runtimeConfig: {
    public: {
      mapboxToken: process.env.NUXT_PUBLIC_MAPBOX_TOKEN || '',
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || '',
    },
  },

  compatibilityDate: '2025-06-06',
})
