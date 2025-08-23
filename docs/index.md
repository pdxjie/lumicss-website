---
layout: home

hero:
  name: LumiCSS
  text: 现代化 CSS 可视化编辑器
  tagline: 一款强大的 Chrome 扩展，让 CSS 编辑变得直观、高效、愉快
  image:
    src: /hero-image.svg
    alt: LumiCSS Logo
  actions:
    - theme: brand
      text: 立即下载
      link: /download
    - theme: alt
      text: 查看文档
      link: /docs

features:
  - icon: 🎨
    title: 可视化编辑
    details: 直接在网页上选择元素，实时编辑样式，所见即所得的编辑体验
  - icon: ⚡
    title: Tailwind CSS 支持
    details: 内置 Tailwind CSS 智能提示，快速添加工具类，提升开发效率
  - icon: 🔧
    title: Monaco 编辑器
    details: 集成 VSCode 同款编辑器，支持代码高亮、自动补全、格式化
  - icon: 🌍
    title: 全站兼容
    details: 支持所有网站，无论是否使用框架，都能完美工作
  - icon: 📱
    title: 响应式预览
    details: 内置多设备预览功能，轻松测试不同屏幕尺寸下的效果
  - icon: 🎯
    title: 精准定位
    details: Box Model 可视化显示，精确控制边距、内边距、边框等属性
---

<div class="home-container">

## ✨ 为什么选择 LumiCSS？

<div class="features-showcase">
  <div class="feature-card">
    <div class="feature-icon">🚀</div>
    <h3>极速开发</h3>
    <p>无需在代码编辑器和浏览器之间切换，直接在页面上编辑样式，开发效率提升 10 倍</p>
    <div class="feature-highlight">效率提升 10x</div>
  </div>
  
  <div class="feature-card">
    <div class="feature-icon">🎨</div>
    <h3>直观设计</h3>
    <p>可视化的 Box Model 显示，鼠标悬停即可查看元素属性，设计师也能轻松上手</p>
    <div class="feature-highlight">所见即所得</div>
  </div>
  
  <div class="feature-card">
    <div class="feature-icon">⚡</div>
    <h3>智能提示</h3>
    <p>内置 1600+ Tailwind CSS 类名库，智能搜索和颜色预览，告别记忆类名的烦恼</p>
    <div class="feature-highlight">1600+ 类名</div>
  </div>
  
  <div class="feature-card">
    <div class="feature-icon">🔄</div>
    <h3>实时同步</h3>
    <p>修改即时生效，支持撤销/重做，历史记录保存，不用担心误操作丢失样式</p>
    <div class="feature-highlight">实时预览</div>
  </div>
  
  <div class="feature-card">
    <div class="feature-icon">📐</div>
    <h3>精准测量</h3>
    <p>像设计软件一样的标尺功能，精确显示元素尺寸、间距，让像素级调整变得简单</p>
    <div class="feature-highlight">像素级精度</div>
  </div>
  
  <div class="feature-card">
    <div class="feature-icon">🌐</div>
    <h3>全平台支持</h3>
    <p>兼容所有现代浏览器，支持中英文界面，适配各种网站架构和 CSS 框架</p>
    <div class="feature-highlight">100% 兼容</div>
  </div>
</div>

## 🔥 核心功能演示

<div class="demo-section">

### 🎯 元素选择与高亮

<div class="demo-showcase">
  <div class="demo-visual">
    <div class="mock-website">
      <div class="mock-header">
        <h1>示例网站标题</h1>
      </div>
      <div class="mock-content">
        <div class="mock-element highlighted">
          <div class="element-tag">div.gradient-card</div>
          <h2>这是一个演示元素</h2>
          <p>鼠标悬停时显示详细信息，点击选中进行编辑</p>
          <div class="demo-tags">
            <span>gradient</span>
            <span>card</span>
            <span>demo</span>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="demo-description">
    <h4>智能元素选择</h4>
    <ul>
      <li>✅ 精准识别页面元素</li>
      <li>✅ Box Model 可视化显示</li>
      <li>✅ 元素层级关系清晰</li>
      <li>✅ 支持 DOM 树导航</li>
    </ul>
  </div>
</div>

### ⚡ Tailwind CSS 智能补全

