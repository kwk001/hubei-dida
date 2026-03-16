# 开物教学实训平台 - 深色系主题设计规范 V2.0

## 1. 设计概述

### 1.1 设计理念
- **风格定位**: 现代科技感 + 教育专业性 + 深色沉浸式体验
- **设计灵感**: 参考 UI UX Pro Max 深色主题风格
- **核心特征**: 玻璃拟态、渐变强调、高对比度、流畅动效

### 1.2 设计原则
1. **一致性**: 所有组件遵循统一的视觉语言
2. **层次性**: 通过颜色深度和阴影建立清晰的视觉层级
3. **可读性**: 高对比度确保文字清晰可读
4. **沉浸感**: 深色背景减少视觉疲劳，适合长时间使用

---

## 2. 色彩系统

### 2.1 主色调

| 颜色名称 | 色值 | 用途 |
|---------|------|------|
| 主蓝色 | `#2563EB` | 主按钮、链接、关键操作 |
| 亮蓝色 | `#3B82F6` | 悬停状态、渐变中间色 |
| 强调橙 | `#F97316` | CTA按钮、重要提示、渐变终点 |
| 科技紫 | `#8B5CF6` | 装饰光晕、特殊强调 |

### 2.2 背景色层级

| 层级 | 色值 | 用途 |
|------|------|------|
| 最深层 (Base) | `#0B0B10` | 页面主背景 |
| 第一层 (Primary) | `#0F0F14` | 主内容区背景 |
| 第二层 (Secondary) | `#121218` | 卡片背景 |
| 第三层 (Tertiary) | `#1A1A24` | 悬浮面板、下拉菜单 |
| 玻璃层 (Glass) | `rgba(255, 255, 255, 0.05)` | 玻璃拟态卡片 |

### 2.3 文字颜色

| 类型 | 色值 | 用途 |
|------|------|------|
| 主文字 | `#FFFFFF` | 标题、重要文字 |
| 次文字 | `#E2E8F0` | 正文内容 |
| 第三层文字 | `#94A3B8` | 辅助说明、标签 |
| 弱化文字 | `#64748B` | 占位符、禁用状态 |
| 禁用文字 | `#475569` | 不可操作元素 |

### 2.4 边框颜色

| 类型 | 色值 | 用途 |
|------|------|------|
| 默认边框 | `rgba(255, 255, 255, 0.1)` | 卡片边框 |
| 强调边框 | `rgba(255, 255, 255, 0.15)` | 悬停状态、顶部高光 |
| 强边框 | `rgba(255, 255, 255, 0.2)` | 激活状态、选中状态 |
| 功能边框 | `rgba(37, 99, 235, 0.3)` | 主色强调边框 |

### 2.5 渐变方案

#### 文字渐变
```css
background: linear-gradient(to right, #2563EB, #3B82F6, #F97316);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
```

#### 按钮渐变
```css
background: linear-gradient(135deg, #2563EB 0%, #3B82F6 100%);
```

#### 背景光晕
```css
/* 蓝色光晕 */
background: rgba(37, 99, 235, 0.3);
filter: blur(100px);

/* 橙色光晕 */
background: rgba(249, 115, 22, 0.2);
filter: blur(80px);
```

---

## 3. 字体系统

### 3.1 字体家族

| 类型 | 字体 | 备选 |
|------|------|------|
| 标题 | `Space Grotesk` | `Inter`, `PingFang SC` |
| 正文 | `DM Sans` | `Inter`, `Microsoft YaHei` |
| 代码 | `JetBrains Mono` | `Fira Code`, `Monaco` |

### 3.2 字体层级

| 级别 | 大小 | 字重 | 行高 | 字间距 | 用途 |
|------|------|------|------|--------|------|
| H1 | 48px / 3rem | 700 | 1.1 | -0.02em | 页面主标题 |
| H2 | 36px / 2.25rem | 600 | 1.2 | -0.01em | 章节标题 |
| H3 | 24px / 1.5rem | 600 | 1.3 | 0 | 卡片标题 |
| H4 | 20px / 1.25rem | 600 | 1.4 | 0 | 小标题 |
| Body Large | 18px / 1.125rem | 400 | 1.6 | 0 | 重要正文 |
| Body | 16px / 1rem | 400 | 1.6 | 0 | 标准正文 |
| Body Small | 14px / 0.875rem | 400 | 1.5 | 0 | 辅助文字 |
| Caption | 12px / 0.75rem | 500 | 1.4 | 0.02em | 标签、说明 |

---

## 4. 间距系统

### 4.1 基础间距

