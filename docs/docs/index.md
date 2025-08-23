# 使用文档

欢迎使用 LumiCSS！这里是完整的使用指南，帮助你快速上手并充分利用这款强大的CSS编辑工具。

## 🚀 快速开始

### 安装插件

1. **从 Chrome Web Store 安装** (推荐)
   - 访问 [Chrome Web Store](https://chrome.google.com/webstore)
   - 搜索 "LumiCSS"
   - 点击 "添加至Chrome" 按钮

2. **手动安装开发版**
   - 下载最新版本的插件包
   - 打开 Chrome 扩展管理页面 (`chrome://extensions/`)
   - 开启"开发者模式"
   - 点击"加载已解压的扩展程序"
   - 选择插件文件夹

### 首次使用

安装完成后，你会在浏览器工具栏看到 LumiCSS 图标：

1. **激活插件**：点击工具栏图标或使用快捷键 `Ctrl+Shift+L` (Windows/Linux) 或 `Cmd+Shift+L` (Mac)
2. **选择元素**：将鼠标悬停在页面元素上，会看到高亮框和信息提示
3. **开始编辑**：点击任意元素进入编辑模式

## 🎯 基础操作

### 元素选择

#### 悬停预览模式
- **鼠标悬停**：查看元素的基本信息和Box Model
- **即时预览**：无需点击即可看到元素属性
- **智能高亮**：清晰显示元素边界和层级关系

#### 精确选择模式
- **单击选择**：点击元素进入编辑模式
- **固定面板**：选中后编辑面板固定显示
- **切换选择**：点击其他元素可快速切换

#### 快捷键操作
```
Esc         - 退出编辑模式/返回悬停模式
Ctrl+Z      - 撤销上次修改
双击面板     - 重启悬停模式
```

### 编辑面板介绍

编辑面板包含以下核心功能区域：

#### 1. 元素信息区
- **标签名称**：显示HTML标签类型
- **元素路径**：显示CSS选择器路径
- **尺寸信息**：宽度、高度、位置等详细信息

#### 2. 类名管理区
- **类名列表**：显示所有CSS类名
- **快速删除**：点击类名旁的 ❌ 快速删除
- **类名编辑**：点击类名进入CSS编辑模式

#### 3. 搜索添加区 (Tailwind 模式)
- **智能搜索**：输入关键词搜索Tailwind类名
- **实时预览**：搜索结果显示颜色和效果预览
- **快速添加**：点击搜索结果直接添加类名

#### 4. CSS编辑区 (CSS 模式)
- **Monaco编辑器**：专业代码编辑体验
- **语法高亮**：清晰的代码结构显示
- **智能补全**：自动补全CSS属性和值

#### 5. DOM树导航区
- **层级结构**：可视化DOM树结构
- **快速定位**：点击节点快速选择元素
- **深度控制**：调节显示的层级深度

## 💡 高级功能

### 样式历史管理

LumiCSS 提供强大的历史记录功能，让你可以放心实验各种样式。

#### 自动保存
- **每次修改**：自动保存到历史记录
- **智能标记**：记录修改类型和时间
- **元素关联**：历史记录与具体元素关联

#### 撤销重做
- **一键撤销**：点击撤销按钮或使用 `Ctrl+Z`
- **批量撤销**：连续撤销多个修改
- **状态恢复**：完整恢复元素的样式状态

#### 历史记录查看
```javascript
// 在控制台查看历史记录
window.debugCSSHistory()
```

### 差异对比模式

差异模式让你清楚看到所有修改内容。

#### 启用差异模式
1. 选择要编辑的元素
2. 点击更多菜单 → "差异模式"
3. 开始进行样式修改

#### 查看差异
- **新增类名**：绿色标记 `+ new-class`
- **删除类名**：红色标记 `- old-class`
- **修改统计**：显示总计修改数量

#### 导出差异
- **复制差异**：复制修改摘要到剪贴板
- **重置更改**：一键恢复到原始状态
- **应用更改**：确认所有修改

### 响应式预览

测试不同设备下的显示效果。

#### 内置设备预设
- **iPhone 13**: 375×812px
- **iPad Air**: 820×1180px  
- **MacBook Air**: 1440×900px

#### 使用步骤
1. 选择要预览的元素
2. 点击更多菜单 → "响应式预览"
3. 选择目标设备尺寸
4. 在预览窗口中实时查看效果

#### 自定义尺寸
- 在预览模式下可以拖拽调整尺寸
- 支持横竖屏切换
- 实时显示当前尺寸信息

### 代码复制功能

快速复制各种格式的代码。

#### 复制选项
1. **复制类名**：仅复制CSS类名列表
2. **复制HTML**：完整的HTML元素代码
3. **复制组件**：清理后的组件模板代码
4. **复制样式**：计算后的CSS样式规则

#### 组件复制特性
- 自动清理临时属性
- 生成可复用的模板代码
- 保留核心样式和结构
- 添加有用的注释信息

## 🛠️ 配置选项

### 插件设置

通过插件弹出菜单可以访问设置选项：

#### 外观设置
- **面板透明度**：调整编辑面板的透明度 (0-100%)
- **动画效果**：开启/关闭界面动画效果
- **主题选择**：浅色/深色主题切换

#### 性能设置
- **动画开关**：禁用动画提升性能
- **历史记录数量**：设置最大历史记录条数 (默认50条)
- **缓存管理**：清理插件缓存数据

#### 功能设置
- **默认模式**：设置启动时的默认编辑模式
- **快捷键**：自定义快捷键组合
- **语言设置**：界面语言选择 (中文/English)

#### Tailwind配置
- **自定义配置**：导入项目的Tailwind配置文件
- **JIT模式**：开启任意值语法支持
- **扩展类名**：添加自定义类名定义

### 高级配置

#### 自定义Tailwind配置
```javascript
// tailwind.config.js 示例
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f9ff',
          500: '#3b82f6',
          900: '#1e3a8a'
        }
      },
      spacing: {
        '72': '18rem',
        '84': '21rem'
      }
    }
  }
}
```

#### 键盘快捷键自定义
- **激活插件**: `Ctrl+Shift+L`
- **撤销修改**: `Ctrl+Z`
- **重做修改**: `Ctrl+Y`
- **切换模式**: `Ctrl+Shift+M`
- **打开设置**: `Ctrl+Shift+,`

## 🔧 故障排除

### 常见问题

#### 插件无法激活
1. **检查权限**：确保插件有访问当前网站的权限
2. **刷新页面**：有时需要刷新页面重新加载
3. **检查控制台**：查看是否有JavaScript错误

#### 样式修改不生效
1. **CSS优先级**：可能被其他样式覆盖
2. **刷新缓存**：清除浏览器缓存重新加载
3. **检查语法**：确保CSS语法正确

#### 性能问题
1. **禁用动画**：在设置中关闭动画效果
2. **减少历史记录**：降低最大历史记录数量
3. **关闭不必要的功能**：只启用需要的功能

#### 兼容性问题
1. **检查浏览器版本**：需要Chrome 88+
2. **检查网站CSP**：某些网站的安全策略可能阻止插件
3. **尝试隐私模式**：排除其他扩展的干扰

### 调试工具

#### 开发者模式
- 在扩展管理页面开启"开发者模式"
- 可以查看插件的后台页面和内容脚本
- 访问详细的错误日志

#### 控制台命令
```javascript
// 查看插件状态
window.lumiCSSDebug?.getStatus()

// 查看历史记录
window.debugCSSHistory()

// 清除所有数据
window.lumiCSSDebug?.clearData()

// 重置插件状态
window.lumiCSSDebug?.reset()
```

## 📞 获取支持

### 社区支持
- **GitHub Issues**: [提交问题报告](https://github.com/yourusername/lumi-css/issues)
- **讨论区**: [功能讨论和经验分享](https://github.com/yourusername/lumi-css/discussions)
- **文档反馈**: 发现文档问题请提交PR

### 联系方式
- **邮箱**: support@lumicss.com
- **微信群**: 扫描二维码加入用户群
- **QQ群**: 123456789

### 贡献代码
我们欢迎社区贡献！请查看 [贡献指南](https://github.com/yourusername/lumi-css/blob/main/CONTRIBUTING.md) 了解如何参与项目开发。

---

## 下一步

现在你已经掌握了 LumiCSS 的基本使用方法，建议你：

1. **实践练习**: 在实际项目中使用插件进行样式调试
2. **探索高级功能**: 尝试差异模式和响应式预览等功能
3. **自定义配置**: 根据工作流程调整插件设置
4. **分享经验**: 在社区中分享使用技巧和最佳实践

愉快的编码！🎉

<style scoped>
/* 卡片样式 */
.usage-card {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  margin: 1.5rem 0;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  border: 1px solid #e5e7eb;
  transition: all 0.3s ease;
}

.usage-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.feature-section {
  background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
  border-radius: 16px;
  padding: 2rem;
  margin: 2rem 0;
}

.operation-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin: 2rem 0;
}

.operation-item {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  border: 1px solid #e5e7eb;
}

.operation-item h4 {
  color: #1f2937;
  margin-bottom: 1rem;
}

.operation-item p {
  color: #6b7280;
  margin-bottom: 0.5rem;
}

.code-example {
  background: #1f2937;
  border-radius: 8px;
  padding: 1rem;
  margin: 1rem 0;
  overflow-x: auto;
}

.code-example code {
  color: #f9fafb;
  font-family: 'Monaco', 'Menlo', monospace;
}

.advanced-features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin: 2rem 0;
}

.feature-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  border: 1px solid #e5e7eb;
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.feature-card h3 {
  color: #1f2937;
  margin-bottom: 1rem;
}

.feature-card h4 {
  color: #374151;
  margin-bottom: 0.5rem;
}

.feature-card p, .feature-card li {
  color: #6b7280;
}

.config-section {
  background: #fafbfc;
  border-radius: 12px;
  padding: 2rem;
  margin: 2rem 0;
  border: 1px solid #e5e7eb;
}

.config-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin: 1.5rem 0;
}

.config-item {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  border: 1px solid #e5e7eb;
}

.config-item h4 {
  color: #1f2937;
  margin-bottom: 1rem;
}

.config-item ul {
  margin: 0;
  padding-left: 1.5rem;
}

.config-item li {
  color: #6b7280;
  margin-bottom: 0.5rem;
}

.troubleshooting-section {
  background: #fef3c7;
  border: 1px solid #f59e0b;
  border-radius: 12px;
  padding: 2rem;
  margin: 2rem 0;
}

.problem-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin: 1.5rem 0;
}