<div class="demo-showcase reverse">
  <div class="demo-description">
    <h4>强大的智能补全</h4>
    <ul>
      <li>🔍 实时搜索 1600+ Tailwind 类</li>
      <li>🎨 颜色预览和 CSS 效果</li>
      <li>⚡ JIT 任意值支持</li>
      <li>📱 响应式断点提示</li>
    </ul>
  </div>
  <div class="demo-visual">
    <div class="search-interface">
      <div class="search-input">
        <input type="text" placeholder="搜索 Tailwind 类名..." value="bg-gradient" readonly />
      </div>
      <div class="suggestions-panel">
        <div class="suggestion-item">
          <div class="color-preview gradient-1"></div>
          <div class="suggestion-content">
            <div class="class-name">bg-gradient-to-r</div>
            <div class="css-output">background-image: linear-gradient(to right, ...)</div>
          </div>
        </div>
        <div class="suggestion-item">
          <div class="color-preview gradient-2"></div>
          <div class="suggestion-content">
            <div class="class-name">bg-gradient-to-b</div>
            <div class="css-output">background-image: linear-gradient(to bottom, ...)</div>
          </div>
        </div>
        <div class="suggestion-item">
          <div class="color-preview gradient-3"></div>
          <div class="suggestion-content">
            <div class="class-name">bg-gradient-to-br</div>
            <div class="css-output">background-image: linear-gradient(to bottom right, ...)</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

### 📝 Monaco CSS 编辑器

<div class="demo-showcase">
  <div class="demo-visual">
    <div class="code-editor">
      <div class="editor-header">
        <div class="window-controls">
          <div class="control red"></div>
          <div class="control yellow"></div>
          <div class="control green"></div>
        </div>
        <span class="file-name">styles.css</span>
      </div>
      <div class="editor-content">
        <div class="code-line comment">/* CSS 代码编辑器演示 */</div>
        <div class="code-line selector">.gradient-card</div>
        <div class="code-line bracket"> {</div>
        <div class="code-line property">  background<span class="colon">:</span> <span class="value">linear-gradient(135deg, #667eea 0%, #764ba2 100%)</span><span class="semicolon">;</span></div>
        <div class="code-line property">  border-radius<span class="colon">:</span> <span class="value">12px</span><span class="semicolon">;</span></div>
        <div class="code-line property">  box-shadow<span class="colon">:</span> <span class="value">0 10px 30px rgba(102, 126, 234, 0.3)</span><span class="semicolon">;</span></div>
        <div class="code-line property">  transition<span class="colon">:</span> <span class="value">all 0.3s ease</span><span class="semicolon">;</span></div>
        <div class="code-line bracket">}</div>
      </div>
    </div>
  </div>
  <div class="demo-description">
    <h4>专业代码编辑体验</h4>
    <ul>
      <li>🎯 VSCode 同款 Monaco 编辑器</li>
      <li>🌈 语法高亮和智能补全</li>
      <li>⌨️ 快捷键支持 (Ctrl+S 应用)</li>
      <li>🎨 Prettier 代码格式化</li>
    </ul>
  </div>
</div>

</div>

## 📊 强大数据支撑

<div class="stats-section">
  <div class="stats-grid">
    <div class="stat-item">
      <div class="stat-number">1600+</div>
      <div class="stat-label">Tailwind 类名</div>
      <div class="stat-description">内置完整类库</div>
    </div>
    <div class="stat-item">
      <div class="stat-number">100%</div>
      <div class="stat-label">网站兼容</div>
      <div class="stat-description">支持所有框架</div>
    </div>
    <div class="stat-item">
      <div class="stat-number">10x</div>
      <div class="stat-label">效率提升</div>
      <div class="stat-description">开发速度飞跃</div>
    </div>
    <div class="stat-item">
      <div class="stat-number">0</div>
      <div class="stat-label">学习成本</div>
      <div class="stat-description">即装即用</div>
    </div>
  </div>
</div>

## 🛠️ 技术特性

<div class="tech-features">
  <div class="tech-category">
    <h3>🔧 编辑功能</h3>
    <div class="tech-list">
      <div class="tech-item">✨ 实时样式编辑</div>
      <div class="tech-item">🎯 精准元素选择</div>
      <div class="tech-item">📐 Box Model 显示</div>
      <div class="tech-item">🔄 撤销重做支持</div>
    </div>
  </div>
  
  <div class="tech-category">
    <h3>⚡ Tailwind 增强</h3>
    <div class="tech-list">
      <div class="tech-item">🔍 智能类名搜索</div>
      <div class="tech-item">🎨 颜色实时预览</div>
      <div class="tech-item">📱 响应式断点</div>
      <div class="tech-item">⚡ JIT 任意值</div>
    </div>
  </div>
  
  <div class="tech-category">
    <h3>🌐 兼容性</h3>
    <div class="tech-list">
      <div class="tech-item">🌍 全浏览器支持</div>
      <div class="tech-item">📄 任何网站可用</div>
      <div class="tech-item">🔧 无框架限制</div>
      <div class="tech-item">🌍 中英双语界面</div>
    </div>
  </div>
</div>

## 🚀 立即开始使用

<div class="cta-section">
  <div class="cta-content">
    <h2>准备好提升你的 CSS 开发体验了吗？</h2>
    <p>加入数万名开发者的行列，让 CSS 编辑变得更加高效和愉快</p>
    <div class="cta-buttons">
      <a href="/download" class="btn-primary">
        <span class="btn-icon">⬇️</span>
        免费下载扩展
      </a>
      <a href="/guide" class="btn-secondary">
        <span class="btn-icon">📖</span>
        查看使用指南
      </a>
    </div>
    <div class="cta-note">
      <span class="note-icon">💡</span>
      完全免费，无需注册，一键安装即用
    </div>
  </div>
</div>

</div>

<style>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

/* 功能展示区域 */
.features-showcase {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin: 3rem 0 5rem 0;
}

.feature-card {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 2rem;
  text-align: center;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.feature-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1));
  opacity: 0;
  transition: opacity 0.3s ease;
  z-index: -1;
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.feature-card:hover::before {
  opacity: 1;
}