| 名称 | 值 | 用途 |
|------|-----|------|
| xs | 4px | 图标间距、紧凑元素 |
| sm | 8px | 小间距、内联元素 |
| md | 12px | 标准间距 |
| lg | 16px | 组件内部间距 |
| xl | 24px | 卡片内边距 |
| 2xl | 32px | 章节间距 |
| 3xl | 48px | 大区块间距 |
| 4xl | 64px | 页面级间距 |

### 4.2 组件间距

| 组件 | 内边距 | 外边距 |
|------|--------|--------|
| 卡片 | 24px | 16px |
| 按钮 (大) | 12px 24px | 8px |
| 按钮 (中) | 8px 16px | 8px |
| 输入框 | 12px 16px | 12px |
| 标签 | 4px 12px | 4px |

---

## 5. 圆角系统

| 名称 | 值 | 用途 |
|------|-----|------|
| sm | 6px | 小按钮、标签 |
| md | 8px | 按钮、输入框 |
| lg | 12px | 小卡片 |
| xl | 16px | 标准卡片 |
| 2xl | 20px | 大卡片、模态框 |
| full | 9999px | 圆形元素、胶囊按钮 |

---

## 6. 阴影系统

### 6.1 卡片阴影

```css
/* 小阴影 */
box-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);

/* 中阴影 */
box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.5), 
            0 2px 4px -2px rgba(0, 0, 0, 0.4);

/* 大阴影 */
box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.6), 
            0 4px 6px -4px rgba(0, 0, 0, 0.5);

/* 发光阴影 */
box-shadow: 0 0 20px rgba(37, 99, 235, 0.3);
```

### 6.2 内阴影

```css
/* 顶部高光 */
box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1);

/* 内发光 */
box-shadow: inset 0 0 20px rgba(37, 99, 235, 0.1);
```

---

## 7. 玻璃拟态 (Glassmorphism)

### 7.1 标准玻璃效果

```css
.glass-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 16px;
}
```

### 7.2 强玻璃效果

```css
.glass-card-strong {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(40px);
  -webkit-backdrop-filter: blur(40px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}
```

---

## 8. 动效系统

### 8.1 过渡效果

| 类型 | 时长 | 缓动函数 | 用途 |
|------|------|----------|------|
| 快速 | 150ms | ease-out | 按钮悬停、颜色变化 |
| 标准 | 200ms | ease | 状态切换、展开收起 |
| 缓慢 | 300ms | ease-in-out | 卡片悬停、模态框 |
| 复杂 | 400ms | cubic-bezier(0.4, 0, 0.2, 1) | 页面过渡 |

### 8.2 悬停效果

```css
/* 卡片悬停 */
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.6);
  border-color: rgba(255, 255, 255, 0.15);
}

/* 按钮悬停 */
.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.4);
}
```

### 8.3 浮动动画

```css
@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}
```

### 8.4 渐变动画

```css
@keyframes gradient-shift {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

.animate-gradient {
  background-size: 200% 200%;
  animation: gradient-shift 8s ease infinite;
}
```

---

## 9. 组件规范

### 9.1 按钮 (Button)

#### 主按钮
```css
.btn-primary {
  background: linear-gradient(135deg, #2563EB 0%, #3B82F6 100%);
  color: #FFFFFF;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
  transition: all 0.2s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(37, 99, 235, 0.4);
}
```

#### 次按钮
```css
.btn-secondary {
  background: transparent;
  color: #E2E8F0;
  padding: 12px 24px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.2s ease;
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(255, 255, 255, 0.2);
}
```

#### CTA按钮
```css
.btn-cta {
  background: linear-gradient(135deg, #F97316 0%, #FB923C 100%);
  color: #FFFFFF;
  padding: 14px 28px;
  border-radius: 8px;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(249, 115, 22, 0.3);
}
```

### 9.2 卡片 (Card)

#### 标准卡片
```css
.card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 16px;
  padding: 24px;
  transition: all 0.3s ease;
}

.card:hover {
  transform: translateY(-4px);
  border-color: rgba(255, 255, 255, 0.15);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.6);
}
```

#### 实体卡片
```css
.card-solid {
  background: #121218;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 24px;
}
```

### 9.3 标签 (Tag)

| 类型 | 背景 | 文字 | 边框 |
|------|------|------|------|
| 主标签 | `rgba(37, 99, 235, 0.15)` | `#60A5FA` | `rgba(37, 99, 235, 0.3)` |
| 成功标签 | `rgba(16, 185, 129, 0.15)` | `#34D399` | `rgba(16, 185, 129, 0.3)` |
| 警告标签 | `rgba(245, 158, 11, 0.15)` | `#FBBF24` | `rgba(245, 158, 11, 0.3)` |
| 错误标签 | `rgba(239, 68, 68, 0.15)` | `#F87171` | `rgba(239, 68, 68, 0.3)` |
| 默认标签 | `rgba(148, 163, 184, 0.15)` | `#94A3B8` | `rgba(148, 163, 184, 0.3)` |

