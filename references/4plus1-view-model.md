# 4+1 视图模型 — 完整方法论参考

> 来源：Kruchten, *"Architectural Blueprints—The '4+1' View Model of Software Architecture"*, IEEE Software 12(6), 1995.
> 参考：[Wikipedia](https://en.wikipedia.org/wiki/4%2B1_architectural_view_model) | [C4 Model FAQ](https://c4model.com/faq) | [ArchMan Guide](https://archman.dev/docs/documentation-and-modeling/views-and-viewpoints/four-plus-one-model)

---

## 1. 五个视图

| 视图 | 回答什么问题 | 主要干系人 | 关键产出 |
|------|------------|-----------|---------|
| **Logical** 逻辑视图 | 系统做什么？ | 最终用户、领域建模者 | 领域模型、实体关系、功能分解 |
| **Process** 进程视图 | 组件如何运行时交互？ | 系统集成者、性能工程师 | 并发模型、消息流、状态机 |
| **Development** 开发视图 | 代码如何组织？ | 程序员、配置管理 | 包结构、模块依赖、分层 |
| **Physical** 物理视图 | 部署在哪里？ | 系统工程师、DevOps | 部署拓扑、网络、基础设施 |
| **Scenarios** 场景 (+1) | 架构能否满足真实用例？ | 所有干系人 | 用例轨迹、验证 |

### 核心原则

1. **多并行视图** — 没有单一视图能捕获所有干系人关注点
2. **场景驱动** — 架构从场景部分演进；优先选择最高频率/最重要/最高风险的场景
3. **迭代过程** — 架构被原型化、测试、度量、分析、迭代精炼
4. **可省略视图** — 小系统可省略某些视图（如单处理器省略 Physical），但 Scenarios 始终有用
5. **通用模型** — Kruchten 明确指出："4+1 视图模型是'通用'的：可使用其他记法和工具"

---

## 2. 与 C4 Model 的关系

Simon Brown 明确表示："C4 model 受 UML 和 4+1 模型启发"。C4 是 4+1 概念的简化版，旨在最小化架构描述与源代码之间的差距。

### C4 Level → 4+1 View 映射

| C4 Level | 对应 4+1 视图 | 关系 |
|----------|-------------|------|
| Context (L1) | Logical（系统边界）+ Scenarios | 系统范围 + 外部参与者 |
| Container (L2) | Logical + Physical | 可部署单元分解 |
| Component (L3) | Development + Logical | 容器内部结构 |
| Code (L4) | Development | 映射到源代码结构 |
| Dynamic（补充） | Process | 运行时交互 |
| Deployment（补充） | Physical | 基础设施映射 |

### 最佳实践

用 C4 L1-L2 作为系统上下文图（静态结构逐层下钻），用 4+1 的 Process View 和 Scenarios 补充运行时行为和验证。C4 不覆盖运行时视角，4+1 的 Process View 是不可替代的。

---

## 3. Mermaid 图表类型 × 4+1 视图映射

### 标准 UML 映射

| 4+1 视图 | UML 图表 | 用途 |
|----------|---------|------|
| Logical | 类图、对象图、状态图 | 功能结构、关键抽象、领域模型 |
| Process | 时序图、通信图、活动图、状态机图 | 运行时行为、并发、同步 |
| Development | 组件图、包图 | 代码组织、模块依赖、分层 |
| Physical | 部署图 | 硬件拓扑、节点映射、网络 |
| Scenarios | 用例图、时序图（轨迹） | 用户目标、交互序列、验证 |

### Mermaid 映射（含 handDrawn 约束）

| 4+1 视图 | Mermaid 类型 | handDrawn 兼容 | 备注 |
|----------|-------------|---------------|------|
| Logical | `flowchart` | ✅ | **替代 classDiagram**——实体属性放节点标签 |
| Logical | `erDiagram` | ⚠️ 未测试 | 实体关系图 |
| Process | `sequenceDiagram` | ✅ | 消息流、时序 |
| Process | `stateDiagram-v2` | ✅ | 状态机 |
| Process | `flowchart` | ✅ | 并发控制、决策流 |
| Development | `flowchart`（subgraphs） | ✅ | 包结构、分层 |
| Physical | `flowchart`（subgraphs） | ✅ | 部署拓扑、进程边界 |
| Scenarios | `sequenceDiagram` | ✅ | 用例轨迹 |
| Scenarios | `flowchart` | ✅ | 用户旅程 |
| Scenarios | `journey` | ⚠️ 未测试 | 用户旅程图 |
| — | `classDiagram` | ❌ 不兼容 | **禁止使用**——用 flowchart 替代 |

---

## 4. 推荐章节结构

### Kruchten 原始 SAD 大纲

```
1. Introduction
2. Architectural Representation (4+1 overview)
3. Architectural Goals and Constraints
4. Logical View
5. Process View
6. Development View
7. Physical View
8. Scenarios
9. Size and Performance
10. Quality Attributes
```

### 本 skill 推荐结构（7 section + 覆盖矩阵）

| Section | 视图 | 核心内容 | Mermaid 类型 |
|---------|------|---------|-------------|
| 1. 系统上下文 | C4 L1 + Logical 概览 | 系统边界、外部参与者、核心组件 | `flowchart` |
| 2. 逻辑视图 | Logical | 领域模型、实体关系、能力边界 | `flowchart` |
| 3. 进程视图 | Process | 请求生命周期、状态机、并发控制 | `sequenceDiagram` + `stateDiagram-v2` + `flowchart` |
| 4. 开发视图 | Development | 包分层、组件职责、依赖规则、契约 | `flowchart`（subgraphs）+ `<table>` |
| 5. 物理视图 | Physical | 部署单元、外部系统、事实来源、运维 | `flowchart`（subgraphs）+ `<table>` |
| 6. 场景 | Scenarios (+1) | 3+ 关键用例（happy + error + edge case） | `sequenceDiagram` ×3 |
| 7. 覆盖矩阵 | 全部 | 视图 × 章节覆盖度自查 | `<table>` |

---

## 5. 每个视图的内容要点

### Logical（逻辑视图）

- **领域对象清单**：名称 + 含义 + 归属 + 关键关系 + 事实来源 + 不变式
- **能力边界**：职责 + 输入 + 输出 + 明确不拥有的
- **状态生命周期**：关键实体的状态机（如连接状态、处置状态）

### Process（进程视图）

- **运行时链路**：触发 + 来源 + 目标 + 传输内容 + 完成条件
- **端到端请求时序**：关键路径的 sequenceDiagram（含 alt 分支）
- **交接与审批**：发起方 + 接收方 + 含义 + 接受/拒绝路径
- **故障降级与闭环**：检测 + 负责 + 降级 + 用户可见 + 闭环

### Development（开发视图）

- **包分层架构**：Layer 0 叶子包 → Layer N 应用壳，依赖方向单向
- **架构级组件**：职责 + 边界 + 协作者 + 不可拥有
- **契约与产物**：契约 + 语义 + 生产者 + 消费者 + 架构影响
- **依赖规则**：允许方向 + 禁止方向 + 原因

### Physical（物理视图）

- **部署单元**：承载内容 + 边界 + 依赖
- **外部系统**：用途 + 权威事实 + 故障影响
- **事实来源与可观测性**：事实/事件 + 权威来源 + 可观测位置 + 消费方
- **运维与发布**：关注点 + 负责边界 + 触发条件 + 架构影响

### Scenarios（场景 +1）

- 至少 3 个场景：**happy path** + **error path** + **edge case**（如链式中途失败、并发冲突）
- 每个 scenario 用 `sequenceDiagram` 展示完整交互
- 附 notes 说明备选/失败分支

---

## 6. 最佳实践

1. **从场景开始** — 始终先捕获用户目标，场景锚定其余视图并防止过度工程
2. **图表存入版本控制** — 使用文本格式（Mermaid/PlantUML）让图表随代码演进
3. **每个视图配叙述** — 图表不够，每视图需解释性文字描述理由和约束
4. **维护可追溯性** — 显式链接图表，标记组件与部署节点的映射
5. **验证跨视图一致性** — Logical View 无异步通信但 Process View 有并发 = 不一致
6. **变更时更新所有受影响视图** — 新增服务/模式时，更新全部 5 个视图
7. **设计评审中走场景** — 实现前在所有视图中追踪 happy path 和 error case
8. **一图一问** — 拆分复杂流程为分层/分范围图表，遵循 7±2 元素规则
9. **始终包含图例** — 精确定义框和箭头的含义，不混用视图类型
10. **记录现状而非理想** — 代码是泥球就如实记录，包括已知技术债

---

## 7. 反模式

| # | 反模式 | 症状 | 纠正 |
|---|--------|------|------|
| 1 | **单视图奇迹** | 只有 Logical，忽略 Process/Physical | 至少覆盖 Logical + Scenarios |
| 2 | **僵尸文档** | 一次性写完永不更新 | 与代码同库 VCS，随架构变更更新 |
| 3 | **万能文档** | 覆盖每个类/端点/配置——无架构与代码文档区分 | 架构文档描述 why 和 how it works，API 文档从代码自动生成 |
| 4 | **Visio 坟场** | 50 个图在共享盘，一半来自 2019 年 | 用文本格式（Mermaid）存入版本控制 |
| 5 | **神秘云朵** | "Cloud"/"AWS" 一个框无细节 | 每个组件要有名称 + 一个限定细节 |
| 6 | **缺集成故事** | 14 个组件但无交互 | 加 Process View 展示通信 |
| 7 | **孤立 ADR** | 架构决策记录存在但未反映在任何视图中 | ADR 必须可追溯到视图 |
| 8 | **形容词墙** | "系统应当快速、可靠、安全" | 用可量化指标：p99 < 200ms、99.9% uptime |
| 9 | **复制粘贴组件表** | 每个组件都"处理业务逻辑" | 每行必须携带独特信息 |
| 10 | **乐观未来时** | 一切都是"将会" | 已确定设计用现在时 |
| 11 | **同步谎言** | 所有箭头暗示同步调用 | 显式标注异步边界 |
| 12 | **无信任边界** | 无安全分区 | 用虚线标注不同安全级别区域 |
| 13 | **幽灵故障** | 无失败路径 | 至少 3 场景：happy + error + load |
| 14 | **视图不一致** | Logical 5 服务但 Physical 3 服务器，无映射 | 架构评审中验证跨视图一致性 |
| 15 | **未标注数据** | 组件间箭头无数据标签 | 每个箭头必须说明流经的数据 |

---

## 8. 自检清单

提交 4+1 文档前验证：

- [ ] 5 个视图全部存在（或明确省略并说明理由）
- [ ] 每个图表有图例
- [ ] NFR 目标可量化（数字，非形容词）
- [ ] 已确定设计用现在时
- [ ] 所有表格携带独特信息（非样板）
- [ ] 组件间交互已描述（非仅列出）
- [ ] ADR 与文档其余部分一致
- [ ] 至少 3 场景追踪通过所有视图（happy + error + load）
- [ ] 异步边界和信任边界显式标注
- [ ] 文档存入版本控制与代码同库
- [ ] **多语言渲染验证**：如文档含非 Latin 字符（CJK/阿拉伯文/西里尔），确认所有图表的节点/边标签、表格内容、章节标题在目标浏览器中正确显示非乱码；template 已包含 Noto Sans SC web font 加载；在至少一个非主平台（例如主 dev 在 Windows，则在 macOS 或 Linux 验证）打开 HTML 确认渲染一致
