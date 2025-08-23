# ✨ 核心功能

## 🎨 可视化编辑体验

LumiCSS 提供了前所未有的可视化编辑体验，让 CSS 开发变得直观而高效。

### 🎯 智能元素选择

<div class="feature-showcase">
  <div class="feature-content">
    <div class="feature-description">
      <h3>精准选择，即时反馈</h3>
      <p>鼠标悬停即可预览元素信息，点击选择进入编辑模式。智能高亮显示让你永远不会选错元素。</p>
      <ul class="feature-list">
        <li>🎯 Box Model 可视化显示</li>
        <li>📐 实时尺寸和位置信息</li>
        <li>🏷️ 智能标签识别</li>
        <li>🔍 DOM 树结构导航</li>
      </ul>
    </div>
    <div class="feature-visual">
      <div class="demo-box-model">
        <div class="box-content">
          <div class="box-padding">
            <div class="box-border">
              <div class="box-margin">
                <div class="selected-element">
                  <span class="element-tag">div.card</span>
                  <div class="element-info">
                    <span>320×180px</span>
                    <span>margin: 16px</span>
                    <span>padding: 24px</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

## ⚡ Tailwind CSS 智能支持

### 📚 8000+ 类名库

内置完整的 Tailwind CSS 类名数据库，支持智能搜索和实时预览。

<div class="tailwind-showcase">
  <div class="search-demo-container">
    <div class="search-box-demo">
      <input type="text" placeholder="搜索 Tailwind 类名..." value="bg-gradient" readonly>
      <div class="search-results-demo">
        <div class="result-item">
          <div class="color-preview bg-gradient-to-r from-purple-500 to-pink-500"></div>
          <div class="result-details">
            <span class="class-name">bg-gradient-to-r</span>
            <span class="css-preview">background-image: linear-gradient(to right, var(--tw-gradient-stops))</span>
          </div>
          <span class="category">Background</span>
        </div>
        <div class="result-item">
          <div class="color-preview bg-gradient-to-b from-blue-500 to-purple-500"></div>
          <div class="result-details">
            <span class="class-name">bg-gradient-to-b</span>
            <span class="css-preview">background-image: linear-gradient(to bottom, var(--tw-gradient-stops))</span>
          </div>
          <span class="category">Background</span>
        </div>
        <div class="result-item">
          <div class="color-preview bg-gradient-to-br from-green-500 to-blue-500"></div>
          <div class="result-details">
            <span class="class-name">bg-gradient-to-br</span>
            <span class="css-preview">background-image: linear-gradient(to bottom right, var(--tw-gradient-stops))</span>
          </div>
          <span class="category">Background</span>
        </div>
      </div>
    </div>
  </div>
</div>

### 🎨 颜色系统支持

完整支持 Tailwind 的颜色系统，实时预览颜色效果。

<div class="color-system">
  <div class="color-palette">
    <div class="color-group">
      <h4>Gray</h4>
      <div class="colors">
        <div class="color-item bg-gray-50" title="gray-50"></div>
        <div class="color-item bg-gray-100" title="gray-100"></div>
        <div class="color-item bg-gray-200" title="gray-200"></div>
        <div class="color-item bg-gray-300" title="gray-300"></div>
        <div class="color-item bg-gray-400" title="gray-400"></div>
        <div class="color-item bg-gray-500" title="gray-500"></div>
        <div class="color-item bg-gray-600" title="gray-600"></div>
        <div class="color-item bg-gray-700" title="gray-700"></div>
        <div class="color-item bg-gray-800" title="gray-800"></div>
        <div class="color-item bg-gray-900" title="gray-900"></div>
      </div>
    </div>
    <div class="color-group">
      <h4>Blue</h4>
      <div class="colors">
        <div class="color-item bg-blue-50" title="blue-50"></div>
        <div class="color-item bg-blue-100" title="blue-100"></div>
        <div class="color-item bg-blue-200" title="blue-200"></div>
        <div class="color-item bg-blue-300" title="blue-300"></div>
        <div class="color-item bg-blue-400" title="blue-400"></div>
        <div class="color-item bg-blue-500" title="blue-500"></div>
        <div class="color-item bg-blue-600" title="blue-600"></div>
        <div class="color-item bg-blue-700" title="blue-700"></div>
        <div class="color-item bg-blue-800" title="blue-800"></div>
        <div class="color-item bg-blue-900" title="blue-900"></div>
      </div>
    </div>
  </div>
