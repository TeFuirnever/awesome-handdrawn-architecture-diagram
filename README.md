# handdrawn-architecture-diagram

手绘风格架构图 HTML 模板与风格规范。Mermaid.js v11 `look: 'handDrawn'` + Google 手写字体 + 暖纸棕黄色系。单文件 HTML，浏览器双击打开。

## 快速开始

1. 复制 `template.html` 到目标位置
2. 替换 `[标题]`、`[副标题]`、各 section 的 Mermaid 代码
3. 用 `flowchart` / `sequenceDiagram` / `stateDiagram-v2` / `classDiagram`(v11.14+，需浏览器实测)
4. 浏览器打开 → F12 Console → 确认零 error + SVG 正常渲染

```bash
# 自动验证
node scripts/verify-diagram.mjs your-diagram.html
```

## 文件结构

```
handdrawn-architecture-diagram/
├── SKILL.md                    # 主参考（设计原则 + 陷阱 + 工作流 + 4+1 指南）
├── template.html               # HTML 模板（4+1 骨架，7 section + 8 Mermaid 图 + 2 table）
├── test-prompts.json           # 测试 prompt（3 个场景）
├── scripts/
│   └── verify-diagram.mjs      # Mermaid 架构图自动验证
└── references/                 # 架构 + 设计参考
    ├── 4plus1-view-model.md    # 4+1 视图模型完整方法论
    ├── architecture-diagram-v2.html  # 手绘参考实现
    ├── architecture-diagram-style-guide.md  # 风格决策 + 踩坑时间线
    ├── architecture-overview.html  # 标准风格参考（Slate + #3B82F6）
    ├── design-review.md        # 五维度评审 + 反 AI slop 检查清单
    ├── known-issues.md         # 陷阱 3-7 细节（兼容性矩阵/语法限制/调试/CJK）
    └── style-catalog.md        # 5 种架构图风格 DNA + 温度系统
```

## 核心能力

| 能力 | 说明 |
|------|------|
| 手绘风格 | Mermaid v11 `look: 'handDrawn'` (rough.js 渲染) + Caveat/Patrick Hand 字体 + 暖纸棕黄色系 |
| 4+1 视图 | Kruchten 五视图模型（Logical / Process / Development / Physical / Scenarios） |
| 陷阱防护 | 6 个已知陷阱（classDiagram 不兼容 / v10 vs v11 / 语法限制等） |
| 自动验证 | `verify-diagram.mjs` 脚本（静态检查 + Playwright 动态验证） |
| 设计评审 | 五维度评审（哲学一致性 / 视觉层级 / 细节执行 / 功能性 / 创新性） |
| 反 AI slop | 7 项反 slop 规则 + 10 项检查清单 |

## 关键约束

- **Mermaid v11+**（v10 不支持 `look: 'handDrawn'`）
- **`classDiagram` 需浏览器实测**（v11.14+ 原生支持 PR #5880；失败则降级 flowchart）
- **`template.html` 是 SSOT**（CSS/配置的唯一事实来源）

## 触发词

`手绘` · `handDrawn` · `sketch` · `架构图 HTML` · `classDiagram Syntax error` · `architecture diagram template` · `4+1 view model`

## 许可

Apache-2.0