### 9.4 输入框 (Input)

```css
.input {
  background: #121218;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 12px 16px;
  color: #E2E8F0;
  transition: all 0.2s ease;
}

.input:focus {
  border-color: rgba(37, 99, 235, 0.6);
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  outline: none;
}

.input::placeholder {
  color: #64748B;
}
```

### 9.5 表格 (Table)

```css
.table {
  background: transparent;
  border-collapse: separate;
  border-spacing: 0;
}

.table th {
  background: #121218;
  color: #FFFFFF;
  font-weight: 600;
  padding: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  text-align: left;
}

.table td {
  background: transparent;
  color: #E2E8F0;
  padding: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.table tr:hover td {
  background: rgba(255, 255, 255, 0.03);
}
```

---

## 10. 布局规范

### 10.1 容器

| 类型 | 最大宽度 | 内边距 |
|------|----------|--------|
| 小容器 | 640px | 16px |
| 中容器 | 768px | 24px |
| 大容器 | 1024px | 32px |
| 全宽容器 | 100% | 48px |

### 10.2 网格系统

- 基础: 12列网格
- 间距: 24px (标准), 32px (宽松)
- 响应式断点:
  - sm: 640px
  - md: 768px
  - lg: 1024px
  - xl: 1280px

### 10.3 页面结构

```
┌─────────────────────────────────────┐
│           Navigation (Glass)        │  ← 玻璃拟态导航
├─────────────────────────────────────┤
│                                     │
│           Hero Section              │  ← 渐变标题 + 装饰光晕
│                                     │
├─────────────────────────────────────┤
│                                     │
│      Content Cards (Glass)          │  ← 玻璃卡片网格
│                                     │
├─────────────────────────────────────┤
│                                     │
│           Data Table                │  ← 深色表格
│                                     │
├─────────────────────────────────────┤
│           Footer                    │
└─────────────────────────────────────┘
```

---

## 11. 装饰元素

### 11.1 背景光晕

```css
/* 蓝色光晕 - 左上 */
.glow-blue {
  position: absolute;
  top: -10%;
  left: -10%;
  width: 500px;
  height: 500px;
  background: rgba(37, 99, 235, 0.3);
  filter: blur(100px);
  border-radius: 50%;
  animation: float 8s ease-in-out infinite;
}

/* 橙色光晕 - 右下 */
.glow-orange {
  position: absolute;
  bottom: -10%;
  right: -10%;
  width: 400px;
  height: 400px;
  background: rgba(249, 115, 22, 0.2);
  filter: blur(80px);
  border-radius: 50%;
  animation: float 8s ease-in-out infinite reverse;
}
```

### 11.2 渐变线条

```css
.gradient-line {
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(37, 99, 235, 0.5) 50%,
    transparent 100%
  );
}
```

---

## 12. 响应式设计

### 12.1 断点

| 断点 | 宽度 | 调整 |
|------|------|------|
| Mobile | < 640px | 单列布局，减小间距 |
| Tablet | 640px - 1024px | 双列布局 |
| Desktop | > 1024px | 完整布局 |

### 12.2 字体响应式

| 元素 | Mobile | Tablet | Desktop |
|------|--------|--------|---------|
| H1 | 32px | 40px | 48px |
| H2 | 28px | 32px | 36px |
| H3 | 20px | 22px | 24px |
| Body | 14px | 16px | 16px |

---

## 13. 无障碍设计

### 13.1 对比度要求
- 正文文字: 至少 4.5:1
- 大文字: 至少 3:1
- 交互元素: 至少 3:1

### 13.2 焦点状态
```css
:focus-visible {
  outline: 2px solid #2563EB;
  outline-offset: 2px;
}
```

### 13.3 减少动画
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 14. 使用示例

### 14.1 统计卡片

```jsx
<StatCard
  title="总用户数"
  value="12,345"
  change="+12.5%"
  changeType="up"
  icon={<UserIcon />}
  color="primary"
/>
```

### 14.2 玻璃卡片

```jsx
<Card variant="glass">
  <h3>课程管理</h3>
  <p>管理您的所有课程内容</p>
  <Button variant="primary">查看详情</Button>
</Card>
```

### 14.3 渐变标题

```jsx
<h1 className="gradient-text">
  教学实训平台
</h1>
```

---

## 15. 版本记录

| 版本 | 日期 | 更新内容 |
|------|------|----------|
| v1.0 | 2024-XX-XX | 初始版本 |
| v2.0 | 2024-XX-XX | 参考 UI UX Pro Max 优化配色和动效 |

---

*本文档由 AI 助手生成，供开发团队参考使用*
