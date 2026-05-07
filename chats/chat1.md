# AI协作设计系统

_Started 2026-05-07 06:31 UTC_

---

## User



## Assistant

I'll explore the design system first, then ask clarifying questions before building.

_[tool: list_files]_

The design system folder is empty. Let me ask clarifying questions before building this PRD/prototype workbench.

_[tool: questions_v2]_

## User

Questions answered:
- deliverable: 低保真可交互
- scope: 项目空间首页 / 项目列表, AI 会话主界面（生成 PRD）, PRD 编辑器（含选中文本对话）, 原型图编辑器（含选中元素对话）, 原型图列表 / 状态管理, PRD 与原型双向关联视图, 版本管理 / 版本对比, 评审与评论
- primary_screen: AI 对话 + PRD 双栏编辑器
- visual_style: 克制专业（类似 Linear / Notion，浅灰白 + 一种强调色）
- language: 中文
- ai_panel_style: 左侧固定侧栏（始终可见）
- selection_interaction: 可以独立与AI会话修改，也可以在侧边栏对话框中与现有上下文一并与AI对话
- prototype_canvas: 桌面 Web 浏览器框
- sample_product: 用您熟悉的内部场景，自由发挥
- tweaks: 不需要
- novelty: 大胆：尝试新颖的『PRD ↔ 原型』可视化和 AI 协作范式

## Assistant

Got it. Let me plan this out — a low-fidelity but bold interactive prototype of an AI PM workbench, in Chinese, Linear/Notion aesthetic, with novel PRD↔prototype coupling.

_[tool: update_todos]_

_[tool: copy_starter_component]_

I'll keep this manageable — build it as one scrollable HTML doc where each "screen" is a card the user can click to expand into focus mode. That's faster to build and lets users compare flows side-by-side. Let me start:

_[tool: write_file]_

_[tool: snip]_

_[tool: update_todos]_

_[tool: done]_

_[tool: fork_verifier_agent]_

已完成 9 屏低保真原型，覆盖你勾选的全部范围。整体走 Linear/Notion 的克制风格，单一橙红强调色 + AI 紫辅助。

几个核心创新：
- **AI 即工作的另一半**：左侧 AI 侧栏始终在场，上下文以芯片形式可见可控
- **选中即对话**：文字 / 按钮 / 版本差异都能成为 AI 的锚点
- **PRD ↔ 原型契约图**（第 5 屏）：把双向关联做成可视化双轨连线，失衡变红
- **共享版本时间线**：PRD 与原型同一条轴
- **评论可钉在任何东西上**：包括 AI 自己的建议

