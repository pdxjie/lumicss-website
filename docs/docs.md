# 📚 使用文档

## 🚀 快速开始

欢迎使用 LumiCSS！这个快速指南将帮助你在几分钟内掌握基础用法。

### 🎯 第一次使用

<div class="quick-start-section">
  <div class="step-card">
    <div class="step-number">1</div>
    <div class="step-content">
      <h3>激活扩展</h3>
      <p>在任意网页上点击 LumiCSS 图标，然后点击"启动助手"</p>
    </div>
  </div>

  <div class="step-card">
    <div class="step-number">2</div>
    <div class="step-content">
      <h3>选择元素</h3>
      <p>鼠标悬停在页面元素上会显示高亮框，点击选中要编辑的元素</p>
    </div>
  </div>

  <div class="step-card">
    <div class="step-number">3</div>
    <div class="step-content">
      <h3>开始编辑</h3>
      <p>在右侧出现的编辑面板中添加或修改样式</p>
    </div>
  </div>
</div>

## ⚙️ 界面介绍

### 🎛️ 控制面板

LumiCSS 的控制面板包含以下主要区域：

- **元素信息区**: 显示当前选中元素的标签名、类名和选择器信息
- **类名管理区**: 查看和管理当前元素的所有CSS类名，支持一键删除
- **智能搜索区**: 搜索Tailwind类名，支持颜色预览和实时建议
- **代码编辑区**: Monaco编辑器，支持语法高亮和智能补全

## 🎨 Tailwind CSS 使用

### 🔍 智能搜索

LumiCSS 内置了8000+的Tailwind类名库，支持多种搜索方式：

- 🎨 **按颜色搜索**: 输入颜色名称如"blue"可快速找到相关类名
- 📐 **按属性搜索**: 输入"margin"、"padding"等属性名称
- ✨ **按效果搜索**: 搜索"shadow"、"gradient"等效果

### 🎯 常用类名速查

#### 背景颜色
- `bg-red-500` - 红色背景
- `bg-blue-500` - 蓝色背景
- `bg-green-500` - 绿色背景

#### 文字大小
- `text-xs` - 特小文字
- `text-sm` - 小文字
- `text-base` - 基础文字
- `text-lg` - 大文字

#### 间距
- `p-2` `p-4` `p-6` - 内边距
- `m-2` `m-4` `m-6` - 外边距

## 💻 Monaco 编辑器

### ✨ 主要功能

LumiCSS 集成了 VSCode 同款的 Monaco 编辑器，提供：

- 🎨 **语法高亮** - 完整的CSS语法高亮支持
- 💡 **智能补全** - CSS属性和值的实时补全建议
- 🔍 **错误检测** - 实时语法检查
- 📐 **代码格式化** - 一键格式化代码

### ⌨️ 快捷键

| 功能 | Windows/Linux | macOS |
|------|---------------|-------|
| 格式化代码 | `Shift + Alt + F` | `Shift + Option + F` |
| 查找替换 | `Ctrl + H` | `Cmd + Option + F` |
| 多光标编辑 | `Ctrl + Alt + ↑/↓` | `Cmd + Option + ↑/↓` |
| 行注释 | `Ctrl + /` | `Cmd + /` |

## 🔧 高级功能

### 📊 DOM 树导航

- 🔍 **快速定位** - 点击树节点快速定位到对应的页面元素
- 📁 **层级展示** - 清晰显示元素的嵌套层级关系
- 🏷️ **类名预览** - 直接在树中查看每个元素的类名信息

### ⏪ 历史记录

强大的撤销/重做系统，让你可以安心地进行样式实验：

- 📝 完整的操作记录
- ↩️ 无限次撤销重做
- 🕐 时间轴显示

## 🎛️ 设置选项

### ⚙️ 个性化配置

访问设置页面可以自定义 LumiCSS 的行为：

- 🎨 **界面设置**: 主题模式、界面语言
- ⚡ **功能设置**: 实时预览、元素信息提示
- 🚀 **性能设置**: 历史记录数、搜索结果限制

## 🛡️ 隐私安全

### 🔒 数据保护

LumiCSS 非常重视用户隐私和数据安全：

- 🏠 **本地存储** - 所有数据都保存在本地浏览器中
- 🔐 **权限控制** - 只在用户主动激活时才访问页面内容
- 🚫 **无跟踪** - 不收集任何用户行为数据或个人信息
- 🌐 **离线可用** - 无需网络连接即可正常使用

## 🆘 故障排除

### 🔧 常见问题

#### ❓ 扩展图标是灰色的

**可能原因：**
- 当前页面不支持扩展（如chrome://页面）
- 扩展权限被阻止
- 页面还未完全加载

**解决方法：**
1. 检查是否在支持的页面上（普通网页）
2. 刷新页面重新尝试
3. 检查扩展权限设置

#### ❓ 无法选中元素

**可能原因：**
- 页面存在覆盖层阻挡
- CSS pointer-events 属性阻止
- 页面JavaScript干扰

**解决方法：**
1. 尝试选择其他元素
2. 关闭页面上的弹窗或浮层
3. 在隐身模式下测试

## 🎓 学习资源

### 📖 推荐学习

- 🎨 [Tailwind CSS 官方文档](https://tailwindcss.com/docs) - 学习完整的 Tailwind CSS 框架知识
- 💻 [CSS MDN 文档](https://developer.mozilla.org/en-US/docs/Web/CSS) - 深入了解CSS的各种属性和概念
- 🎮 [CSS Grid Garden](https://cssgridgarden.com/) - 通过游戏学习CSS Grid布局
- 🐸 [Flexbox Froggy](https://flexboxfroggy.com/) - 通过游戏学习Flexbox布局

<style scoped>
.quick-start-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
}

.step-card {
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  border: 1px solid #e5e7eb;
  position: relative;
  transition: transform 0.3s ease;
}

.step-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.step-number {
  position: absolute;
  top: -12px;
  left: 2rem;
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 1rem;
}

.step-card h3 {
  color: #1f2937;
  font-size: 1.25rem;
  margin-bottom: 1rem;
  margin-top: 0.5rem;
}

.step-card p {
  color: #6b7280;
  margin-bottom: 1.5rem;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .step-card {
    padding: 1.5rem;
  }
  
  .quick-start-section {
    grid-template-columns: 1fr;
  }
}

/* 暗色主题适配 */
:global(.dark) .step-card {
  background: #374151 !important;
  border-color: #4b5563 !important;
  color: #f9fafb !important;
}

:global(.dark) .step-card:hover {
  background: #4b5563 !important;
  border-color: #6b7280 !important;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2) !important;
}

:global(.dark) .step-card h3 {
  color: #f9fafb !important;
}

:global(.dark) .step-card p {
  color: #d1d5db !important;
}

:global(.dark) .step-number {
  background: linear-gradient(135deg, #3b82f6, #8b5cf6) !important;
  color: white !important;
}

/* 全局暗色主题文本修复 */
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
:global(.dark) td,
:global(.dark) span {
  color: #d1d5db !important;
}

:global(.dark) table {
  background: #374151 !important;
  border-color: #4b5563 !important;
}

:global(.dark) thead {
  background: #4b5563 !important;
}

:global(.dark) th {
  color: #f9fafb !important;
  border-color: #6b7280 !important;
}

:global(.dark) tbody tr {
  border-color: #4b5563 !important;
}

:global(.dark) tbody tr:hover {
  background: #4b5563 !important;
}

:global(.dark) code {
  background: #4b5563 !important;
  color: #f9fafb !important;
  border: 1px solid #6b7280 !important;
}
</style>