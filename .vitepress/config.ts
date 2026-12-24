import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { defineConfig } from 'vitepress'

/** 静态资源 URL：带内容哈希（md5 前 8 位），与 PHP 侧同一套写法；CSS/JS 由 VitePress 输出带哈希的文件名。 */
const asset = (p: string) => {
  try {
    return `${p}?v=${createHash('md5').update(readFileSync(`public${p}`)).digest('hex').slice(0, 8)}`
  } catch {
    return p
  }
}

export default defineConfig({
  lang: 'zh-Hans',
  base: '/',
  title: 'WXies Docs',
  description: 'WXies Team 工具 API 与产品文档',
  head: [
    // 与 Homepage 同一套图标（同一份 Apple 网格产物），本地托管不再跨站热链
    ['link', { rel: 'icon', href: asset('/favicon.ico'), sizes: '32x32' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: asset('/icons/icon.svg') }],
    ['link', { rel: 'apple-touch-icon', href: asset('/apple-touch-icon.png') }],
    ['meta', { property: 'og:image', content: asset('/icons/og-512.png') }]
  ],
  outDir: './dist',
  transformPageData(pageData) {
    const image = (pageData.frontmatter as { hero?: { image?: { src?: string } } }).hero?.image
    if (image?.src?.startsWith('/')) image.src = asset(image.src)
  },
  // AGENTS.md 是仓库指令文件，不产出页面（否则会部署成 doc.horatio.cn/AGENTS.html）
  srcExclude: ['AGENTS.md'],
  vite: {
    build: {
      emptyOutDir: false
    }
  },
  themeConfig: {
    repo: 'WXies-Team/Homepage',
    docsRepo: 'https://github.com/WXies-Team/Doc',
    docsBranch: 'main',
    editLink: {
      pattern: 'https://github.com/WXies-Team/Doc/edit/main/:path',
      text: '在 GitHub 上编辑此页'
    },
    docsDir: '.',
    logo: asset('/icons/icon.svg'),
    nav: [
      { text: '首页', link: 'https://www.wxies.cn' }
    ],
    sidebar: [
      {
        text: '文档',
        items: [
          { text: '用户协议', link: '/terms' },
          { text: '隐私政策', link: '/privacy' }
        ]
      },
      {
        text: 'API 文档',
        items: [
          { text: 'API 文档', link: '/tool/' },
          { text: '获取 QQ 头像', link: '/tool/qava' },
          { text: '获取 QQ 群头像', link: '/tool/qgava' },
          { text: '必应每日壁纸', link: '/tool/bing' },
          { text: '短链服务', link: '/tool/shortener' }
        ]
      }
    ],
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    footer: {
      message: 'Released under the MPL-2.0 License.',
      copyright: 'Copyright © 2021-2026 WXies Team'
    },
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },
    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'medium'
      }
    },
    darkModeSwitchLabel: '外观',
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '菜单',
  }
})