.problem-item {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  border: 1px solid #f59e0b;
}

.problem-item h4 {
  color: #92400e;
  margin-bottom: 1rem;
}

.problem-item ol, .problem-item ul {
  margin: 0.5rem 0;
  padding-left: 1.5rem;
}

.problem-item li {
  color: #b45309;
  margin-bottom: 0.25rem;
}

.debug-tools {
  background: #1f2937;
  border-radius: 12px;
  padding: 2rem;
  margin: 2rem 0;
  color: #f9fafb;
}

.debug-tools h4 {
  color: #f9fafb;
  margin-bottom: 1rem;
}

.debug-tools p, .debug-tools li {
  color: #d1d5db;
}

.support-section {
  background: linear-gradient(135deg, #f0fdf4, #dcfce7);
  border: 1px solid #16a34a;
  border-radius: 12px;
  padding: 2rem;
  margin: 2rem 0;
}

.support-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin: 1.5rem 0;
}

.support-item {
  text-align: center;
  padding: 1rem;
}

.support-item h4 {
  color: #15803d;
  margin-bottom: 0.5rem;
}

.support-item ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.support-item li {
  color: #166534;
  margin-bottom: 0.25rem;
}

.next-steps {
  background: linear-gradient(135deg, #ede9fe, #ddd6fe);
  border-radius: 16px;
  padding: 2rem;
  margin: 2rem 0;
  text-align: center;
}

.next-steps h2 {
  color: #5b21b6;
  margin-bottom: 1.5rem;
}

.steps-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin: 2rem 0;
}

