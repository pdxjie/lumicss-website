import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'LumiCSS',
  description: 'Modern CSS Visual Editor - 现代化的 CSS 可视化编辑助手',
  base: '/lumicss-website/',
  lang: 'zh-CN',
  
  head: [
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1' }],
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['meta', { name: 'theme-color', content: '#1e293b' }],
    ['meta', { property: 'og:title', content: 'LumiCSS - Modern CSS Visual Editor' }],
    ['meta', { property: 'og:description', content: '现代化的 CSS 可视化编辑助手，支持 Tailwind CSS 项目的实时样式调试' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    // 强制暗色模式
    ['script', {}, `
      (function() {
        // 强制设置暗色模式
        document.documentElement.classList.add('dark');
        localStorage.setItem('vitepress-theme-appearance', 'dark');
        // 防止主题切换
        Object.defineProperty(window, 'localStorage', {
          value: new Proxy(window.localStorage, {
            set: function(target, property, value, receiver) {
              if (property === 'vitepress-theme-appearance') {
                return Reflect.set(target, property, 'dark', receiver);
              }
              return Reflect.set(target, property, value, receiver);
            }
          })
        });
      })();
    `]
  ],

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'LumiCSS',
    
    nav: [
      { text: '首页', link: '/' },
      { text: '功能介绍', link: '/features' },
      { text: '使用文档', link: '/docs' }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/lumicss/lumicss' }
    ],

    footer: {
      message: 'Released under the Apache2.0 License.',
      copyright: 'Copyright © 2025 Created By IT 派同学'
    },

    search: {
      provider: 'local'
    },

    editLink: {
      pattern: 'https://github.com/lumicss/lumicss/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    }
  },

  markdown: {
    theme: {
      // 只使用暗色主题
      light: 'github-light',
      dark: 'github-dark'
    },
    lineNumbers: true
  }
})