</div>

## 📝 Monaco 编辑器集成

### 💻 专业代码编辑体验

集成 VSCode 同款 Monaco 编辑器，提供专业的代码编辑体验。

<div class="monaco-showcase">
  <div class="editor-container">
    <div class="editor-header">
      <div class="editor-controls">
        <div class="control red"></div>
        <div class="control yellow"></div>
        <div class="control green"></div>
      </div>
      <div class="editor-title">styles.css</div>
      <div class="editor-actions">
        <button class="action-btn">格式化</button>
        <button class="action-btn primary">应用</button>
      </div>
    </div>
    <div class="editor-content">
      <div class="line-numbers">
        <span>1</span>
        <span>2</span>
        <span>3</span>
        <span>4</span>
        <span>5</span>
        <span>6</span>
        <span>7</span>
        <span>8</span>
        <span>9</span>
        <span>10</span>
      </div>
      <div class="code-content">
        <div class="code-line"><span class="comment">/* 现代卡片样式 */</span></div>
        <div class="code-line"><span class="selector">.card</span> <span class="bracket">{</span></div>
        <div class="code-line">  <span class="property">background</span><span class="colon">:</span> <span class="value">linear-gradient(135deg, #667eea, #764ba2)</span><span class="semicolon">;</span></div>
        <div class="code-line">  <span class="property">border-radius</span><span class="colon">:</span> <span class="value">12px</span><span class="semicolon">;</span></div>
        <div class="code-line">  <span class="property">box-shadow</span><span class="colon">:</span> <span class="value">0 10px 30px rgba(0, 0, 0, 0.2)</span><span class="semicolon">;</span></div>
        <div class="code-line">  <span class="property">transition</span><span class="colon">:</span> <span class="value">all 0.3s cubic-bezier(0.4, 0, 0.2, 1)</span><span class="semicolon">;</span></div>
        <div class="code-line"><span class="bracket">}</span></div>
        <div class="code-line"></div>
        <div class="code-line"><span class="selector">.card:hover</span> <span class="bracket">{</span></div>
        <div class="code-line">  <span class="property">transform</span><span class="colon">:</span> <span class="value">translateY(-8px) scale(1.02)</span><span class="semicolon">;</span></div>
        <div class="code-line"><span class="bracket">}</span></div>
      </div>
    </div>
  </div>
</div>

### 🚀 强大功能特性

<div class="editor-features">
  <div class="feature-grid">
    <div class="feature-item">
      <div class="feature-icon">🎨</div>
      <h4>语法高亮</h4>
      <p>完整的 CSS 语法高亮支持，代码结构一目了然</p>
    </div>
    <div class="feature-item">
      <div class="feature-icon">💡</div>
      <h4>智能补全</h4>
      <p>CSS 属性和值的智能提示，提升编码效率</p>
    </div>
    <div class="feature-item">
      <div class="feature-icon">🔍</div>
      <h4>错误检测</h4>
      <p>实时语法检查，及时发现并修复问题</p>
    </div>
    <div class="feature-item">
      <div class="feature-icon">📐</div>
      <h4>代码格式化</h4>
      <p>一键格式化代码，保持代码风格统一</p>
    </div>
    <div class="feature-item">
      <div class="feature-icon">🔥</div>
      <h4>实时预览</h4>
      <p>修改即时生效，所见即所得的编辑体验</p>
    </div>
    <div class="feature-item">
      <div class="feature-icon">⚡</div>
      <h4>快捷键支持</h4>
      <p>丰富的快捷键，让编辑更加高效</p>
    </div>
  </div>
</div>

## 📱 响应式设计预览

### 🖥️ 多设备预览

内置多种设备预设，轻松测试响应式设计效果。

<div class="responsive-preview">
  <div class="device-selector">
    <button class="device-btn active" data-device="mobile">📱 iPhone 13</button>
    <button class="device-btn" data-device="tablet">📱 iPad Air</button>
    <button class="device-btn" data-device="desktop">💻 MacBook Air</button>
  </div>
  <div class="preview-container">
    <div class="device-frame mobile">
      <div class="device-screen">
        <div class="mock-content mobile-layout">
          <div class="mobile-header">标题</div>
          <div class="mobile-card">卡片内容</div>
          <div class="mobile-card">卡片内容</div>
        </div>
      </div>
    </div>
  </div>
</div>

## 🔄 智能历史记录

### ⏪ 撤销重做系统

强大的历史记录系统，让你可以放心实验各种样式。

<div class="history-showcase">
  <div class="history-timeline">
    <div class="history-item current">
      <div class="history-icon">📝</div>
      <div class="history-content">
        <h4>添加渐变背景</h4>
        <span class="history-time">刚刚</span>
        <div class="history-changes">
          <span class="added">+ bg-gradient-to-r</span>
          <span class="added">+ from-blue-500</span>
          <span class="added">+ to-purple-500</span>
        </div>
      </div>
    </div>
    <div class="history-item">
      <div class="history-icon">🎨</div>
      <div class="history-content">
        <h4>修改圆角大小</h4>
        <span class="history-time">2分钟前</span>
        <div class="history-changes">
          <span class="removed">- rounded-md</span>
          <span class="added">+ rounded-xl</span>
        </div>
      </div>
    </div>
    <div class="history-item">
      <div class="history-icon">✨</div>
      <div class="history-content">
        <h4>添加阴影效果</h4>
        <span class="history-time">5分钟前</span>
        <div class="history-changes">
          <span class="added">+ shadow-lg</span>
          <span class="added">+ hover:shadow-xl</span>
        </div>
      </div>
    </div>
  </div>
</div>

<style scoped>
.feature-showcase {
  background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
  border-radius: 16px;
  padding: 3rem;
  margin: 2rem 0;
}

.feature-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
}