.step-item {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.step-item strong {
  color: #5b21b6;
  display: block;
  margin-bottom: 0.5rem;
}

.step-item p {
  color: #6b7280;
  margin: 0;
}

/* 暗色主题适配 */
:global(.dark) .usage-card,
:global(.dark) .operation-item,
:global(.dark) .feature-card,
:global(.dark) .config-item,
:global(.dark) .problem-item,
:global(.dark) .step-item {
  background: #374151 !important;
  border-color: #4b5563 !important;
  color: #f9fafb !important;
}

:global(.dark) .usage-card:hover,
:global(.dark) .operation-item:hover,
:global(.dark) .feature-card:hover,
:global(.dark) .step-item:hover {
  background: #4b5563 !important;
  border-color: #6b7280 !important;
}

:global(.dark) .feature-section {
  background: linear-gradient(135deg, #1e293b, #0f172a) !important;
  color: #f1f5f9 !important;
}

:global(.dark) .config-section {
  background: #1e293b !important;
  border-color: #374151 !important;
  color: #f1f5f9 !important;
}

:global(.dark) .troubleshooting-section {
  background: #451a03 !important;
  border-color: #92400e !important;
  color: #fbbf24 !important;
}

:global(.dark) .support-section {
  background: linear-gradient(135deg, #064e3b, #065f46) !important;
  border-color: #10b981 !important;
  color: #a7f3d0 !important;
}

:global(.dark) .next-steps {
  background: linear-gradient(135deg, #2d1b69, #1e1b4b) !important;
  color: #c4b5fd !important;
}

:global(.dark) h1,
:global(.dark) h2,
:global(.dark) h3,
:global(.dark) h4,
:global(.dark) h5,
:global(.dark) h6 {
  color: #f1f5f9 !important;
}

:global(.dark) p,
:global(.dark) li,
:global(.dark) span {
  color: #d1d5db !important;
}

:global(.dark) .operation-item h4,
:global(.dark) .feature-card h3,
:global(.dark) .feature-card h4,
:global(.dark) .config-item h4 {
  color: #f1f5f9 !important;
}

:global(.dark) .operation-item p,
:global(.dark) .operation-item li,
:global(.dark) .feature-card p,
:global(.dark) .feature-card li,
:global(.dark) .config-item li {
  color: #d1d5db !important;
}

:global(.dark) .problem-item h4 {
  color: #fbbf24 !important;
}

:global(.dark) .problem-item li {
  color: #f59e0b !important;
}

:global(.dark) .support-item h4 {
  color: #34d399 !important;
}

:global(.dark) .support-item li {
  color: #a7f3d0 !important;
}

:global(.dark) .next-steps h2 {
  color: #c4b5fd !important;
}

:global(.dark) .step-item strong {
  color: #c4b5fd !important;
}

:global(.dark) .step-item p {
  color: #d1d5db !important;
}

:global(.dark) .debug-tools {
  background: #111827 !important;
  border: 1px solid #374151 !important;
}

:global(.dark) .code-example {
  background: #111827 !important;
  border: 1px solid #374151 !important;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .operation-grid,
  .advanced-features,
  .config-grid,
  .problem-grid,
  .support-grid,
  .steps-grid {
    grid-template-columns: 1fr;
  }
  
  .usage-card,
  .feature-section,
  .config-section,
  .troubleshooting-section,
  .support-section,
  .next-steps {
    padding: 1.5rem;
    margin: 1rem 0;
  }
}
</style>