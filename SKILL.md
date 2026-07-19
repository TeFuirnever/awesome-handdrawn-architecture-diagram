---
name: handdrawn-architecture-diagram
description: Use when creating hand-drawn or sketch style architecture diagram HTML files with Mermaid — triggers include "手绘", "handDrawn", "sketch", "白板风格", "架构图 HTML", "classDiagram Syntax error", "architecture diagram template", or when needing 4+1 view model architecture visualization. Do NOT use for production web apps (→ frontend-design) or standard-style diagrams (→ references/architecture-overview.html).
---

# Hand-Drawn Architecture Diagram

## Overview

手绘风格架构图 HTML 模板。Mermaid.js v11 `look: 'handDrawn'` + Google 手写字体（Caveat / Patrick Hand / Kalam）+ 暖纸棕黄色系。单文件 HTML，浏览器双击打开。

**核心哲学**（Excalidraw 设计原则）：手绘 = 草稿信号。不完美的线条邀请讨论；精致的图假装最终性。思考工具非展示 artifact——像白板照片不像 Figma 导出。

> **事实验证优先**：涉及 Mermaid 版本/功能时先查 [官方文档](https://mermaid.js.org/) 或浏览器 Console 验证，不凭记忆断言。`look: 'handDrawn'` 需 v11+，v10 不支持。

## 速查导航

| 需求 | 跳转 |
|------|------|
| 单图快速出图 | 🔵 轻量路径（§模板与使用） |
| 4+1 全景架构图 | 完整路径 Phase 0→A→B→C |
| classDiagram 报错 | 陷阱 #1 + Debug Triage |
| 交付前检查 | §交付前检查清单 8 项 |

## When to Use

**触发**：创建架构图 HTML / 手绘风格 / 4+1 视图 / 架构可视化 / classDiagram Syntax error
**不适用**：生产级 Web App → frontend-design

### 默认决策

| 维度 | 默认（不问用户） | 替代（需用户明确请求） |
|------|----------------|---------------------|
| 风格 | 手绘 HTML | 正式风格用 `references/architecture-overview.html` |
| 图表类型 | flowchart | 时序图/状态图需用户明确请求 |
| 交付 | 单文件 HTML | 需 PNG 时用 `scripts/verify-diagram.mjs` 预渲染 |

## 设计原则

### 反 AI slop

**核心规则**：手绘 = 草稿信号 + 强制压缩。每个元素必须 earn its place。

| ❌ 避免 | ✅ 采用 |
|---------|--------|
| 紫色渐变 / 深蓝底 | 暖纸棕黄色系（→ Quick Reference）|
| Emoji 图标 / SVG 画人物 | 纯文字标签 / Mermaid 原生图形 |
| 均匀圆角卡片堆叠 | dashed 边框 + 不规则 border-radius |
| 编造数据装饰 | 真实架构数据或 `<!-- placeholder -->` |
| Inter / Roboto 系统字体 | Caveat / Patrick Hand 手写字体 |

**Cluster Detection Rule**（GPT 美学研究）：单一 AI tell 孤立出现可接受；**3+ 以下特征同时出现 = slop**，无论个体理由：①均匀 border-radius ②>2 色 ③纯居中布局 ④非信息编码装饰 ⑤完全等距间距 ⑥无衬线系统字体 ⑦渐变/光效。

**Color Budget**（60-30-10 规则适配）：单图 ≥70% 纸底（#FDF6E3），accent ≤10%，~20% 墨色（#3E2723）。超过 = busy。

> **判断边界**：「架构本身需要」是唯一合法破例理由——微服务图真需 3+ 色区分服务域时，多色是信息编码不是 slop。但「好看」不是合法理由。

### Junior Designer 模式

**先 show 假设再执行**：①复制 template.html → 替换标题 → 给骨架 ②用户确认后填 Mermaid ③做到一半再 show。理解错了早改比晚改便宜 100 倍。

### Placeholder > 烂实现

没数据就写 `<!-- 等用户提供真实数据 -->`，别编造。**诚实 placeholder 比拙劣的真实尝试好 10 倍。**

**架构模糊度解决层级**：①保留已确认事实 → ②保留结构逻辑（标 `<!-- 待确认 -->`）→ ③搜代码（grep import / find package.json）→ ④问用户 → ⑤诚实 placeholder → ⑥最后才用默认值（标 `<!-- ARCH-ASSUMPTION -->`）

**Banned Mermaid Placeholder Patterns**（full-output-enforcement，可 grep 验证）：
- `A[...]` 裸省略节点
- `B[待补充]` 无 `<!-- ARCH-ASSUMPTION -->` 标注
- 展示 3/5 subgraph 写"其余类似"
- sequenceDiagram 中间步骤用 `Note over A,B: ...` 跳过
- subgraph 只有 1 节点（不是真分组是占位）

### 品位锚点

| 维度 | 首选 | 避免 |
|------|------|------|
| 字体 | Caveat (display) + Patrick Hand (body) | Inter / Roboto / 系统字体 |
| 色彩 | 暖纸棕黄 + 单 accent | 多色聚类 |
| 密度 | 一图一问（7±2 元素/图） | 单图 20+ 节点 |
| 签名 | 不规则 border-radius + 微旋转（h1 -0.5° / TOC +0.3° / notes -0.2°） | 均匀圆角 + 完美对齐 |
| 系统 | 每元素 earn its place，空白用构图解决 | 编造内容填满 |

**handDrawn 可配置参数**（仅 2 项；roughness/hachureGap/fillWeight 硬编码不可配）：

| 参数 | 值 | 说明 |
|------|--------|------|
| `look` | `'handDrawn'` / `'classic'` / `'neo'`(v11.14+) | 渲染风格 |
| `handDrawnSeed` | `42`（固定） | 确保可复现渲染 |

### Medium Honesty（Brutalism 启发）

> 可见性铁律（核心哲学见 Overview）：

**可见结构 > 装饰修饰**：两个节点有关系就必须 subgraph 可见；边携带数据就必须标协议名；依赖可选就必须虚线。**不可见的结构 = 不诚实的结构。**

### 架构资产协议

**触发**：画已存在的真实系统（非假设性示例）时强制执行。

```
1. 问：有现有架构文档/ADR？有就先读
2. 搜代码：find package.json / 目录结构 / import 分析——提取真实模块名、依赖、IPC 通道
3. 固化：HTML 注释标 <!-- ARCH-FACT: 模块边界来自 package.json --> 或 <!-- ARCH-ASSUMPTION: A→B 未确认 -->
```

🛑 **架构资产自检**：真实系统要有真实模块名（非 "Service A"）、依赖（非 "uses"）、协议（非 "data"）。缺了停下补。

## Quick Reference

| 维度 | 选择 |
|------|------|
| 图表引擎 | Mermaid.js **v11.14+**（最新 v11.15.0；CDN pin `@11.15.0` for SRI stability, `crossorigin="anonymous"`） |
| 渲染 | `look: 'handDrawn'` + `handDrawnSeed: 42`（固定种子，确保可复现渲染）；`'neo'` 为 v11.14+ 第三风格 |
| 初始化 | `startOnLoad: false` + 显式 `mermaid.run()` |
| 字体 | Google Fonts: Caveat (display) + Patrick Hand (body) + Kalam (Mermaid 内) |
| 色彩 | #FDF6E3 (页面) / #3E2723 (正文, 12.8:1) / #6D4C41 (accent 文本, 7.05:1 WCAG AA) / #8D6E63 (非文本, 4.29:1 WCAG 1.4.11) |
| 交付 | 单文件 HTML |
| theme | `theme: 'base'`（自定义 themeVariables 控制力最强） |

> `template.html` 是 CSS/配置 SSOT。完整配置 → `references/architecture-diagram-style-guide.md` §Mermaid 配置。关键：`look: 'handDrawn'`（需 v11+）、`startOnLoad: false` + `mermaid.run()`。

**DIAGRAM-STYLE-LOCK**（Stitch 启发，agent-readable SSOT，生成前写入 HTML 注释，第一件事）：
```html
<!-- DIAGRAM-STYLE-LOCK
Palette: paper=#FDF6E3 ink=#3E2723 pencil=#8D6E63 accent=#6D4C41
Fonts: display=Caveat body=Patrick Hand mermaid=Kalam
Borders: dashed pencil-color irregular-radius
Shadows: none | Gradients: none
Max-colors: 2 (ink+accent) unless architecture requires domain-coloring
Node-limit: 7±2 per diagram
-->
```

## ⚠️ 已知陷阱

### 1. classDiagram + handDrawn 兼容性（版本依赖）

PR [#5880](https://github.com/mermaid-js/mermaid/pull/5880) 已修复：v11.14+ **原生支持** classDiagram + handDrawn。但不同 v11.x 版本表现可能不同——交付前**必须浏览器实测**。若仍报 "Syntax error in text" 则按转换表降级为 flowchart（完整表见 `references/architecture-diagram-style-guide.md` §classDiagram 转换表）。

> 🔴 **交付时必须说明**：classDiagram 降级 flowchart 会丢失 UML 可见性/方法签名/静态标记语义——让用户决定是否接受降级。

**速查转换**（完整 13 行转换表 → `references/architecture-diagram-style-guide.md` §classDiagram 转换表）：
- `class User { +id: string }` → `User["User<br/>+id: string"]`
- `Parent <|-- Child` → `Parent -->|extends| Child`
- `Whole *-- Part` → `Whole -->|composition| Part`
- `Impl <|.. Interface` → `Impl -.->|implements| Interface`

**Debug Triage（"Syntax error" 排查 4 步）**：
1. 确认 Mermaid 版本 ≥ v11.14（grep `mermaid@` in HTML）→ 低则升级
2. 检查保留字（`end`/`class`/`style` 作节点 ID？→ 加引号 `end["End"]` 或改别名）
2.5. 检查节点标签含 `@`/`/`/`:`/`&` 是否加双引号 → 不加则 `nodeID["label"]`（→ known-issues.md §4 Always Quote 规则；`@`→LINK_ID token Issue #6904）
3. 浏览器 F12 Console → 看 "Parse error on line N: got X" → 定位语法
4. 仍失败 → 按转换表降级 flowchart + 🔴 通知用户语义损失

深度排查 → `references/known-issues.md` §调试方法论

### 2. Mermaid v10 vs v11

v10 **不存在** `look` 属性；v11.0.0+ 引入。v11.14.0+ 新增 svg2roughjs fallback + `look: 'neo'`（PR #7501）。**必须用 `mermaid@11.15+`**。

### 3-7. → `references/known-issues.md`

| # | 陷阱 | 内联 TL;DR | 深度 |
|---|------|-----------|------|
| 3 | 图表类型兼容性 | flowchart/sequence/state ✅ 原生 handDrawn；classDiagram ✅ v11.14+；erDiagram/pie/gantt/mindmap ✅ PR#7130 fallback（间距可能有问题）；railroad/wardley ❌ | `known-issues.md` §3 |
| 4 | flowchart 语法限制 | 边标签用 `-->|label|` 非 `: label`；节点标签禁 `<<>>` `~T~` `?` `'val'|'val'`；`parse()` 通过 ≠ `run()` 渲染成功 | `known-issues.md` §4 |
| 5 | 调试方法论 | 加 console.log 到 `.then().catch()` → F12 Console → 硬刷新 → 按 "Parse error on line N" 定位 → 修复 → 移除 console.log | `known-issues.md` §5 |
| 6 | GitHub 渲染限制 | GitHub Mermaid 渲染器**不可靠支持** `look: handDrawn`；嵌入 README 用 `verify-diagram.mjs` 预渲染 PNG | `known-issues.md` §6 |
| 7 | CJK + WCAG 风险 | Caveat/Patrick Hand 无 CJK 字形→回退 PingFang SC；手写字体牺牲可读性（web.dev 警告）；无障碍敏感场景用 `look: 'classic'` | `known-issues.md` §7 |

## 🚫 禁止操作

| 🚫 禁止 | → 应做 |
|---------|--------|
| 编造架构数据填充图表 | `<!-- 等用户提供真实数据 -->` 占位 |
| `classDiagram` + `look: handDrawn` 不测就交付 | v11.14+ 原生支持（PR #5880）；仍需浏览器实测，报错则 flowchart 降级 |
| 用 Mermaid v10 | 必须用 `mermaid@11` CDN |
| 跳过 Phase 0 直接开画 | 先答四问 → 🔴 CHECKPOINT 确认 |
| 未通过渲染验证就交付 | F12 Console 零 `console.error` + SVG 正常渲染 |
| `#8D6E63` 用于正文文字（4.29:1 不达 WCAG AA 4.5:1） | 正文用 `#3E2723`/`#5D4037`/`#6D4C41`；`#8D6E63` 仅非文本（边框/线条） |
| 跳过 `accTitle`/`accDescr`（SVG 对屏幕阅读器不可见） | 每个 mermaid 块加 bare 指令 `accTitle: 标题` / `accDescr: 描述`（**不加 `%%`**） |
| 单图塞 20+ 节点（信息过载） | 拆分多图，每图 7±2 元素 |
| 替换真实模块名/协议为通用标签（架构信息丢失） | 保留真实名，不确定标 `<!-- ARCH-ASSUMPTION -->` |
| 所有视图用同一种图表类型（信息维度单一） | 至少 2 种 Mermaid 类型（flowchart + sequenceDiagram） |
| 仅用颜色编码信息（WCAG SC 1.4.1 Level A 违规） | 颜色 + 形状/图案/标签双重编码 |
| CDN 用 `@latest` 或不固定版本 | 固定 `@11.15.0`（checklist #1） |
| 跳过 `document.fonts.ready` 直接 `mermaid.run()` | 等 fonts.ready 或 2.5s 超时再渲染（防标签裁剪） |
| 节点 ID 用保留字 `end`/`class`/`style`/`subgraph`/`graph`/`click`（静默断图无报错） | 保留字作 ID 时加引号 `end["End"]` 或改别名（如 `endpoint`） |
| 节点标签含 `@`/`/`/`:`/`&` 不加双引号（Mermaid token 冲突 → "Syntax error in text"，Issue #6904/#7590） | 标签含非 `[A-Za-z0-9_\s-]` 字符必须 `nodeID["label"]` 双引号包裹（→ known-issues.md §4） |
| 用 `graph` 代替 `flowchart`（`graph` 已废弃） | 用 `flowchart`（Mermaid 官方推荐） |
| subgraph 嵌套 >3 层（性能差 + 可读性差） | 拆分为多个独立 flowchart |
| `<figure class="diagram" role="img">`（verify-diagram.mjs 精确正则不匹配 → 报 "figure.diagram 数量: 0"） | `<figure class="diagram">`（无额外属性；`<figcaption>` 已提供隐式 ARIA role） |

## 模板与使用

**模板**：复制 `template.html`（本 skill 目录下），替换占位符即可。`template.html` 是 CSS/配置的 SSOT。

### 路径判断

**方向顾问**（需求模糊时）：用户说"画个架构图"但没指定范围/受众/视图 → **不直接开画**。列 3 个差异化方向让用户选（不展开不生成）：①C4 层级（Context→Container→Component，技术受众）②4+1 全景（Kruchten 五视图，架构评审）③流程优先（用户旅程→系统流→数据流，干系人沟通）。选定后进完整路径。

| 请求特征 | 路径 | 流程 |
|---|---|---|
| 单图请求（"画流程图/架构图"、"画 X 关系图"；"类图"→classDiagram v11.14+ 支持，见陷阱 #1） | 🔵 轻量路径 | 复制模板 → 删多余 section → 填 1 个 figure → 验证 → 交付 |
| 多视图 / 4+1 / 架构评审 / 新人 onboarding / 不确定范围 | 完整路径 | Phase 0 四问 → A → B → C |
| 节点 > 9 | 升级完整路径 | Phase 0 确定拆分策略（按业务流程/部署边界）→ 每图 7±2 |

### Diagram Packs

| Pack | Sections | 适用场景 |
|------|----------|---------|
| 🔵 Quick | 3（系统上下文 + 关键流程 + 部署） | 快速沟通、10 分钟出图 |
| Standard | 5（+ 逻辑视图 + 场景） | 模块文档、技术评审 |
| Full 4+1 | 7（完整 template.html） | 架构评审、新人 onboarding |
| C4 Deep-Dive | 3（Context→Container→Component） | ⚠️ Code 层应自动生成非手绘（Simon Brown GOTO 2024）；Mermaid C4 语法已稳定 (v11.6+)，与 handDrawn 兼容性需实测 |

### Scope-Count-Lock + Cross-Check

**Scope-Count-Lock**：选定 Pack 后锁定 section 数。**生成前数 → 生成后验 → 缺一不交付**。Token 不足时完成当前 section 后发 `[PAUSED — X of Y complete. Send "continue" to resume]`，**不压缩剩余 section**。

**Cross-Check**（full-output-enforcement，交付前必做）：重读用户请求 → 数要求的视图/section 数 → 数 HTML 中 `<figure class="diagram">` 元素数 → 不匹配不交付。30 秒检查捕获最常见失败模式。

### 🔵 轻量路径（单图，1 个 figure）

1. **复制** `template.html` → 保留 sec1 的 figure，删除 sec2-7（含 section header + figure + notes + TOC 对应 `<li>` 条目）
2. **替换** 标题 + 填入 Mermaid 代码（`flowchart` / `sequenceDiagram` / `stateDiagram-v2` / `classDiagram`(v11.14+，需实测，见陷阱 #1)）
3. 🔴 **CHECKPOINT · 冒烟测试**：浏览器打开 → F12 Console → 确认零 `console.error` + SVG 渲染成功
4. 交付（按下方交付总结模板）

### 完整路径

**Phase 0 · 需求理解**（输入：用户需求 → 输出：明确的图表范围和内容来源）

0. **先答四问**（不确定就先复制 template.html → 替换标题 → 给用户看骨架，再确认）：
   - **叙事角色**：总览 / 模块深挖 / 新人 onboarding / 架构评审？
   - **目标受众**：开发者 / 管理层 / 外部干系人 / 新成员？
   - **视图范围**：全 5 视图（4+1）/ 仅 Logical + Scenarios / 自定义子集？
   - **内容来源**：已有架构文档 / 代码分析 / 访谈 / 从零开始？

   🔴 **CHECKPOINT · 需求确认**：四问答完 → 向用户复述理解（"我要画的是 X 视图，给 Y 受众看，数据来自 Z"）→ 用户确认后再进 Phase A。**理解错了早改比晚改便宜 100 倍——🛑 不要跳过此步直接开画。**

   > **无应答策略**：问题发出后若用户没回应 → 不要枯等。按 best judgment 补齐假设（标 `<!-- ASSUMPTION -->`），直接画骨架摆出来——用「看得见的架构图」代替继续追问。

   **Pre-Flight `<diagram_plan>`**（生成前验证）：四问答完后，在对话中输出一个 plan 块再开画：
   ```
   <diagram_plan>
   Pack: Standard (5 sections)
   Views: ①系统上下文(flowchart) ②逻辑视图(flowchart) ③进程视图(sequenceDiagram) ④开发视图(flowchart) ⑤场景(sequenceDiagram)
   Style-Lock: warmPaper / Caveat+PatrickHand / dashed-borders / no-shadow
   Anti-drift: 真实模块名 from package.json，协议 from IPC contracts
   </diagram_plan>
   ```
   用户确认 plan → 进 Phase A。plan 与最终交付不一致 = 需说明原因。

   **Structural Skeleton**（写 Mermaid 前先输出文本大纲）：
   ```
   System Context:
     Actors: User, Admin
     External: PaymentGateway, EmailService
     Internal: AuthService, OrderService
     Edges: User→AuthService, User→OrderService, OrderService→PaymentGateway
   ```
   强制先想结构再想语法，捕获遗漏节点/错误关系，减少 Mermaid 语法调试。

**Phase A · 准备**（输入：diagram_plan + 用户确认 → 输出：目标位置的 template.html 副本）：复制 `template.html` 到目标位置（如 `docs/[模块]/[名称].html`）→ 确认副本可浏览器打开

🔴 **CHECKPOINT · 模板验证**：运行 `node scripts/verify-diagram.mjs <copy>` — 确认 20/20 通过后再进 Phase B。未通过 = 模板损坏或版本不匹配，修复后再继续。

**Phase B · 定制**（输入：template.html 副本 + 真实架构数据 → 输出：填充后的 HTML）：替换 `[标题]`、`[副标题]`、各 section 的 Mermaid 代码和注释。图表类型：✅ `flowchart` / `sequenceDiagram` / `stateDiagram-v2` / `classDiagram`(v11.14+，需实测，见陷阱 #1)

**Phase C · 验证**（输入：填充后的 HTML → 输出：验证通过的 HTML）：
4. 🔴 **CHECKPOINT · 冒烟测试**：浏览器打开修改后的 HTML → F12 Console → 确认零 `console.error` + 逐个 `figure.diagram` 有 `<svg>`（N = figure 数量）。**未通过则不交付**——🛑 按 `references/known-issues.md` §调试方法论排查。也可用 `node scripts/verify-diagram.mjs <html>` 自动验证。
5. 🔴 **CHECKPOINT · 渲染验证**：逐个 `figure.diagram` 检查是否有 `<svg>`（不是错误文本）；Mermaid handDrawn 风格是否正确渲染

> 交付前自审（完整路径必须；轻量路径可选）：按 `references/design-review.md` 五维度评审（哲学一致性 / 视觉层级 / 细节执行 / 功能性 / 创新性）+ 反 AI slop 检查清单

### Redesign Path（更新已有架构图时）

**触发**：用户说"更新/改进这个架构图"（非新建）

1. **Audit**：读现有 HTML。列 section 数、节点数、图表类型。识别准确 vs 过时
2. **Preserve**：显式标注哪些工作良好（好的层级、正确关系、清晰标签）——**保留不动**
   🔴 **CHECKPOINT · 变更范围确认**：向用户展示 Audit + Preserve + Fix 计划，确认后再执行。不确认不开改。
3. **Fix**：只改错误/缺失的。**不"改进"相邻元素**（Surgical Changes 原则——每行改动可追溯到用户请求）
4. **Verify no regressions**：重跑交付前检查清单。确认未破坏原本正确的内容

### 异常处理

完整异常处理表（触发条件 / 一线修复 / 仍失败兜底，7 场景）见 `references/design-review.md` §异常处理表。

### 🔴 交付前检查清单（MUST PASS — 逐项验证，未通过不交付）

> 来自实际产出 gap 分析。template 可能滞后于 SKILL.md 规则，此清单确保显式验证。

| # | 检查项 | 验证方法 |
|---|--------|---------|
| 1 | Mermaid CDN = `@11.15.0`（精确 pin）+ SRI `integrity=` 存在 | grep `mermaid@11.15.0` + grep `integrity=` |
| 2 | `handDrawnSeed: 42` 存在于 `mermaid.initialize()` | grep `handDrawnSeed` |
| 3 | 零 `#8D6E63` 用于文本（grep CSS `color: #8D6E63`——**不能出现在文本样式中**） | grep `color: #8D6E63` in `<style>` |
| 4 | 每个 mermaid 块有 `accTitle:` 和 `accDescr:`（bare 指令，不加 `%%`） | grep `accTitle` count == figure count |
| 5 | `console.log` 已移除；`mermaid.run()` 有 `.catch()` 错误降级（DOM 可见，非 console 调试） | grep `console.log`（应无）; grep `.catch`（应有） |
| 6 | CJK 字体链完整 | 验证所有 `font-family` 声明均包含 `'Noto Sans SC'`（在 PingFang/YaHei 之间）；Mermaid fontFamily 使用正确名称 `Noto Sans SC`（非桌面字体 `Noto Sans CJK SC`）；Google Fonts `<link>` 含 `family=Noto+Sans+SC` |
| 7 | 打印样式含 `a[href^="#"]::after { content: none; }` | grep `content: none` in `@media print` |
| 8 | **Squint Test**（frontend taste）：浏览器缩到 50% 缩放——能区分各 section 层级吗？全一样 = 层级失败 | 手动缩放检查 |
| 9 | `<figure>` 标签无 `role="img"` 等额外属性（verify-diagram.mjs 精确正则 `/<figure class="diagram">/g` 不匹配额外属性 → 报 "figure.diagram 数量: 0"） | grep `<figure class="diagram" role="img">`（应返回 0 匹配） |
| 10 | mermaid 块内节点/边标签含 `@`/`/`/`:`/`&` 必须 `["..."]` 引号包裹（否则 token 冲突 → "Syntax error in text"） | `node scripts/verify-diagram.mjs` 静态检查自动扫描；或手动 grep mermaid 源码中 `[标识符]` 内含特殊字符且不以 `"` 开头 |
| 11 | CJK web font 真实加载 | 浏览器 DevTools Network 面板确认 `Noto+Sans+SC.woff2` 请求成功 200；或在 Console 运行 `document.fonts.check('16px "Noto Sans SC"')` 应返回 `true`（若返回 `false` 说明 Google Fonts 加载失败） |

🔴 **CHECKPOINT · 交付前**：逐项验证 → 全部 ✅ 才交付。任一 ❌ → 修复后重新验证。也可用 `node scripts/verify-diagram.mjs <html>` 自动验证部分检查项。

### Tweaks 变体系统

template.html 内置 Tweaks 面板（`?tweaks=true` 启用）。离散选项：

| 参数 | 选项 | 说明 |
|------|------|------|
| style | handDrawn / classic | classic 移除 handDrawnSeed，用于无障碍/CJK |
| density | compact / comfortable / spacious | 控制 Mermaid padding 和 fontSize |
| colorScheme | warmPaper / blueprint / whiteboard | 切换 CSS custom properties（见 `references/style-catalog.md`） |

> 跨参数联动：classic → 移除 handDrawnSeed；blueprint → 强制 LR 布局。详见 template.html `#tweaks-panel`。

### 交付总结

交付时**极简**：只说 caveats + next steps。

```
✅ 架构图已完成（N 个图表），手绘风格。

注意：
- 第 X 节的数据是 placeholder，等你提供真实架构信息我替换
- 图表类型用的 flowchart

下一步：浏览器打开看一遍，有问题告诉我哪节哪处。
```

不罗列图表内容，不重复技术。

## 速查示例

| 请求 | 路径 |
|------|------|
| "登录流程图" | 🔵 轻量：复制模板 → 填 flowchart → 🔴 冒烟测试 → 交付 |
| "4+1 架构图" | 完整：Phase 0 四问 → 🔴 确认 → A/B/C → 🔴 验证 → 交付 |

**Prompt Fragments**（可直接复用的 Mermaid 代码）：

微服务 flowchart：
```
flowchart LR
  User["用户"] -->|HTTP| Gateway["API 网关"]
  Gateway --> Auth["认证服务"]
  Gateway --> SvcA["订单服务"]
  Gateway --> SvcB["商品服务"]
  SvcA -->|读写| DB[("数据库")]
  SvcB -->|读写| DB
```

认证时序图：
```
sequenceDiagram
  actor U as 用户
  participant G as 网关
  participant A as 认证
  U->>G: POST /login
  G->>A: 验证凭证
  A-->>G: JWT Token
  G-->>U: 200 OK + Token
```

## 4+1 视图模型

> 详见 `references/4plus1-view-model.md` — 完整方法论（Kruchten 五视图、C4 映射、Mermaid 图表对照、15 条反模式、自检清单）。

template.html 已按 4+1 结构组织 7 个 section。

| Section | 回答什么问题 | Mermaid 类型 | 关键内容 |
|---------|-------------|-------------|---------|
| ① 系统上下文 (C4 L1) | 系统与外部的关系 | flowchart | 外部 actors、系统边界、关键依赖 |
| ② 逻辑视图 | 核心领域模型 | flowchart（见陷阱 #1） | 领域对象、关系、关键属性 |
| ③ 进程视图 | 运行时行为 | sequenceDiagram + stateDiagram-v2 | 进程交互、状态转换、并发 |
| ④ 开发视图 | 代码组织 | flowchart (subgraph) | 模块/包/层、依赖关系 |
| ⑤ 物理视图 | 部署拓扑 | flowchart | 节点、网络、部署单元 |
| ⑥ 场景 | 关键用例 | sequenceDiagram / `journey` | 用例×3，覆盖核心路径 |
| ⑦ 覆盖矩阵 | 交叉验证 | table | 用例×视图矩阵，确保无遗漏 |

**核心规则**（完整版 → `references/4plus1-view-model.md` §6-7）：7±2 元素/图 · 边标签标意图 · 必须有图例 · 空视图不静默省略（合并到最接近视图并在覆盖矩阵注明）

## References 路由表

| 任务 | 读 |
|------|-----|
| 4+1 架构图方法论（Kruchten 五视图、C4、15 反模式） | `references/4plus1-view-model.md` |
| 设计评审 / 异常处理表 / 场景权重 / 快速检查 | `references/design-review.md` |
| Mermaid 配置 / classDiagram 转换 / 踩坑时间线 / WCAG | `references/architecture-diagram-style-guide.md` |
| **风格目录（5 种架构图风格 DNA + 温度系统）** | `references/style-catalog.md` |
| **陷阱 3-7 细节（兼容性矩阵 / 语法限制 / 调试 / GitHub / CJK）** | `references/known-issues.md` |
| 自动验证（静态 20 项 + Playwright + 多视口） | `node scripts/verify-diagram.mjs <html> [--viewports]` |
| 参考实现（手绘风 4+1） | `references/architecture-diagram-v2.html` |
| 参考实现（SampleApp 4+1 手绘风） | `references/architecture-overview.html` |
| HTML 模板（CSS/配置 SSOT + Tweaks 面板） | `template.html`（`?tweaks=true` 启用） |

> 参考文件最后验证：2026-06-23（Mermaid v11.15.0 / PR #5880 / PR #7130 / WCAG 2.2）