.feature-list {
  list-style: none;
  padding: 0;
  margin: 1rem 0;
}

.feature-list li {
  padding: 0.5rem 0;
  color: #64748b;
}

.demo-box-model {
  perspective: 1000px;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 300px;
}

.box-content {
  position: relative;
  transform: rotateX(15deg) rotateY(-15deg);
  transform-style: preserve-3d;
}

.box-margin {
  background: rgba(255, 165, 0, 0.2);
  border: 2px dashed #ffa500;
  padding: 20px;
  border-radius: 8px;
}

.box-border {
  background: rgba(255, 255, 0, 0.2);
  border: 2px solid #ffff00;
  padding: 15px;
  border-radius: 6px;
}

.box-padding {
  background: rgba(0, 255, 0, 0.2);
  border: 2px solid #00ff00;
  padding: 20px;
  border-radius: 6px;
}

.selected-element {
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  color: white;
  padding: 2rem;
  border-radius: 8px;
  text-align: center;
  position: relative;
  box-shadow: 0 10px 30px rgba(59, 130, 246, 0.3);
}

.element-tag {
  position: absolute;
  top: -12px;
  left: 12px;
  background: #fbbf24;
  color: #000;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-family: 'Monaco', monospace;
}

.element-info {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-size: 0.875rem;
  opacity: 0.9;
}

.tailwind-showcase {
  margin: 2rem 0;
}

.search-demo-container {
  max-width: 600px;
  margin: 0 auto;
}

.search-box-demo {
  position: relative;
  background: #1f2937;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
}

.search-box-demo input {
  width: 100%;
  background: #374151;
  color: white;
  border: none;
  padding: 1rem 1.5rem;
  font-size: 1rem;
  outline: none;
}

.search-results-demo {
  background: #374151;
  border-top: 1px solid #4b5563;
}

.result-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #4b5563;
  transition: background 0.2s;
}

.result-item:hover {
  background: #4b5563;
}

.result-item:last-child {
  border-bottom: none;
}

