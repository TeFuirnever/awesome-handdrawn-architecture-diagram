# 架构图设计评审指南

> 吸纳自通用设计评审方法论，适配为手绘风格架构图专用。用于交付前自审或 peer review。

---

## 1. 五维度评审

### 1.1 哲学一致性（Philosophy Alignment）

| 分数 | 标准 |
|------|------|
| 9-10 | 每个细节都体现手绘风格核心精神：纸+铅笔隐喻、暖色系、不规则线条 |
| 7-8 | 整体手绘感到位，个别元素偏离（如某处用了直角边框） |
| 5-6 | 能看出手绘意图，但混入了非手绘元素（如系统字体、冷色调） |
| 3-4 | 仅表面手绘（如只用了 Caveat 字体），其余全是标准风格 |
| 1-2 | 与手绘风格基本无关 |

**评审要点**：
- 字体是否使用 Caveat（display）/ Patrick Hand（body）作为主字体，且**包含 CJK fallback chain**（PingFang/Noto Sans SC/Microsoft YaHei）？
- 色彩是否全部在暖纸棕黄色系内？（#FDF6E3 / #3E2723 / #8D6E63）
- 边框是否用 dashed 而非 solid？
- border-radius 是否用了不规则值（如 6px 4px 5px 7px）？
- 是否有微旋转（h1 -0.5° / TOC +0.3° / notes -0.2°）？

### 1.2 视觉层级（Visual Hierarchy）

| 分数 | 标准 |
|------|------|
| 9-10 | 视线自然沿 section → figure → notes 流动，信息获取零摩擦 |
| 7-8 | 主次关系清晰，偶有 1-2 处层级模糊 |
| 5-6 | 能分出标题和正文，但图表与表格的层级混乱 |
| 3-4 | 信息平铺，没有明确的视觉入口 |
| 1-2 | 混乱，不知道先看哪里 |

**评审要点**：
- h1 (36px) → h2 (28px) → h3 (22px) → p (16px) 字号对比是否足够？
- figure.diagram 是否有清晰的 figcaption 标题？
- notes 便签是否视觉上与正文区分（黄色底 + 虚线边框）？
- 表格 th 是否有深色底（#3E2723）与 td 形成对比？

### 1.3 细节执行（Craft Quality）

| 分数 | 标准 |
|------|------|
| 9-10 | 每个元素都精确：CSS 一致、Mermaid 语法零错误、所有 SVG 正常渲染 |
| 7-8 | 整体精致，有 1-2 处微小问题（如某图 padding 不一致） |
| 5-6 | 基本可用，但间距不统一或某图渲染异常 |
| 3-4 | 明显的对齐错误、Mermaid 渲染失败、CSS 冲突 |
| 1-2 | 粗糙，多个图表渲染失败 |

**评审要点**：
- 所有 `figure.diagram` 内是否有 `<svg>`？（不是错误文本）
- Console 是否零 `console.error`？
- 每个 section 的 `id` / `aria-labelledby` 是否正确配对？
- TOC 链接是否全部可跳转？
- 响应式（768px 断点）是否正常？
- 打印样式是否隐藏 TOC + page-break-inside avoid？
- **CJK 渲染验证**：浏览器 DevTools Network → 确认 `Noto+Sans+SC.woff2` 成功加载；F12 Console 运行 `document.fonts.check('16px "Noto Sans SC"')` 应返回 `true`；在 Linux/macOS/Windows 任一台设备打开 HTML，中文标题、正文、节点标签均清晰渲染非乱码

### 1.4 功能性（Functionality）

| 分数 | 标准 |
|------|------|
| 9-10 | 每个图表都服务于架构表达，零冗余，4+1 视图完整 |
| 7-8 | 功能导向明确，有少量可删减的装饰 |
| 5-6 | 基本可用，但有装饰性元素分散注意力 |
| 3-4 | 形式大于功能，关键架构信息被图表样式淹没 |
| 1-2 | 完全被装饰淹没，失去架构文档的价值 |

