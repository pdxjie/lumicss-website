# LumiCSS Website - 项目说明

这是 LumiCSS Chrome 扩展的官方推广网站，基于 VitePress 构建。

## 项目结构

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
│   │   └── icons/          # 图标资源
│   ├── index.md            # 首页
│   ├── demo.md             # 在线演示页
│   ├── features.md         # 功能特性页
│   ├── download.md         # 下载安装页
│   └── docs.md             # 使用文档页
├── package.json            # 项目依赖
├── tailwind.config.js      # Tailwind CSS 配置
├── postcss.config.js       # PostCSS 配置
└── README.md               # 项目说明
```

## 主要功能

### 🏠 首页 (index.md)
- 产品介绍和核心价值展示
- 功能特性概览
- 统计数据展示
- 下载引导

### 🎮 在线演示 (demo.md)
- 交互式功能演示
- 模拟插件界面
- 实时编辑体验
- Vue 3 组件实现

### ✨ 功能特性 (features.md)
- 详细功能介绍
- 可视化元素选择演示
- Tailwind CSS 支持说明
- Monaco 编辑器特性

### 📥 下载安装 (download.md)
- 多浏览器支持说明
- 详细安装步骤
- 系统要求说明
- 故障排除指南

### 📚 使用文档 (docs.md)
- 快速入门指南
- 界面介绍
- 高级功能说明
- 学习资源推荐

## 技术特性

### 🎨 设计系统
- **Tailwind CSS**: 实用优先的CSS框架
- **自定义主题**: 品牌一致的视觉设计
- **响应式布局**: 完美适配各种设备
- **动画效果**: 丰富的交互动画

### 🚀 性能优化
- **VitePress**: 基于Vite的静态站点生成
- **代码分割**: 按需加载资源
- **图片优化**: 自动优化图片资源
- **SEO友好**: 完整的元数据支持

### 💻 开发体验
- **TypeScript**: 类型安全的开发
- **热重载**: 开发时实时更新
- **组件化**: 可复用的Vue组件
- **代码高亮**: 语法高亮支持

## 启动项目

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

## 自定义配置

### 修改主题颜色

在 `tailwind.config.js` 中修改颜色配置：

```javascript
theme: {
  extend: {
    colors: {
      'lumi': {
        // 自定义颜色值
      }
    }
  }
}
```

### 添加新页面

1. 在 `docs/` 目录下创建新的 Markdown 文件
2. 在 `docs/.vitepress/config.ts` 中更新导航配置
3. 添加相应的路由和侧边栏配置

### 自定义组件

在 `docs/.vitepress/theme/` 目录下添加 Vue 组件，然后在主题入口文件中注册。

## 部署说明

### GitHub Pages

项目配置已支持 GitHub Pages 部署：

1. 推送代码到 GitHub 仓库
2. 启用 GitHub Pages
3. 选择 GitHub Actions 作为部署源
4. 自动构建和部署

### Vercel/Netlify

支持一键部署到 Vercel 或 Netlify：

1. 连接 GitHub 仓库
2. 设置构建命令: `npm run build`
3. 设置输出目录: `docs/.vitepress/dist`

## 内容更新

### 添加新功能介绍

1. 在相应的 Markdown 文件中添加内容
2. 更新图片和截图资源
3. 测试交互式演示组件
4. 更新导航和链接

### 多语言支持

项目已预留多语言支持结构，可通过以下方式扩展：

1. 在 `docs/.vitepress/config.ts` 中配置多语言
2. 创建对应语言的目录结构
3. 翻译所有内容文件

## 贡献指南

1. Fork 项目仓库
2. 创建功能分支
3. 提交更改并推送
4. 创建 Pull Request

## 技术支持

如有问题或建议，请通过以下方式联系：

- GitHub Issues
- 邮件: support@lumicss.com
- 社区论坛

---

© 2024 LumiCSS Team. All rights reserved.