.color-preview {
  width: 20px;
  height: 20px;
  border-radius: 4px;
  flex-shrink: 0;
}

.result-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.class-name {
  color: #93c5fd;
  font-family: 'Monaco', monospace;
  font-size: 0.875rem;
  font-weight: 500;
}

.css-preview {
  color: #9ca3af;
  font-size: 0.75rem;
}

.category {
  background: #6b7280;
  color: #f3f4f6;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.625rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  flex-shrink: 0;
}

.color-system {
  margin: 2rem 0;
}

.color-palette {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
}

.color-group h4 {
  margin: 0 0 1rem 0;
  font-size: 1.125rem;
  font-weight: 600;
}

.colors {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.color-item {
  width: 40px;
  height: 40px;
  border-radius: 6px;
  cursor: pointer;
  transition: transform 0.2s;
  border: 2px solid rgba(0, 0, 0, 0.1);
}

.color-item:hover {
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.monaco-showcase {
  margin: 3rem 0;
}

.editor-container {
  max-width: 800px;
  margin: 0 auto;
  background: #1e1e1e;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.editor-header {
  background: #2d2d2d;
  display: flex;
  align-items: center;
  padding: 0.75rem 1rem;
  gap: 1rem;
}

.editor-controls {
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

.editor-title {
  flex: 1;
  color: #cccccc;
  font-size: 0.875rem;
  text-align: center;
}

.editor-actions {
  display: flex;
  gap: 0.5rem;
}

.action-btn {
  background: #404040;
  color: #cccccc;
  border: none;
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  font-size: 0.75rem;
  cursor: pointer;
  transition: background 0.2s;
}

.action-btn:hover {
  background: #505050;
}

.action-btn.primary {
  background: #007acc;
  color: white;
}

.action-btn.primary:hover {
  background: #0e7bb8;
}

.editor-content {
  display: flex;
  background: #1e1e1e;
  min-height: 300px;
}

.line-numbers {
  background: #1e1e1e;
  color: #858585;
  padding: 1rem 0.5rem;
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 0.875rem;
  line-height: 1.5;
  text-align: right;
  border-right: 1px solid #2d2d2d;
  user-select: none;
  display: flex;
  flex-direction: column;
}

.code-content {
  flex: 1;
  padding: 1rem;
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 0.875rem;
  line-height: 1.5;
}

.code-line {
  color: #d4d4d4;
  margin-bottom: 0.25rem;
}

.comment { color: #6a9955; }
.selector { color: #d7ba7d; }
.property { color: #9cdcfe; }
.value { color: #ce9178; }
.bracket { color: #ffd700; }
.colon, .semicolon { color: #d4d4d4; }

.editor-features {
  margin: 3rem 0;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.feature-item {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  text-align: center;
  transition: transform 0.3s, box-shadow 0.3s;
}

.feature-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.feature-icon {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.feature-item h4 {
  margin: 0 0 0.5rem 0;
  font-size: 1.125rem;
  color: #1f2937;
}

.feature-item p {
  color: #6b7280;
  margin: 0;
  font-size: 0.875rem;
}

.responsive-preview {
  margin: 3rem 0;
  text-align: center;
}

.device-selector {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
}

.device-btn {
  background: #f3f4f6;
  border: 2px solid transparent;
  color: #6b7280;
  padding: 0.75rem 1.5rem;
  border-radius: 0.75rem;
  cursor: pointer;
  transition: all 0.3s;
  font-weight: 500;
}

.device-btn:hover {
  background: #e5e7eb;
}

.device-btn.active {
  background: #3b82f6;
  color: white;
  border-color: #2563eb;
}

.preview-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
}

.device-frame {
  background: #1f2937;
  border-radius: 20px;
  padding: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
}

.device-frame.mobile {
  width: 300px;
  height: 500px;
}

.device-screen {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  width: 100%;
  height: 100%;
  position: relative;
}

.mock-content {
  padding: 1rem;
  height: 100%;
}

.mobile-header {
  background: #3b82f6;
  color: white;
  padding: 1rem;
  margin: -1rem -1rem 1rem -1rem;
  font-weight: bold;
}

.mobile-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 0.5rem;
  color: #1f2937;
}

.history-showcase {
  margin: 3rem 0;
}

.history-timeline {
  max-width: 600px;
  margin: 0 auto;
}

.history-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.5rem;
  background: white;
  border-radius: 12px;
  margin-bottom: 1rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  border-left: 4px solid #e5e7eb;
  transition: all 0.3s;
}

.history-item.current {
  border-left-color: #22c55e;
  background: linear-gradient(135deg, #f0fdf4, #dcfce7);
}

.history-item:hover {
  transform: translateX(4px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.history-icon {
  font-size: 1.5rem;
  background: #f3f4f6;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.history-item.current .history-icon {
  background: #bbf7d0;
}

.history-content h4 {
  margin: 0 0 0.25rem 0;
  color: #1f2937;
  font-size: 1rem;
}

.history-time {
  color: #6b7280;
  font-size: 0.75rem;
}

.history-changes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.added, .removed {
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  font-family: 'Monaco', monospace;
}

.added {
  background: #dcfce7;
  color: #166534;
}

.removed {
  background: #fecaca;
  color: #dc2626;
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .feature-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .editor-container {
    margin: 0 1rem;
  }
}

@media (max-width: 768px) {
  .feature-showcase {
    padding: 2rem 1rem;
  }
  
  .color-palette {
    grid-template-columns: 1fr;
  }
  
  .device-selector {
    flex-direction: column;
    align-items: center;
  }
  
  .device-btn {
    width: 200px;
  }
}

/* 暗色主题适配 */
:global(.dark) .feature-showcase {
  background: linear-gradient(135deg, #1e293b, #0f172a);
  color: #f1f5f9;
}

:global(.dark) .feature-list li {
  color: #cbd5e1;
}

:global(.dark) .feature-description h3 {
  color: #f1f5f9;
}

:global(.dark) .feature-description p {
  color: #cbd5e1;
}

:global(.dark) .feature-item {
  background: #374151;
  color: #f9fafb;
  border: 1px solid #4b5563;
}

:global(.dark) .feature-item h4 {
  color: #f9fafb;
}

:global(.dark) .feature-item p {
  color: #d1d5db;
}

:global(.dark) .feature-item:hover {
  background: #4b5563;
  border-color: #6b7280;
}

:global(.dark) .search-box-demo {
  background: #1f2937;
  border: 1px solid #374151;
}

:global(.dark) .search-box-demo input {
  background: #374151;
  color: #f9fafb;
  border-color: #4b5563;
}

:global(.dark) .search-results-demo {
  background: #374151;
  border-color: #4b5563;
}

:global(.dark) .result-item {
  border-color: #4b5563;
}

:global(.dark) .result-item:hover {
  background: #4b5563;
}

:global(.dark) .color-group h4 {
  color: #f9fafb;
}

:global(.dark) .editor-features {
  background: #1e293b;
}

:global(.dark) .responsive-preview {
  background: #1e293b;
}

:global(.dark) .device-btn {
  background: #374151;
  color: #f9fafb;
  border-color: #4b5563;
}

:global(.dark) .device-btn:hover {
  background: #4b5563;
}

:global(.dark) .device-btn.active {
  background: #3b82f6;
  color: white;
}

:global(.dark) .device-frame {
  background: #1f2937;
  border: 1px solid #374151;
}

:global(.dark) .mock-content {
  background: #374151;
  color: #f9fafb;
}

:global(.dark) .mobile-header {
  background: #3b82f6;
  color: white;
}

:global(.dark) .mobile-card {
  background: #4b5563;
  border-color: #6b7280;
  color: #f9fafb;
}

:global(.dark) .history-showcase {
  background: #1e293b;
}

:global(.dark) .history-item {
  background: #374151;
  color: #f9fafb;
  border: 1px solid #4b5563;
}

:global(.dark) .history-item.current {
  background: linear-gradient(135deg, #064e3b, #065f46);
  border-color: #10b981;
}

:global(.dark) .history-content h4 {
  color: #f9fafb;
}

:global(.dark) .history-time {
  color: #9ca3af;
}
</style>