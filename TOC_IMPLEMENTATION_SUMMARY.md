# 侧边栏目录（TOC）实现总结

## 实施日期
2026-11-09

## 已完成的工作

### 1. 创建目录组件
**文件**: `src/components/TableOfContents.astro`
- 接收 `headings` 数组参数（包含 depth, slug, text）
- 自动高亮当前阅读位置
- 响应式设计：桌面端固定侧边栏，移动端可展开/收起
- 支持 H2 和 H3 级别标题
- 平滑滚动到目标段落

### 2. 排版样式优化
**文件**: `src/styles/typography-fix.css`
- 添加 `.article-with-toc` 网格布局（主内容 + 280px 侧边栏）
- 添加 `.article-main-content` 主内容区域样式
- 目录侧边栏样式：固定定位、滚动条美化、激活状态高亮
- 移动端适配：1024px 以下切换为单列布局，目录折叠在顶部
- 添加 `scroll-margin-top: 100px` 适应固定导航栏
- 暗色模式适配

### 3. 更新的页面

#### 3.1 稳定机场推荐页面
**文件**: `src/pages/jichang-tuijian/stable.astro`
- 添加 `headings` 数组定义（8个主要章节）
- 为所有 H2 章节添加 id 属性（如 `id="intro"`, `id="definition"` 等）
- 为所有 H3 子章节添加 id 属性（如 `id="selection-criteria"`, `id="test-peak-hours"` 等）
- 用 `<div class="article-with-toc">` 包裹主要内容
- 添加 `<div class="article-main-content">` 包裹文章主体
- 插入 `<TableOfContents headings={headings} />` 组件

**目录结构**:
```
- 什么是稳定机场
- 稳定机场的优势
- 2026稳定机场推荐Top5
- 如何选择稳定机场
- 专线类型对比
- 稳定机场使用建议
- 稳定机场常见问题
- 如何测试稳定机场的稳定性
  - 测试晚高峰速度
  - 检查延迟和丢包
  - 持续使用观察
  - 关注客服响应
```

#### 3.2 机场推荐FAQ页面
**文件**: `src/pages/jichang-faq/index.astro`
- 为 `faqs` 数组的每个分类添加 `slug` 字段
- 生成 `headings` 数组（基于分类）
- 更新分类导航链接使用 `slug` 代替动态生成的 id
- 更新分类 section 的 id 属性使用 `slug`
- 用 `<div class="article-with-toc">` 包裹分类内容
- 添加 `<div class="article-main-content">` 包裹主体
- 插入 `<TableOfContents headings={headings} />` 组件

**目录结构**:
```
- 机场推荐基础 (4个问题)
- 稳定机场推荐 (3个问题)
- 便宜机场推荐 (3个问题)
- 协议和客户端 (3个问题)
- 使用和问题排查 (4个问题)
- 支付和安全 (3个问题)
```

### 4. 样式导入
**文件**: `src/layouts/BaseLayout.astro`
- 已经导入 `@/styles/typography-fix.css`
- 所有页面自动应用目录样式

## 技术实现细节

### 目录组件功能
1. **自动激活状态追踪**
   - 使用 Intersection Observer API 监听章节可见性
   - 当章节进入视口时自动高亮对应目录项
   - 添加 `.active` 类，包含蓝色边框和背景高亮

2. **平滑滚动**
   - CSS `scroll-behavior: smooth`
   - 点击目录项平滑滚动到对应章节
   - 使用 `scroll-margin-top` 避免内容被固定导航遮挡

3. **响应式设计**
   - 桌面端（>1024px）：固定侧边栏，跟随滚动
   - 移动端（≤1024px）：折叠在顶部，点击标题展开/收起
   - 使用 CSS Grid 实现灵活布局

### 样式特点
- 使用 CSS 自定义属性（`--rank-*` 变量）适配主题
- 目录链接悬停效果：颜色变化 + 缩进增加
- H3 级别缩进更深，字体更小
- 滚动条美化（Chrome/Edge）
- 暗色模式自动适配

## 未来可优化项

1. **主页面目录**
   - 首页 `src/pages/index.astro` 内容较短，可根据需要添加目录
   - 机场推荐主分类页 `src/pages/jichang-tuijian/index.astro` 如需目录可参考 stable.astro 实现

2. **其他分类页面**
   - 便宜机场推荐 (`cheap.astro`)
   - 高速机场推荐 (`fast.astro`)
   - V2Ray/Trojan/iOS 机场推荐等
   - 可复用 stable.astro 的实现模式

3. **增强功能**
   - 目录项显示章节编号
   - 阅读进度条
   - 打印时隐藏目录
   - 目录收起/展开状态记忆（localStorage）

## 构建验证
- ✅ `npm run build` 成功完成
- ✅ 无 TypeScript 错误
- ✅ 65个页面全部生成
- ✅ Sitemap 自动更新
- ✅ 所有新页面正确渲染

## 用户体验提升
1. **长文章可读性提升**：用户可以快速了解文章结构，直接跳转到感兴趣的章节
2. **阅读位置追踪**：自动高亮当前阅读章节，用户始终知道自己在哪里
3. **移动端友好**：折叠设计节省屏幕空间，需要时才展开
4. **无障碍优化**：语义化 HTML，支持键盘导航

## 相关文件
```
src/components/TableOfContents.astro     # 目录组件
src/styles/typography-fix.css            # 排版和目录样式
src/pages/jichang-tuijian/stable.astro   # 稳定机场页面（已添加目录）
src/pages/jichang-faq/index.astro        # FAQ页面（已添加目录）
src/layouts/BaseLayout.astro             # 基础布局（导入样式）
```

## SEO 影响
- 目录锚点链接提供更好的页面内导航
- 清晰的章节结构有助于搜索引擎理解内容层次
- 用户体验改善可能降低跳出率，提升页面排名
