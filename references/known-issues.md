# Known Issues (Traps 3-7)

> 从 SKILL.md 移出。陷阱 #1 (classDiagram + handDrawn) 和 #2 (v10 vs v11) 在 SKILL.md 内联——它们是高频问题。本文档收录中低频陷阱细节。

## 3. 图表类型兼容性矩阵

| 类型 | handDrawn | 备注 |
|------|-----------|------|
| `flowchart` | ✅ 已验证 | 首选 |
| `sequenceDiagram` | ✅ 已验证 | |
| `stateDiagram-v2` | ✅ 已验证 | |
| `classDiagram` | ⚠️ 版本依赖 | 多数 v11.x 报错（见 SKILL.md 陷阱 #1）；必须浏览器实测 |
| `erDiagram` / `pie` / `gantt` / `mindmap` / `timeline` / `gitGraph` / `c4` / `sankey` | ⚠️ 无原生支持 | PR [#7130](https://github.com/mermaid-js/mermaid/pull/7130) svg2roughjs fallback 开发中；遇错先查 Console |
| `railroad` / `requirementDiagram` / `wardley` | ❌ 不支持 | handDrawn 不支持 Railroad 和 Wardley Maps |

> **`look: handDrawn` 限制**（Mermaid 官方 + [PR #7130](https://github.com/mermaid-js/mermaid/pull/7130)）：handDrawn 原生支持 flowchart / sequence / state（rough.js 直接集成渲染器）；classDiagram / erDiagram / pie / gantt / mindmap / timeline / gitGraph / c4 / sankey 等需 svg2roughjs fallback（PR #7130 开发中）；Railroad / Wardley Maps 完全不支持。

> **svg2roughjs fallback 质量风险**：fallback 先渲染经典 SVG 再用 rough.js 转换，布局按经典风格计算——rough.js 笔触可能超出经典边界，导致间距问题。交付前必须浏览器实测。

### sequenceDiagram 要点

- participants ≤ 6；超过按场景拆分多张时序图
- `->>` 同步实线 / `-->>` 异步虚线 / `--x` 失败
- `alt/else` = if 分支；`loop` = 循环；`opt` = 可选；`par` = 并行
- `participant A as "显示名"` 用别名设中文标签

## 4. flowchart 语法限制

- 边标签用 `-->|label|`，**不是** `--> : label`
- `mermaid.parse()` 通过 ≠ `mermaid.run()` 渲染成功
- 布局方向：时序/流程 → `LR`；层次/分层 → `TD`；节点 > 5 优先 `LR` 防过窄
- subgraph 命名用中英（如 `subgraph fe[前端层]`），嵌套 ≤ 3 层，每 subgraph ≤ 5 节点
- 边标签说明数据/意图（如 `-->|JWT Token|`），避免泛泛的 "uses"/"calls"
- **无障碍**：每个 mermaid 代码块内加 `accTitle: 图表标题` 和 `accDescr: 图表描述`（bare 指令，**不加 `%%` 前缀**——`%%` 是注释标记会被忽略），Mermaid 会生成 SVG `<title>`/`<desc>` 供屏幕阅读器

### Always Quote 规则（v11.15 实证，2026-06-23）

**铁律**：节点/边/subgraph 标签含 `[A-Za-z0-9_\s-]` 以外字符时，**必须**用双引号包裹 `nodeID["label"]`。否则 Mermaid JISON 解析器将特殊字符误认为 token → "Syntax error in text"。

**实证来源**：`overall-technical-architecture.html` Figure 8 `auditSvc[@matrix/electron-services<br/>startAuditServer]` 未加引号 → "Syntax error in text"。加引号后 13/13 figure 渲染通过。

| 字符 | token 名 | GitHub Issue | 症状 | 修复 |
|------|---------|-------------|------|------|
| `@` | LINK_ID | [#6904](https://github.com/mermaid-js/mermaid/issues/6904) | "Syntax error in text" | `id["@scope/pkg"]` |
| `:` | COLON | — | 解析为指令分隔符 | `id["step: init"]` |
| `&` | AMP | [#7590](https://github.com/mermaid-js/mermaid/issues/7590) | "Syntax error in text" | `id["A & B"]` |
| `/` | — | — | 误解析为路径/分隔 | `id["path/to/file"]` |
| `()` `[]` `{}` | 形状分隔符 | — | 节点形状错乱 | `id["f(x)"]` |
| `<br/>` | — | — | 单独使用通常 OK，但与上述字符组合时不加引号必崩 | `id["line1<br/>line2"]` |
| `<<>>` `~T~` `?` | — | — | 泛型/可选标记不支持 | 移除或改写 |
| `'val'\|'val'` | — | — | 单引号+管道符不支持 | 用 `string` |

**速查**：
- ✅ `acpxSvc["acpx/dispatcher.ts"]`
- ✅ `auditSvc["@matrix/electron-services<br/>startAuditServer"]`
- ✅ `rpc["gateway:rpc<br/>chat.send"]`
- ❌ `acpxSvc[acpx/dispatcher.ts]` — `/` 未引用
- ❌ `auditSvc[@matrix/electron-services<br/>startAuditServer]` — `@`/`/` 未引用

**subgraph 标签同理**：`subgraph main["Electron Main Process"]`（含空格必加引号）；CJK 标题推荐 `subgraph infra["基础设施"]`。

## 5. 调试方法论

```
1. 加 console.log 到 mermaid.run().then().catch()
2. 浏览器 → F12 Console → 硬刷新
3. 根据 "Parse error on line N: got X" 定位语法
4. 修复 → 验证零 console.error
5. 交付前移除所有 console.log/console.error（见 SKILL.md 交付前检查清单）
```

## 6. GitHub 渲染限制

GitHub 的 Mermaid 渲染器**不可靠支持** `look: handDrawn`。若需嵌入 GitHub README，用 `scripts/verify-diagram.mjs` 或 Playwright 预渲染为 PNG 再嵌入。本 skill 产出的单文件 HTML（浏览器打开）不受此限制。

## 8. Template/Verifier figure 标签不匹配（2026-06-23 发现）

**症状**：`verify-diagram.mjs` 报 `figure.diagram 数量: 0 个图表容器`，但 HTML 中明明有 `<figure>` 标签。

**根因**：`verify-diagram.mjs` line 65 用精确正则 `/<figure class="diagram">/g` 匹配，**不接受额外属性**（如 `role="img"`）。旧版 `template.html` 用 `<figure class="diagram" role="img">`——template 自身不通过 verifier。

**影响**：10/10 新 agent 首次验证失败，浪费 fix-edit-retry 循环（2026-06-23 实测：17 个 HTML 全部需手动移除 `role="img"`）。

**修复**：2026-06-23 已从 `template.html` 移除所有 `role="img"`。`<figure>` 元素含 `<figcaption>` 时已有隐式 ARIA role，`role="img"` 是冗余的。

**防御**：交付前检查清单 #9 已新增——grep `<figure class="diagram" role="img">` 应返回 0 匹配。

## 7. CJK 字体限制 + 手写字体无障碍风险

- **CJK 无手写字形**：Caveat / Patrick Hand / Kalam 是拉丁字体，不含中日韩字形
- **CJK 解决方案**（2026-06-23 修复）：
  - 通过 Google Fonts 加载 `Noto Sans SC`（CJK web font，可在所有平台渲染中文）
  - template.html 已在 `<head>` 加 `<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&display=swap" rel="stylesheet">`
  - 所有 CSS `font-family` 和 Mermaid `fontFamily` 已按 CJK-first 顺序：`'"Patrick Hand", "Kalam", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif'`
- **跨平台覆盖**：
  - macOS → PingFang SC (系统字体)
  - Windows → Microsoft YaHei (系统字体)
  - Linux / VM / 精简 Windows → Noto Sans SC (web font fallback)
- **WCAG 手写字体风险**：[web.dev 无障碍指南](https://web.dev/learn/accessibility/typography) 明确警告"避免装饰性或手写字体——对阅读障碍/低视力用户可读性更差"。手绘风格 inherently 牺牲可读性
- **缓解**（按场景选择）：
  1. 手写字体仅用于标题/注释，正文用 `#3E2723` 深棕确保对比度
  2. 对无障碍敏感场景，使用 Tweaks 面板 `style: classic`（CJK-first 字体栈 + 移除 handDrawn look）
  3. 中文密集图表，Tweaks 面板切 `classic` 并刷新页面（Mermaid SVG 需重新渲染）
  4. 完全不需要手绘美学时，直接使用 `references/architecture-overview.html` 的 Classic Fallback 版本
