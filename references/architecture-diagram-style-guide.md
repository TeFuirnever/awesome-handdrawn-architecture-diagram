# 架构图 HTML 设计风格参考

> 本文档记录 `architecture-diagram-v2.html` (手绘风) 的设计决策，供后续项目内架构图复用。

---

## 1. 技术选型

| 维度           | 选择                                | 理由                                            |
| ------------ | --------------------------------- | --------------------------------------------- |
| 图表引擎         | Mermaid.js **v11** (CDN)          | v11+ 支持 `look: 'handDrawn'`；v10 不支持 `look` 属性 |
| 交付格式         | 单文件 HTML                          | 浏览器双击打开，无需 server                             |
| JS 依赖        | Mermaid CDN + Google Fonts (3 字体) | 手绘风格需手写字体                                     |
| CSS          | 内联 `<style>`                      | 零外部 CSS 请求                                    |
| Mermaid look | `look: 'handDrawn'`               | rough.js 渲染手绘风格                               |

### ⚠️ Mermaid 版本兼容性（踩坑记录）

| 版本        | `look` 属性 | handDrawn 支持的图表类型       | 注意事项                                                            |
| --------- | --------- | ----------------------- | --------------------------------------------------------------- |
| v10.x     | **不存在**   | 无                       | 设 `look: 'handDrawn'` 会导致 classDiagram 报 "Syntax error in text" |
| v11.0.0+  | ✅ 存在      | flowchart, stateDiagram | classDiagram 需 v11.x (PR #5880 合并后)                             |
| v11.14.0+ | ✅ 存在      | **全部图表类型**              | via svg2roughjs fallback (PR #7130)                             |

**根因记录 (2026-06-22)**：手绘版最初使用 `mermaid@10` + `look: 'handDrawn'`，classDiagram 报 "Syntax error in text"。经系统调试确认：`look` 属性在 Mermaid v10 中不存在（v11.0.0 才引入）。升级到 `mermaid@11` 后问题解决。

**classDiagram 语法注意事项**：

- ⚠️ **classDiagram + `look: 'handDrawn'` 版本依赖**：v11.14+ 原生支持（PR #5880），但不同 v11.x 版本表现可能不同——**交付前必须浏览器实测**。若仍报 "Syntax error in text" 则按转换表降级为 flowchart（见 SKILL.md 陷阱 #1 + 本文 §classDiagram 转换表）。
- `class IpcResult~T~` 泛型语法：v11 支持，但 v10 可能解析异常
- `+field: 'value' | 'value'` 联合类型：Mermaid 不支持单引号和管道符，用 `string` 代替
- `+field?: type` 可选标记：Mermaid 不支持 `?`，移除即可
- `string[]` 数组类型：Mermaid 解析器可能不接受 `[]`，用 `string` 代替
- `class: { defaultRenderer: 'dagre-class' }`：v11 不需要，已移除

---

## 2. 色彩系统

```
背景层:  #FDF6E3 (页面/暖纸) / #FFFDE7 (图表容器) / #FFF9C4 (notes 便签) / #FFF8E1 (figcaption)
文字层:  #3E2723 (正文/深棕) / #5D4037 (标题) / #8D6E63 (次要/铅笔灰)
边框层:  #BCAAA4 (默认/浅棕) / #FBC02D (便签边框/黄) / #8D6E63 (section 左 border accent)
强调色:  #8D6E63 (链接/accent) / #5D4037 (表头底色)
```

原则：**暖色系贯穿全场**——纸+铅笔的视觉隐喻。不做多色聚类。

---

## 3. 字体

```css
display font:  'Caveat', 'PingFang SC', 'Noto Sans SC', 'Microsoft YaHei', cursive;     /* 标题/figcaption/th/caption */
body font:     'Patrick Hand', 'Kalam', 'PingFang SC', 'Noto Sans SC', 'Microsoft YaHei', sans-serif;  /* 正文/notes/footer/body */
code font:     'Consolas', 'Courier New', 'Noto Sans Mono SC', monospace;  /* ⚠️ Kalam 不是 monospace，模板实际用 Consolas */
```

Google Fonts 加载 4 个字体族（Caveat + Patrick Hand + Kalam + **Noto Sans SC**）。fallback 链覆盖所有平台：`PingFang SC` (macOS) → `Noto Sans SC` (web font) → `Microsoft YaHei` (Windows)。Linux/VM/精简 Windows 通过 Noto Sans SC web font 兜底。

---

## 4. 排版尺度

| 用途         | 大小   | 字重  | 字体                                       |
| ---------- | ---- | --- | ---------------------------------------- |
| 页面标题 h1    | 36px | 700 | Caveat, `rotate(-0.5deg)`                |
| 章节标题 h2    | 28px | 700 | Caveat, `border-left: 4px solid #8D6E63` |
| 子标题 h3     | 22px | 600 | Caveat                                   |
| 正文 p       | 16px | 400 | Patrick Hand                             |
| 注释 notes   | 15px | 400 | Patrick Hand, 便签样式 `rotate(-0.2deg)`     |
| figcaption | 18px | 600 | Caveat                                   |
| 表头 th      | 16px | 600 | Caveat                                   |
| 表格 td      | 15px | 400 | Patrick Hand                             |
| footer     | 14px | 400 | Patrick Hand                             |

---

## 5. 布局

```
┌─────────────────────────────────────┐
│  <main class="page">  max-width: 1200px, padding: 48px 40px 80px
│
│  <header class="page-header">  border-bottom: 3px dashed #BCAAA4
│    h1 (Caveat 36px, rotate -0.5deg) + subtitle
│  </header>
│
│  <nav class="toc">  background: #FFF9C4, border: 2px dashed #FBC02D, rotate(0.3deg)
│    h2 "目录" (Caveat) + ul (flex-wrap, wavy underline links)
│  </nav>
│
│  <section class="section">  margin-bottom: 56px, scroll-margin-top: 20px
│    <h2> + <p> + <figure> + <div class="notes">
│  </section>
│  ... (重复 7 个 section)
│
│  <footer class="page-footer">  border-top: 3px dashed #BCAAA4
│  </footer>
│
└─────────────────────────────────────┘
```

---

## 6. 语义 HTML 结构

```html
<main class="page">
  <header class="page-header"> ... </header>
  <nav class="toc" aria-label="目录导航"> ... </nav>
  <section class="section" id="secN" aria-labelledby="secN-title">
    <h2 id="secN-title"> ... </h2>
    <p> ... </p>
    <figure class="diagram">
      <figcaption>Figure N: ...</figcaption>
      <div class="mermaid"> ... </div>
    </figure>
    <div class="notes"> ... </div>
  </section>
  ...
  <table>
    <caption>Table N: ...</caption>
    <thead><tr><th scope="col">...</th></tr></thead>
    <tbody> ... </tbody>
  </table>
  <footer class="page-footer"> ... </footer>
</main>
```

---

## 7. Mermaid 配置

```javascript
// CDN: https://cdn.jsdelivr.net/npm/mermaid@11.14/dist/mermaid.min.js (crossorigin="anonymous")
mermaid.initialize({
  startOnLoad: false,  // 用显式 mermaid.run() 代替，更健壮
  theme: 'base',
  look: 'handDrawn',  // ⚠️ 需要 Mermaid v11+，v10 不支持此属性
  handDrawnSeed: 42,  // 固定种子，确保可复现渲染（默认 0 = 随机）
  themeVariables: {
    primaryColor: '#FFF8E1',
    primaryTextColor: '#3E2723',
    primaryBorderColor: '#795548',
    lineColor: '#8D6E63',
    secondaryColor: '#FFFDE7',
    tertiaryColor: '#FDF6E3',
    fontFamily: '"Patrick Hand", "Kalam", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif',
    fontSize: '15px'
  },
  flowchart: { curve: 'basis', padding: 20 },
  sequence: { actorMargin: 50, boxMargin: 10 }
  // 注意：v11 不需要 class: { defaultRenderer: 'dagre-class' }
});
document.addEventListener('DOMContentLoaded', function() { mermaid.run(); });
```

### 配置要点

| 配置项                     | 值             | 说明                                                    |
| ----------------------- | ------------- | ----------------------------------------------------- |
| `startOnLoad`           | `false`       | 用显式 `mermaid.run()` 代替，避免动态嵌入场景下过早/过晚触发               |
| `look`                  | `'handDrawn'` | **需要 Mermaid v11+**；v10 中此属性不存在，设了会导致 classDiagram 报错 |
| `theme`                 | `'base'`      | 最干净的主题，配合 themeVariables 控制配色                         |
| `class.defaultRenderer` | 不设            | v11 移除了 `dagre-class` 选项，使用默认渲染器                      |

---

## 8. 图表容器样式

```css
figure.diagram {
  margin: 16px 0;
  background: #FFFDE7;
  border: 2px dashed #BCAAA4;
  border-radius: 6px 4px 5px 7px;  /* 不规则圆角模拟手绘 */
  overflow: hidden;
}
figure.diagram figcaption {
  font-family: 'Caveat', cursive;
  font-size: 18px; font-weight: 600; color: #5D4037;
  padding: 8px 16px; background: #FFF8E1;
  border-bottom: 2px dashed #BCAAA4;
}
figure.diagram .mermaid {
  padding: 24px; text-align: center; overflow-x: auto;
}
```

figcaption 在图表上方，暖底 + 虚线下边框分隔。`border-radius` 用不规则值模拟手绘 imperfect 感。

---

## 9. 便签 (notes) 样式

```css
.section .notes {
  font-family: 'Patrick Hand', sans-serif;
  font-size: 15px; color: #5D4037;
  margin-top: 12px;
  padding: 12px 18px;
  background: #FFF9C4;           /* 黄色便签 */
  border: 2px dashed #FBC02D;    /* 虚线黄边框 */
  border-radius: 4px 6px 3px 5px; /* 不规则圆角 */
  transform: rotate(-0.2deg);     /* 微旋转 */
}
```

便签 = 手绘笔记的标准隐喻。黄色底 + 虚线边框 + 微旋转 = 便签纸贴在笔记本上的效果。

---

## 10. 响应式

```css
@media (max-width: 768px) {
  .page { padding: 24px 16px 48px; }
  .page-header h1 { font-size: 28px; }
  .section h2 { font-size: 22px; }
  .toc ul { flex-direction: column; gap: 4px; }
  figure.diagram .mermaid { padding: 12px; }
  table { font-size: 13px; }
  th, td { padding: 6px 10px; }
}
```

768px 断点：缩小 padding/字号，TOC 纵向排列，图表 padding 减半。

---

## 11. 打印

```css
@media print {
  body { background: #fff; color: #000; font-size: 10pt; }
  .page { max-width: none; padding: 0; }
  .toc { display: none; }
  .section { page-break-inside: avoid; margin-bottom: 24px; }
  figure.diagram { border: 1px solid #999; page-break-inside: avoid; }
  figure.diagram figcaption { background: #f0f0f0; }
  .section .notes { background: #f5f5f5; }
  th { background: #333; }
  a[href]::after { content: " (" attr(href) ")"; font-size: 9pt; color: #666; }
  a[href^="#"]::after { content: none; }  /* 排除锚点链接 */
}
```

打印时：隐藏 TOC，白底黑字，section/figure 不跨页，链接显示 URL（但排除 `#` 锚点）。

---

> **注**：反 AI slop 检查清单的权威版本在 SKILL.md §反 AI slop（生成时规则）和 `design-review.md` §2（评审时清单）。

## 13. 可访问性

| WCAG 条款                    | 实现                                                      |
| -------------------------- | ------------------------------------------------------- |
| 1.3.1 Info & Relationships | `<figure>`/`<figcaption>`/`<caption>`/`scope="col"`     |
| 1.4.3 Contrast (Minimum)   | 正文 `#3E2723`/`#5D4037` on `#FDF6E3` = 8.6:1–12.8:1 ≥ 4.5:1；副标题 accent `#6D4C41` on `#FDF6E3` = 7.05:1 ≥ 4.5:1；`#8D6E63` 仅用于非文本（边框/线条，4.29:1 ≥ 3:1 WCAG 1.4.11） |
| 2.4.1 Bypass Blocks        | `<nav>` TOC 提供跳转                                        |
| 2.4.7 Focus Visible        | `.toc a:focus-visible { outline: 2px dashed #3E2723; }` |
| 2.4.6 Headings and Labels  | `<h1>`→`<h2>`→`<h3>` 层级正确；`aria-labelledby` 关联          |
| 1.4.10 Reflow              | `@media (max-width: 768px)` 响应式                         |
| 1.4.4 Resize Text          | px 单位，200% 缩放在 1200px max-width 内可用                     |

---

> **§14 复用模板已删除**：`template.html` 是 SSOT，直接复制即可，无需在文档中重复 HTML 骨架。

## 15. 设计决策记录

| 决策     | 选择                                       | 拒绝的替代                                      | 理由                                         |
| ------ | ---------------------------------------- | ------------------------------------------ | ------------------------------------------ |
| 图表引擎   | Mermaid.js **v11**                       | 手写 CSS div / SVG / Mermaid v10             | v11 支持 `look: 'handDrawn'`；v10 无 `look` 属性 |
| 主题     | `theme: 'base'`                          | `theme: 'default'` / `'dark'` / `'forest'` | base 最干净，自定义 themeVariables 控制力最强          |
| 渲染初始化  | `startOnLoad: false` + `mermaid.run()`   | `startOnLoad: true`                        | 显式调用更健壮，避免动态嵌入场景过早/过晚触发                    |
| 字体     | Google Fonts (Caveat/Patrick Hand/Kalam) | 系统字体                                       | 手绘风格需要手写字体；有 fallback 链                    |
| 色彩     | 暖纸棕黄 (#FDF6E3 + #8D6E63)                 | 冷色系 / Slate                                | 手绘风格 = 纸+铅笔，暖色更贴切                          |
| look   | `'handDrawn'` (Mermaid v11+)             | classic + CSS 模拟                           | rough.js 真手绘渲染 > CSS 虚线边框模拟                |
| 布局     | 线性单栏                                     | Grid 卡片 / Dashboard                        | 文档流阅读，不是仪表盘                                |
| 图表容器   | `<figure>` + `<figcaption>`              | 裸 `<div class="mermaid">`                  | 语义 HTML + 图表编号 + 打印时 page-break 控制         |
| 导航     | TOC `<nav>`                              | 无 / 侧边栏 sticky                             | 长文档需要跳转；侧边栏在窄屏不友好                          |
| CDN 安全 | `crossorigin="anonymous"` + 版本锁定         | 裸 CDN 引用                                   | 防止 CDN 篡改；版本锁定保证可复现                        |
| 打印锚点   | `a[href^="#"]::after { content: none; }` | 默认追加 href                                  | 避免打印时 `(#sec1)` 冗余文本                       |

### 踩坑时间线

| 日期         | 问题                                                              | 根因                                                               | 修复                                                  |
| ---------- | --------------------------------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------- |
| 2026-06-22 | classDiagram 报 "Syntax error in text"                           | `look: 'handDrawn'` 在 Mermaid v10 中不存在（v11.0.0 才引入）              | 升级 CDN 到 `mermaid@11`                               |
| 2026-06-22 | `%%{init: {look: 'classic'}}%%` 无效                              | v10 中 `look` 属性不存在，directive 设了也没用                               | 移除 directive，升级到 v11                                |
| 2026-06-22 | classDiagram 泛型 `IpcResult~T~` 解析异常                             | Mermaid 对 `~T~` 语法支持不稳定                                          | 移除泛型标记，用 `class IpcResult`                          |
| 2026-06-22 | classDiagram 联合类型 `'parallel' \| 'sequential'` 报错               | Mermaid 不支持单引号和管道符                                               | 简化为 `string`                                        |
| 2026-06-22 | `startOnLoad: true` 在动态嵌入时脆弱                                    | DOMContentLoaded 时机不可控                                           | 改用 `startOnLoad: false` + `mermaid.run()`           |
| 2026-06-22 | classDiagram + `look: 'handDrawn'` 报 "Syntax error" | v11.14 前 classDiagram + handDrawn 不兼容；v11.14+ 原生支持 (PR #5880) 但需浏览器实测 | 升级到 `mermaid@11.14+`；若仍报错则按转换表降级 flowchart（见 §classDiagram 转换表） |
| 2026-06-22 | flowchart 边标签 `: label` 报 "got COLON"                           | classDiagram 用 `: label`，flowchart 用 `\|label\|`                 | 改为 `-->\|label\|` 语法                                |
| 2026-06-22 | 节点标签内 `<<enumeration>>` 报 "got TAGSTART"                        | flowchart 解析器将 `<<` 当作 HTML 标签开始                                 | 改为 `(enum)` 避免尖括号                                   |

### 调试方法论反思

这个问题花了 5 轮修复才解决。以下是每轮失败的原因和教训：

| 轮次  | 尝试                                | 为什么失败                                                      | 教训                                         |
| --- | --------------------------------- | ---------------------------------------------------------- | ------------------------------------------ |
| 1   | 移除 `~T~` 泛型                       | 猜测语法问题，没有实际验证                                              | ❌ 不验证就修复 = 瞎猜                              |
| 2   | 移除引号/管道符/`?`                      | 继续猜，仍然没有浏览器验证                                              | ❌ 同一个错误模式重复                                |
| 3   | 加 `%%{init: {look: 'classic'}}%%` | 猜 Mermaid directive 能覆盖 look                               | ❌ 不查文档就猜 API 行为                            |
| 4   | 升级到 v11 + 恢复 handDrawn            | 找到了根因（v10 无 look 属性），但 v11 classDiagram + handDrawn 仍有 bug | ⚠️ 根因正确但不完整——只解决了版本问题，没解决 classDiagram 兼容性 |
| 5   | 转为 flowchart                      | 方向正确，但用了 classDiagram 的 `: label` 和 `<<>>` 语法              | ⚠️ 语法混用——两种图表类型的语法不互通                      |

**核心教训**：

1. **不能只靠文本匹配验证**——用 bash grep 检查"有 flowchart 语法"就宣布 PASS，但 Mermaid 渲染实际失败。文本存在 ≠ 功能正确。

2. **Playwright SVG 检查也有盲区**——`querySelector('svg')` 返回 true 不代表渲染成功。Mermaid 错误时也会生成包含错误文本的 SVG。必须同时检查 console error。

3. **加 console.log 让用户看是最快定位法**——在 `mermaid.run().then().catch()` 中加日志，用户贴出 Console 输出后，瞬间定位到 `: label`（COLON 错误）和 `<<>>`（TAGSTART 错误）两个问题。之前的 5 轮盲猜加起来不如这一步。

4. **`mermaid.parse()` ≠ `mermaid.run()`**——Node.js 里 `parse()` 全部通过，但浏览器里 `run()` 渲染失败。解析和渲染是两阶段，某些语法问题只在渲染时暴露。

5. **flowchart 和 classDiagram 语法不互通**——`A --> B : label`（classDiagram）vs `A -->|label| B`（flowchart）；`<<enumeration>>` 在 classDiagram 里是 stereotype 标记，在 flowchart 节点标签里会被当 HTML 标签解析。

**正确调试流程**（事后总结）：

```
1. 加 console.log 到 mermaid.run().then().catch()
2. 让用户打开浏览器 → F12 Console → Ctrl+Shift+R 硬刷新
3. 用户贴出 Console 错误输出
4. 根据精确错误信息（Parse error on line N: got X）定位语法
5. 修复 → 用 Playwright 验证（检查 SVG + console error）
6. 确认零 error 后交付
```

> **验证脚本**：使用 `scripts/verify-diagram.mjs`（已实现静态 17 项检查 + Playwright 动态验证 + 多视口截图），无需在此重复 Playwright 代码模板。

## classDiagram → flowchart 转换表

> 完整 UML 类关系映射。当 classDiagram + handDrawn 报错时（陷阱 #1），用此表将类图转为 flowchart 节点标签。

| classDiagram 语法 | flowchart 替代 | 语义说明 |
|---|---|---|
| `class Team { +id: string }` | `Team["Team<br/>+id: string"]` | 类名 + 属性放节点标签 |
| `Team "1" --> "0..10" Target : label` | `Team -->|"1 to 0..10 label"| Target` | 关联关系 + 多重性 |
| `Parent <|-- Child` | `Parent -->|extends| Child` | 继承（泛化） |
| `Whole *-- Part` | `Whole -->|composition| Part` | 组合（强拥有，部分不能独立存在） |
| `Container o-- Item` | `Container -->|aggregation| Item` | 聚合（弱拥有，部分可独立存在） |
| `Impl <|.. Interface` | `Impl -.->|implements| Interface` | 实现（接口实现，虚线箭头） |
| `Client ..> Service` | `Client -.->|depends on| Service` | 依赖（虚线箭头） |
| `<<enumeration>>` | `(enum)` | 枚举标记 |
| `<<interface>>` | `(interface)` | 接口标记 |
| `<<abstract>>` | `(abstract)` | 抽象类标记 |
| `class IpcResult~T~` | `IpcResult["IpcResult<br/>+data: T"]`（移除 `~T~`） | 泛型（flowchart 不支持 `~T~` 语法） |
| `+field: 'value' \| 'value'` | `+field: string` | 联合类型（Mermaid 不支持单引号和管道符） |
| `+field?: type` | `+field: type` | 可选标记（移除 `?`） |
| `string[]` | `string` | 数组类型（移除 `[]`） |

### 语义损失说明

classDiagram → flowchart 转换会丢失以下 UML 语义，交付时**必须告知用户**：
- **可见性标记**（`+` public / `-` private / `#` protected / `~` package）→ 只能在标签内文字标注
- **方法签名**（方法名 + 参数 + 返回类型）→ 只能放标签内，格式受限
- **静态/抽象成员标记**（`{static}` / `{abstract}`）→ 无 flowchart 等价，需文字说明
- **嵌套类**（`+innerClass` 缩进）→ 用 subgraph 模拟，但语义弱化

> 🔴 **交付时必须说明**：classDiagram → flowchart 是**降级方案**，不是等价替换。告知用户丢失了哪些 UML 语义，让用户决定是否接受。