.feature-card .feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  display: block;
}

.feature-card h3 {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: var(--vp-c-text-1);
}

.feature-card p {
  color: var(--vp-c-text-2);
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.feature-highlight {
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
  display: inline-block;
}

/* 演示区域 */
.demo-section {
  margin: 4rem 0;
}

.demo-showcase {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
  margin: 3rem 0;
  padding: 2rem;
  background: rgba(255, 255, 255, 0.02);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.demo-showcase.reverse {
  direction: rtl;
}

.demo-showcase.reverse > * {
  direction: ltr;
}

.demo-visual {
  position: relative;
}

.mock-website {
  background: #1a1a1a;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.mock-header {
  background: #3b82f6;
  color: white;
  padding: 1rem;
}

.mock-header h1 {
  margin: 0;
  font-size: 1.5rem;
}

.mock-content {
  background: #2d2d2d;
  padding: 1.5rem;
}

.mock-element {
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  padding: 1.5rem;
  border-radius: 12px;
  color: white;
  position: relative;
  border: 2px solid #3b82f6;
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
}

.element-tag {
  position: absolute;
  top: -8px;
  left: -8px;
  background: #fbbf24;
  color: #1a1a1a;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.75rem;
  font-family: monospace;
  font-weight: 600;
}

.mock-element h2 {
  margin: 0 0 0.5rem 0;
  font-size: 1.25rem;
}

.mock-element p {
  margin: 0 0 1rem 0;
  opacity: 0.9;
}

.demo-tags {
  display: flex;
  gap: 0.5rem;
}

.demo-tags span {
  background: rgba(255, 255, 255, 0.2);
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.875rem;
}

/* 搜索界面 */
.search-interface {
  background: #1a1a1a;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.search-input input {
  width: 100%;
  background: #2d2d2d;
  border: none;
  padding: 1rem;
  color: white;
  font-size: 1rem;
  outline: none;
}

.suggestions-panel {
  background: #2d2d2d;
  border-top: 1px solid #404040;
}

.suggestion-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border-bottom: 1px solid #404040;
  transition: background 0.2s ease;
}

.suggestion-item:hover {
  background: #404040;
}

.color-preview {
  width: 16px;
  height: 16px;
  border-radius: 4px;
  flex-shrink: 0;
}

.gradient-1 { background: linear-gradient(to right, #8b5cf6, #ec4899); }
.gradient-2 { background: linear-gradient(to bottom, #3b82f6, #8b5cf6); }
.gradient-3 { background: linear-gradient(to bottom right, #10b981, #3b82f6); }

.suggestion-content {
  flex: 1;
}

.class-name {
  color: #60a5fa;
  font-family: monospace;
  font-size: 0.875rem;
  font-weight: 600;
}

.css-output {
  color: #9ca3af;
  font-size: 0.75rem;
  margin-top: 0.25rem;
}

/* 代码编辑器 */
.code-editor {
  background: #1a1a1a;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  font-family: 'Monaco', 'Menlo', monospace;
}

.editor-header {
  background: #2d2d2d;
  padding: 0.75rem 1rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  border-bottom: 1px solid #404040;
}

.window-controls {
  display: flex;
  gap: 0.5rem;
}

.control {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.control.red { background: #ff5f57; }
.control.yellow { background: #ffbd2e; }
.control.green { background: #28ca42; }

.file-name {
  color: #9ca3af;
  font-size: 0.875rem;
}

.editor-content {
  padding: 1rem;
  background: #1a1a1a;
  color: #d1d5db;
  line-height: 1.6;
}

.code-line {
  margin: 0.25rem 0;
}

.comment { color: #6b7280; }
.selector { color: #60a5fa; }
.bracket { color: #d1d5db; }
.property { color: #a78bfa; }
.colon, .semicolon { color: #d1d5db; }
.value { color: #34d399; }

.demo-description h4 {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: var(--vp-c-text-1);
}

.demo-description ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.demo-description li {
  padding: 0.5rem 0;
  color: var(--vp-c-text-2);
  font-size: 0.95rem;
}

/* 数据统计 */
.stats-section {
  margin: 4rem 0;
  padding: 3rem 2rem;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1));
  border-radius: 20px;
  text-align: center;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
}

.stat-item {
  padding: 1.5rem;
}

.stat-number {
  font-size: 3rem;
  font-weight: 900;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 0.5rem;
}

.stat-label {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
  margin-bottom: 0.5rem;
}

.stat-description {
  font-size: 0.875rem;
  color: var(--vp-c-text-2);
}

/* 技术特性 */
.tech-features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin: 4rem 0;
}

.tech-category {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.tech-category h3 {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: var(--vp-c-text-1);
}

.tech-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.tech-item {
  background: rgba(255, 255, 255, 0.05);
  padding: 0.75rem 1rem;
  border-radius: 8px;
  color: var(--vp-c-text-2);
  font-size: 0.95rem;
  transition: all 0.2s ease;
}

.tech-item:hover {
  background: rgba(59, 130, 246, 0.1);
  transform: translateX(4px);
}

/* CTA 区域 */
.cta-section {
  margin: 5rem 0 4rem 0;
  text-align: center;
}

.cta-content {
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  padding: 4rem 2rem;
  border-radius: 24px;
  color: white;
  position: relative;
  overflow: hidden;
}

.cta-content::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
  z-index: 0;
}

.cta-content > * {
  position: relative;
  z-index: 1;
}

.cta-content h2 {
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.cta-content p {
  font-size: 1.25rem;
  opacity: 0.9;
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.cta-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 2rem;
}

.btn-primary, .btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1.125rem;
  text-decoration: none;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.btn-primary {
  background: white;
  color: #3b82f6;
}

.btn-primary:hover {
  background: #f8fafc;
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.btn-secondary {
  background: transparent;
  color: white;
  border-color: rgba(255, 255, 255, 0.3);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: white;
  transform: translateY(-2px);
}

.btn-icon {
  font-size: 1rem;
}

.cta-note {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-size: 0.95rem;
  opacity: 0.8;
}

.note-icon {
  font-size: 1.125rem;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .home-container {
    padding: 0 1rem;
  }
  
  .features-showcase {
    grid-template-columns: 1fr;
  }
  
  .demo-showcase {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .tech-features {
    grid-template-columns: 1fr;
  }
  
  .cta-content h2 {
    font-size: 2rem;
  }
  
  .cta-buttons {
    flex-direction: column;
    align-items: stretch;
  }
  
  .btn-primary, .btn-secondary {
    justify-content: center;
  }
}

/* 暗色主题适配 - VitePress 支持 */
.dark {
  --vp-c-text-1: rgba(255, 255, 255, 0.9);
  --vp-c-text-2: rgba(255, 255, 255, 0.7);
  --vp-c-text-3: rgba(255, 255, 255, 0.5);
}

/* VitePress 暗色主题 */
:global(.dark) .feature-card {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.04)) !important;
  border-color: rgba(255, 255, 255, 0.15) !important;
  color: rgba(255, 255, 255, 0.9) !important;
}

:global(.dark) .feature-card h3 {
  color: rgba(255, 255, 255, 0.95) !important;
}

:global(.dark) .feature-card p {
  color: rgba(255, 255, 255, 0.75) !important;
}

:global(.dark) .demo-description h4 {
  color: rgba(255, 255, 255, 0.95) !important;
}

:global(.dark) .demo-description li {
  color: rgba(255, 255, 255, 0.8) !important;
}

:global(.dark) .stat-label {
  color: rgba(255, 255, 255, 0.95) !important;
}

:global(.dark) .stat-description {
  color: rgba(255, 255, 255, 0.7) !important;
}

:global(.dark) .tech-category h3 {
  color: rgba(255, 255, 255, 0.95) !important;
}

:global(.dark) .tech-item {
  background: rgba(255, 255, 255, 0.08) !important;
  color: rgba(255, 255, 255, 0.8) !important;
}

:global(.dark) .tech-item:hover {
  background: rgba(59, 130, 246, 0.2) !important;
  color: rgba(255, 255, 255, 0.95) !important;
}

:global(.dark) .demo-showcase {
  background: rgba(255, 255, 255, 0.03) !important;
  border-color: rgba(255, 255, 255, 0.08) !important;
}

:global(.dark) .tech-category {
  background: rgba(255, 255, 255, 0.06) !important;
  border-color: rgba(255, 255, 255, 0.12) !important;
}

/* 确保所有文本在暗色主题下可读 */
:global(.dark) h1,
:global(.dark) h2,
:global(.dark) h3,
:global(.dark) h4,
:global(.dark) h5,
:global(.dark) h6 {
  color: rgba(255, 255, 255, 0.95) !important;
}

:global(.dark) p,
:global(.dark) li {
  color: rgba(255, 255, 255, 0.8) !important;
}

/* 保留原有的 prefers-color-scheme 作为后备 */
@media (prefers-color-scheme: dark) {
  .feature-card {
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.04));
    border-color: rgba(255, 255, 255, 0.15);
    color: rgba(255, 255, 255, 0.9);
  }
  
  .feature-card h3 {
    color: rgba(255, 255, 255, 0.95);
  }
  
  .feature-card p {
    color: rgba(255, 255, 255, 0.75);
  }
  
  .demo-description h4 {
    color: rgba(255, 255, 255, 0.95);
  }
  
  .demo-description li {
    color: rgba(255, 255, 255, 0.8);
  }
  
  .stat-label {
    color: rgba(255, 255, 255, 0.95);
  }
  
  .stat-description {
    color: rgba(255, 255, 255, 0.7);
  }
  
  .tech-category h3 {
    color: rgba(255, 255, 255, 0.95);
  }
  
  .tech-item {
    background: rgba(255, 255, 255, 0.08);
    color: rgba(255, 255, 255, 0.8);
  }
  
  .tech-item:hover {
    background: rgba(59, 130, 246, 0.2);
    color: rgba(255, 255, 255, 0.95);
  }
  
  /* 确保演示区域在暗色主题下可见 */
  .demo-showcase {
    background: rgba(255, 255, 255, 0.03);
    border-color: rgba(255, 255, 255, 0.08);
  }
  
  .tech-category {
    background: rgba(255, 255, 255, 0.06);
    border-color: rgba(255, 255, 255, 0.12);
  }
}

/* 动画效果 */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.feature-card, .demo-showcase, .stat-item, .tech-category {
  animation: fadeInUp 0.6s ease-out;
}

.feature-card:nth-child(1) { animation-delay: 0.1s; }
.feature-card:nth-child(2) { animation-delay: 0.2s; }
.feature-card:nth-child(3) { animation-delay: 0.3s; }
.feature-card:nth-child(4) { animation-delay: 0.4s; }
.feature-card:nth-child(5) { animation-delay: 0.5s; }
.feature-card:nth-child(6) { animation-delay: 0.6s; }

/* 减少动画效果（用户偏好） */
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
</style>