**评审要点**：
- 删掉任何一个图表，架构理解会变差吗？（如果不会，就应删）
- 4+1 五个视图是否都有覆盖？（Logical / Process / Development / Physical / Scenarios）
- 每个图表是否回答一个明确的问题？（一图一问）
- 单个图表元素是否 ≤ 7±2？（认知负荷控制）
- 是否有「因为好看所以加上去」的图表？

### 1.5 创新性（Originality）

| 分数 | 标准 |
|------|------|
| 9-10 | 手绘风格与架构内容完美融合，有独特的视觉表达 |
| 7-8 | 有自己的想法，不是简单套模板 |
| 5-6 | 中规中矩，看起来像模板填空 |
| 3-4 | 大量使用了 cliché（如所有图都用同一种 flowchart 结构） |
| 1-2 | 完全照搬 template.html，零定制 |

**评审要点**：
- 是否根据架构内容选择了最合适的图表类型？（不只是 flowchart）
- subgraph 分组是否有逻辑意义？（不是随便分组）
- 边标签是否有信息量？（不是都是 "uses" 或 "depends on"）
- notes 便签是否提供了图表无法表达的额外信息？

### 1.6 快速检查启发式（30 秒速评）

| 测试 | 方法 | 通过标准 |
|------|------|---------|
| **模糊测试** | 眯眼/模糊看 SVG | 能区分容器（subgraph）和叶节点 |
| **标签测试** | 只读边标签 | 数据流故事完整（不是全是 "uses"） |
| **删除测试** | 删掉任一图表 | 架构理解会变差（否则该图是冗余） |
| **缩放测试** | 缩小到 50% | 标签仍可读，布局不崩 |

### 1.7 场景权重评审（按图表用途调整维度权重）

| 用途 | 最重要 | 次要 | 可放松 | 理由 |
|------|--------|------|--------|------|
| 架构评审/ADR | 功能性、细节执行 | 视觉层级 | 创新性 | 准确 > 新颖，决策依赖精确性 |
| 新人 onboarding | 视觉层级、哲学一致性 | 功能性 | 细节执行 | 草图感降低门槛，易懂 > 精确 |
| 干系人汇报 | 视觉层级、创新性 | 哲学一致性 | 细节执行 | 第一印象决定信任度 |
| 技术深挖 | 功能性、细节执行 | 视觉层级 | 创新性 | 清晰 > 风格，开发者在读代码 |

---

## 2. 反 AI slop 检查清单

| # | 检查项 | ❌ AI slop | ✅ 正确做法 |
|---|--------|-----------|-----------|
| 1 | 背景 | 紫色/蓝色渐变 | #FDF6E3 暖纸底 |
| 2 | 字体 | Inter / Roboto / 系统字体 | Caveat + Patrick Hand（display + body）+ Noto Sans SC（CJK web font 必加） |
| 3 | 图标 | Emoji (🚀 ⚡ ✨) | 纯文字标签 |
| 4 | 容器 | 圆角卡片 + 左 border accent | dashed 边框 + 不规则 border-radius |
| 5 | 图表 | SVG 手画架构图 | Mermaid flowchart / sequenceDiagram |
| 6 | 数据 | 编造的 metrics 装饰 | 真实架构数据或 placeholder |
| 7 | 配色 | 多色聚类（5+ 色） | 单色系 + 1 accent |
| 8 | 填充 | 每个 section 都配装饰性 icon | 空白用构图解决 |
| 9 | 暗色 | GitHub-dark 均匀深蓝底 | 暖纸棕黄系 |
| 10 | 引用 | 编造的名言/评价 | 真实引用或留空 |

---

## 3. 验证流程

### 3.1 自动验证（脚本）

```bash
node scripts/verify-diagram.mjs <html-file> [--screenshot output.png]
```

检查项：
- Mermaid CDN 引用（mermaid@11）
- handDrawn 配置（look: 'handDrawn'）
- mermaid.run() 调用
- 无 classDiagram（陷阱 #1）
- figure.diagram 数量 > 0
- Google Fonts (Caveat + Patrick Hand)
- 暖纸棕黄色系
- [可选] Playwright 动态验证：SVG 渲染 + Console 零错误

