# 🎨 LumiCSS 官方网站

> 现代化 CSS 可视化编辑器的官方推广网站

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](https://github.com/lumicss/website)
[![Version](https://img.shields.io/badge/version-1.0.0-blue)](https://lumicss.com)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

## 🌟 网站特色

- **🎨 现代化设计**: 基于最新设计趋势，提供优雅的用户体验
- **⚡ 交互式演示**: 在线体验 LumiCSS 的核心功能
- **📱 完全响应式**: 完美适配桌面、平板和移动设备
- **🚀 性能优化**: 基于 VitePress 的超快加载速度
- **🎭 丰富动画**: 流畅的交互动画提升用户体验
- **🌍 SEO 友好**: 优化的元数据和结构化数据

## 📋 主要页面

### 🏠 [首页](/)
- 产品核心价值展示
- 功能特性概览
- 用户统计数据
- 立即下载引导

### 🎮 [在线演示](/demo)
- 交互式功能体验
- 模拟插件界面
- 实时编辑演示
- 功能完整展示

### ✨ [功能特性](/features)
- 详细功能介绍
- 可视化演示
- 技术优势说明
- 使用场景展示

### 📥 [下载安装](/download)
- 多浏览器支持
- 详细安装指南
- 系统要求说明
- 故障排除方案

### 📚 [使用文档](/docs)
- 快速入门教程
- 完整功能指南
- 最佳实践建议
- 常见问题解答

## 🛠 技术栈

- **框架**: VitePress (基于 Vue 3 + Vite)
- **样式**: Tailwind CSS + 自定义主题
- **交互**: TypeScript + Vue 3 Composition API
- **动画**: CSS Animations + Transitions
- **构建**: Vite + Rollup
- **部署**: GitHub Pages / Vercel / Netlify

## 🚀 快速开始

### 环境要求

- Node.js >= 16.0.0
- npm >= 7.0.0

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 `http://localhost:5173` 查看网站

### 构建生产版本

```bash
npm run build
```

构建文件输出到 `docs/.vitepress/dist`

### 预览构建结果

```bash
npm run preview
```

## 📁 项目结构

```
lumicss-website/
├── docs/                    # VitePress 文档目录
│   ├── .vitepress/         # VitePress 配置
│   │   ├── config.ts       # 主配置文件
│   │   └── theme/          # 自定义主题
│   │       ├── index.ts    # 主题入口
│   │       └── custom.css  # 自定义样式
│   ├── public/             # 静态资源
│   │   ├── images/         # 图片资源
│   │   ├── icons/          # 图标资源
│   │   ├── logo.svg        # 网站Logo
│   │   └── hero-image.svg  # 首页插图
│   ├── index.md            # 首页内容
│   ├── demo.md             # 在线演示页
│   ├── features.md         # 功能特性页
│   ├── download.md         # 下载安装页
│   └── docs.md             # 使用文档页
├── package.json            # 项目依赖
├── tailwind.config.js      # Tailwind 配置
├── postcss.config.js       # PostCSS 配置
└── README.md               # 项目说明
```

## 🎨 设计系统

### 配色方案

- **主色调**: `#3b82f6` (蓝色)
- **辅助色**: `#8b5cf6` (紫色)
- **强调色**: `#ec4899` (粉色)
- **成功色**: `#10b981` (绿色)
- **警告色**: `#f59e0b` (橙色)
- **错误色**: `#ef4444` (红色)

### 字体系统

- **主字体**: Inter, -apple-system, BlinkMacSystemFont
- **等宽字体**: Monaco, Menlo, 'Courier New', monospace
- **中文字体**: 'PingFang SC', 'Microsoft YaHei', sans-serif

### 间距规范

基于 Tailwind CSS 的 4px 基础单位系统：
- `xs`: 4px
- `sm`: 8px
- `md`: 16px
- `lg`: 24px
- `xl`: 32px
- `2xl`: 48px

## 🔧 自定义配置

### 修改主题色

在 `tailwind.config.js` 中调整颜色配置：

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        'lumi': {
          50: '#eff6ff',
          100: '#dbeafe',
          // ... 更多色阶
          900: '#1e3a8a',
        }
      }
    }
  }
}
```

### 添加新页面

1. 在 `docs/` 目录创建新的 `.md` 文件
2. 更新 `docs/.vitepress/config.ts` 中的导航配置
3. 添加相应的路由和侧边栏设置

### 自定义组件

在 `docs/.vitepress/theme/` 目录下创建 Vue 组件：

```vue
<template>
  <div class="custom-component">
    <!-- 组件内容 -->
  </div>
</template>

<script setup>
// 组件逻辑
</script>

<style scoped>
/* 组件样式 */
</style>
```

## 📈 性能优化

- **代码分割**: 自动按路由分割代码包
- **图片优化**: 使用 WebP 格式和懒加载
- **CSS优化**: Purge 未使用的样式
- **缓存策略**: 设置合理的缓存头
- **压缩**: Gzip/Brotli 压缩

## 🌐 部署方案

### GitHub Pages

1. 推送到 GitHub 仓库
2. 启用 GitHub Pages
3. 选择 GitHub Actions 部署
4. 自动构建和发布

### Vercel

1. 连接 GitHub 仓库
2. 设置构建命令: `npm run build`
3. 设置输出目录: `docs/.vitepress/dist`
4. 一键部署

### Netlify

1. 连接代码仓库
2. 配置构建设置
3. 设置环境变量
4. 自动部署

## 📝 内容管理

### 添加新内容

1. 编辑相应的 Markdown 文件
2. 添加必要的图片和资源
3. 更新导航和链接
4. 测试响应式布局

### 多语言支持

预留了多语言支持结构，可扩展支持：
- 英文 (EN)
- 中文 (ZH)
- 日文 (JA)
- 韩文 (KO)

## 🤝 贡献指南

1. Fork 项目仓库
2. 创建功能分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'Add some amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 提交 Pull Request

## 📊 统计数据

- **页面数量**: 5个主要页面
- **组件数量**: 20+ Vue组件
- **代码行数**: 2000+ 行
- **资源文件**: 10+ 图标和插图
- **响应断点**: 3个主要断点

## 🛡 浏览器支持

- ✅ Chrome 88+
- ✅ Firefox 85+
- ✅ Safari 14+
- ✅ Edge 88+
- ⚠️ IE 不支持

## 📞 技术支持

- **GitHub Issues**: [提交问题](https://github.com/lumicss/website/issues)
- **邮箱**: support@lumicss.com
- **社区**: [访问论坛](https://community.lumicss.com)
- **文档**: [查看文档](https://docs.lumicss.com)

## 📄 开源协议

本项目采用 MIT 协议 - 查看 [LICENSE](LICENSE) 文件了解详情

## 🙏 致谢

感谢所有为 LumiCSS 项目做出贡献的开发者和设计师！

---

<div align="center">

**[访问官网](https://lumicss.com) • [下载扩展](https://lumicss.com/download) • [查看文档](https://lumicss.com/docs)**

Made with ❤️ by LumiCSS Team

</div>