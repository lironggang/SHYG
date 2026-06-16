export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss'],

  devtools: { enabled: false },

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      titleTemplate: '%s | 上海悦工有限责任公司',
      meta: [
        {
          name: 'description',
          content:
            '上海悦工有限责任公司，专业从事智能化弱电系统的设计、施工与维护，为企业提供一体化智能建筑解决方案。',
        },
        {
          name: 'keywords',
          content:
            '智能化弱电系统,综合布线,安防系统,楼宇自控,智能化工程,上海弱电工程',
        },
        { name: 'author', content: '上海悦工有限责任公司' },
        { property: 'og:site_name', content: '上海悦工有限责任公司' },
        { property: 'og:type', content: 'website' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;700&display=swap',
        },
      ],
    },
  },

  nitro: {
    preset: 'static',
    prerender: {
      // 设置为 true，Nuxt 会自动抓取并预渲染所有可访问的页面
      crawlLinks: true,
    },
  },

  compatibilityDate: '2025-01-01',
})