### 3.2 手动验证

1. **浏览器打开** HTML → F12 Console → 硬刷新（Ctrl+Shift+R）
2. 确认 `[Mermaid] Rendered: N SVGs`（N = figure 数量）
3. 逐个 `figure.diagram` 检查有 `<svg>`（不是错误文本）
4. 检查 handDrawn 风格是否正确渲染（rough.js 手绘效果）
5. 测试 TOC 链接跳转
6. 测试 768px 响应式
7. 测试打印（Ctrl+P → 预览）
8. **跨平台 / 跨语言验证**：在至少 2 个平台（Windows + macOS，或 Windows + Linux）打开同一 HTML 确认中文渲染正常；检查 `<html lang="zh-CN">` 是否匹配实际内容语言；如有阿拉伯文/西里尔字母/日韩内容，需确认字体栈能正确 fallback

### 3.3 验证失败排查

| 症状 | 可能原因 | 修复 |
|------|---------|------|
| 白屏 | Mermaid CDN 加载失败 | 检查网络 / 换 CDN |
| Console 报 Syntax error | classDiagram + handDrawn 不兼容 | 用 flowchart 替代（陷阱 #1） |
| 图表显示为文本 | mermaid.run() 未执行 | 检查 startOnLoad: false + DOMContentLoaded |
| 字体不生效 | Google Fonts 加载失败 | 检查 preconnect + 网络连接 |
| 图表无手绘效果 | look: 'handDrawn' 未设置或 Mermaid v10 | 确认 mermaid@11 + look 配置 |
| 打印时图表跨页 | page-break-inside 未设置 | 检查 @media print CSS |

---

## 4. 评审输出格式

```
## 评审结果: [文件名]

### 总分: X/50 (X%)

| 维度 | 分数 | 说明 |
|------|------|------|
| 哲学一致性 | /10 | |
| 视觉层级 | /10 | |
| 细节执行 | /10 | |
| 功能性 | /10 | |
| 创新性 | /10 | |

### Keep（做得好的）
- ...

### Fix（需要修复的）
- ⚠️ [致命] ...
- ⚡ [重要] ...
- 💡 [优化] ...

### Quick Wins（5 分钟能修的前 3 件事）
1. ...
2. ...
3. ...
```

---

## 异常处理表

| 触发条件 | 一线修复 | 仍失败兜底 |
|----------|----------|------------|
| 用户无架构信息 | 先填 4+1 骨架 placeholder，标注 `<!-- 等用户提供真实数据 -->` | 交付时列出所有 placeholder 位置，要求用户逐个补充 |
| 不确定某视图内容 | 留 `<!-- 等确认 -->` placeholder，继续其他 section | 交付时明确标注"本节待确认"，不猜测 |
| 用户描述矛盾 | 指出矛盾，让用户选一个方向 | 暂停该 section，先完成无歧义部分，矛盾处留 placeholder |
| Mermaid 渲染失败 | 按陷阱 #5：console.log → F12 Console → 定位 "Parse error on line N" | 换用更简单的图表类型；仍失败则删除该图，留文字说明 |
| classDiagram + handDrawn 报 Syntax error | 按陷阱 #1 转换表改用 flowchart 节点标签 | 仍失败则简化关系标签，移除泛型 `~T~` / 注解 `<<>>` 语法 |
| Google Fonts 加载失败 | 自动降级到系统字体（PingFang SC / Noto Sans SC / Microsoft YaHei）；检查网络连接；确认 `<link href="...Noto+Sans+SC...">` 存在 | 若 3 个 fallback 字体全部缺字（Linux 无 Noto 也无 MS YaHei），提示用户在系统安装 Noto Sans CJK SC 字体包 |
| Playwright 不可用 | 退化为手动浏览器验证（F12 Console 检查） | 交付时标注"未自动验证"，要求用户手动确认 |
