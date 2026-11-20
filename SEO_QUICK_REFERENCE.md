# 机场推荐网站 SEO 快速参考指南

## 核心关键词布局

### 主关键词
**机场推荐** - 目标排名第一

### 长尾关键词矩阵
1. **稳定机场推荐** - 专线机场方向
2. **便宜机场推荐** - 性价比方向
3. **高速机场推荐** - 速度优化方向
4. **V2Ray 机场推荐** - 协议细分
5. **Trojan 机场推荐** - 协议细分
6. **iOS 机场推荐** - 平台细分
7. **机场推荐排行榜** - 列表类关键词
8. **机场推荐常见问题** - 信息类关键词

---

## 核心页面 URL 地图

### 首页和主要入口
- `/` - 首页（机场推荐排行榜）
- `/jichang-tuijian/` - 机场推荐分类导航
- `/jichang-faq/` - 机场推荐FAQ

### 分类着陆页
- `/jichang-tuijian/stable/` - 稳定机场推荐
- `/jichang-tuijian/cheap/` - 便宜机场推荐（待创建）
- `/jichang-tuijian/fast/` - 高速机场推荐（待创建）
- `/jichang-tuijian/v2ray/` - V2Ray 机场推荐（待创建）
- `/jichang-tuijian/trojan/` - Trojan 机场推荐（待创建）
- `/jichang-tuijian/ios/` - iOS 机场推荐（待创建）

### 支持页面
- `/guides/` - 教程中心
- `/reviews/` - 评测中心
- `/compare/` - 对比工具

---

## 每个页面应包含的 SEO 元素

### 基础 Meta 标签
```astro
<BaseLayout
  title="包含主关键词的标题（60字符内）"
  description="包含主关键词和长尾词的描述（150-160字符）"
  breadcrumbs={[
    { name: '首页', url: '/' },
    { name: '当前页面', url: '/current/' }
  ]}
  structuredData={schema对象}
>
```

### 必需的结构化数据

#### 所有页面基础（BaseLayout 自动包含）
- WebSite Schema
- WebPage Schema
- Organization Schema
- BreadcrumbList Schema（如果有breadcrumbs）

#### 特定页面类型
**列表/排行榜页面：**
- 无需额外，基础Schema足够

**文章/指南页面：**
```javascript
const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: '标题',
  description: '描述',
  datePublished: '2026-10-01T00:00:00+08:00',
  dateModified: '2026-11-09T00:00:00+08:00',
  author: {
    '@type': 'Organization',
    name: '机场推荐'
  }
};
```

**FAQ页面：**
```javascript
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '问题',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '答案'
      }
    }
  ]
};
```

---

## H1-H6 标题层级规范

### 首页示例
```
H1: 2026 机场推荐排行榜：稳定机场、便宜机场、高速机场怎么选

H2: 2026 稳定机场推荐前三名
H2: 2026 机场推荐排行榜 - 稳定机场加速器推荐
H2: 选择稳定机场不只看价格，先看使用条件
  H3: 先确认客户端支持
  H3: 按日期验证解锁可用性
  H3: 关注延迟和丢包率
  H3: 评估中断风险
H2: 从机场选购前判断，到机场连接失败排查
H2: 商家信息、编辑判断与机场实测结果分开写
```

### 分类页面示例
```
H1: 2026 稳定机场推荐排行榜 - IEPL/IPLC 专线机场推荐

H2: 稳定机场推荐的核心特征
  H3: IEPL 和 IPLC 专线的优势
  H3: 稳定机场推荐的选择标准

H2: 稳定机场推荐排行榜 - IEPL/IPLC 专线机场

H2: 如何测试稳定机场的稳定性
  H3: 1. 测试晚高峰速度
  H3: 2. 检查延迟和丢包
  H3: 3. 持续使用观察
  H3: 4. 关注客服响应

H2: 其他机场推荐分类
```

**原则：**
- 每个页面只有1个H1
- H1包含页面主关键词
- H2是主要段落标题，包含长尾关键词
- H3-H6逐级细分，保持层级逻辑

---

## 关键词密度建议

### 首页
- "机场推荐"：25-30次（自然分布）
- "稳定机场"：6-10次
- "便宜机场"：4-8次
- "高速机场"：4-6次
- IEPL/IPLC：3-5次
- V2Ray/Trojan：2-4次

### 分类页面
- 页面主关键词：15-25次
- 相关长尾词：5-10次
- 技术术语：3-8次

**注意：** 关键词必须自然融入内容，不能生硬堆砌

---

## 内部链接策略

### 链接方向（从哪里链接到哪里）

**首页 →**
- 所有分类页面（6个分类卡片）
- 榜单section（#ranking 锚点）
- 教程中心（/guides/）
- 评测中心（/reviews/）

**分类导航页 →**
- 所有分类子页面（6个）
- 相关教程（4个）
- 对比工具（/compare/）
- 榜单（/#ranking）

**分类子页面 →**
- 分类导航页（返回）
- 其他相关分类（底部3-4个）
- 具体机场页面（/jichang/[slug]/）
- 相关教程

**FAQ页面 →**
- 教程中心（/guides/）
- 分类页面（内容中链接）
- 联系页面（/contact/）

### 锚文本规范
- ✅ 好：`<a href="/jichang-tuijian/stable/">稳定机场推荐</a>`
- ✅ 好：`<a href="/#ranking">查看机场推荐排行榜</a>`
- ❌ 差：`<a href="/jichang-tuijian/stable/">点击这里</a>`
- ❌ 差：`<a href="/jichang-tuijian/stable/">more</a>`

**原则：** 锚文本应该是描述性的，包含关键词

---

## 图片 SEO 规范

### Alt 文本
```astro
<!-- ✅ 好的写法 -->
<img 
  src="hero.jpg" 
  alt="2026机场推荐排行榜 - 稳定机场、便宜机场、高速机场加速器推荐" 
  width="1920" 
  height="1080"
/>

<!-- ❌ 差的写法 -->
<img src="hero.jpg" alt="" />
<img src="hero.jpg" alt="图片" />
```

### 加载优化
```astro
<!-- 首屏关键图片 -->
<img fetchpriority="high" loading="eager" />

<!-- 非首屏图片 -->
<img loading="lazy" decoding="async" />
```

### 文件命名
- ✅ 好：`jichang-tuijian-paihang.jpg`
- ✅ 好：`stable-airport-comparison.webp`
- ❌ 差：`IMG_1234.jpg`
- ❌ 差：`图片1.png`

---

## Content Checklist（新页面检查清单）

创建新页面时，确保包含：

- [ ] 独特的 Title（包含主关键词，60字符内）
- [ ] 独特的 Description（150-160字符）
- [ ] H1 标签（包含主关键词，页面只有1个）
- [ ] 正确的 H2-H6 层级
- [ ] 面包屑导航数组
- [ ] 至少1个结构化数据（Article 或 FAQPage）
- [ ] 图片都有 alt 文本
- [ ] 内部链接使用描述性锚文本
- [ ] 关键词自然分布（不堆砌）
- [ ] 内容原创且有价值（至少1000字）
- [ ] CTA 按钮明确
- [ ] 移动端响应式测试通过

---

## 技术 SEO 检查

### Robots.txt
确保新分类页面在 Allow 列表中：
```
Allow: /jichang-tuijian/
Allow: /jichang-tuijian/stable/
Allow: /jichang-tuijian/cheap/
...
```

### Sitemap
- 每次部署后检查 `/sitemap-0.xml`
- 确认新页面已包含
- 提交到 Google Search Console

### 规范标签（Canonical）
BaseLayout 自动处理，无需手动添加

### OpenGraph
BaseLayout 自动处理，包含：
- og:title
- og:description
- og:url
- og:site_name
- og:image
- og:type

---

## 常用代码片段

### 创建新分类页面模板
```astro
---
import BaseLayout from '@/layouts/BaseLayout.astro';
import ProviderList from '@/components/ProviderList.astro';
import { providers } from '@/data/providers';

const filteredProviders = providers.filter(/* 筛选条件 */);

const breadcrumbs = [
  { name: '首页', url: '/' },
  { name: '机场推荐', url: '/jichang-tuijian/' },
  { name: '分类名', url: '/jichang-tuijian/slug/' }
];

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: '标题',
  description: '描述',
  datePublished: '2026-10-01T00:00:00+08:00',
  dateModified: '2026-11-09T00:00:00+08:00',
  author: { '@type': 'Organization', name: '机场推荐' }
};
---

<BaseLayout
  title="分类名｜2026 描述性标题 - 机场推荐"
  description="包含关键词的描述，150-160字符"
  structuredData={articleSchema}
  breadcrumbs={breadcrumbs}
>
  <!-- 页面内容 -->
</BaseLayout>
```

### 添加 FAQ Section
```javascript
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '问题标题',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '详细答案内容'
      }
    }
  ]
};
```

---

## 监测和维护

### 每周检查
1. Google Search Console - 新增收录页面
2. 关键词排名变化
3. 点击率（CTR）趋势
4. 错误页面和索引问题

### 每月更新
1. 更新机场列表数据（providers.ts）
2. 检查外部链接是否有效
3. 更新 dateModified 时间戳
4. 添加新的 FAQ 内容

### 每季度优化
1. 分析表现最好的页面，复制成功模式
2. 优化表现较差的页面
3. 添加新的分类页面
4. 扩展长尾关键词覆盖

---

## 快速命令

### 构建和检查
```bash
# 类型检查和构建
npm run build

# 本地预览
npm run dev

# 检查生成的 sitemap
cat dist/sitemap-0.xml | grep jichang-tuijian
```

### 验证 Schema
使用 Google 的结构化数据测试工具：
https://search.google.com/test/rich-results

---

## 常见问题

**Q: 为什么不在每个机场名称前加"机场推荐"？**
A: 过度优化会被认为是关键词堆砌，反而降低排名。关键词应该自然分布在标题、H2、正文中。

**Q: 新页面多久能被收录？**
A: 通常1-7天，如果有高质量内容和内部链接支持，可能更快。可以在 Google Search Console 手动提交加速。

**Q: 是否需要为每个机场创建单独页面？**
A: 是的，独立的评测页面（/reviews/[slug]/）有利于长尾词排名，但需要确保每个页面有独特且有价值的内容（至少1000字）。

**Q: 如何处理重复内容？**
A: 使用 canonical 标签（已自动处理），确保每个页面有独特的标题、描述和核心内容段落。

---

**最后更新：** 2026-11-09  
**维护者：** 网站SEO团队
