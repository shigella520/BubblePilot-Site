# 插件总览与三色硬权限

BubblePilot 采用 **声明式 MCP 插件 + 独立薄封装容器** 模式：应用宿主绝不执行任意插件脚本，所有外部能力通过 HTTP MCP 协议接入，并由后端代码逻辑进行**三道硬权限拦截**。

<DocDiagram
  type="permission-layers"
  caption="三道代码级硬防线：作用域实时算权 → 发给模型前物理裁剪 → 调用前后双次 403 复检"
/>

## 当前支持的 6 大官方 / 常用插件总览

| 插件名称 | 核心能力 | 接入形态 | 配置复杂度 | 教程入口 |
| --- | --- | --- | --- | --- |
| **Home Assistant** | 只读查询设备状态与历史，过滤敏感实体 | 薄封装适配容器 + Git 导入 | 中 | [智能家居与私人影音库](/guide/smart-home-and-media#_1-home-assistant-智能家居) |
| **MoviePilot** | 搜片、查 Jellyfin 库、订阅新片、后台删片清盘 | 薄封装适配容器 + Git 导入 | 中 | [智能家居与私人影音库](/guide/smart-home-and-media#_2-moviepilot-私人影音库) |
| **OpenSandbox** | 单次隔离容器跑 Python 脚本、解析附件、出图回传 | 独立沙箱服务 + 适配容器 | 较高（推荐用 AI 代配） | [沙箱、生图、ParrotBox 与网页抓取](/guide/advanced-plugins#_1-opensandbox-隔离代码沙箱-进阶) |
| **Image Gen** | 按需 AI 生图并以原生图片附件发回 iMessage | 薄封装适配容器 + 配额限流 | 中（附 AI 代配提示词） | [沙箱、生图、ParrotBox 与网页抓取](/guide/advanced-plugins#_2-image-gen-独立生图插件) |
| **ParrotBox** | 把长文日报/周报一键发布为带封面图与电台语音的分享页 | 独立服务 + 插件包导入 | 低～中 | [沙箱、生图、ParrotBox 与网页抓取](/guide/advanced-plugins#_3-parrotbox-封面与电台语音分享页) |
| **Firecrawl** | 按需抓取并提炼公网网页正文，补充联网搜索结果 | 纯远程 MCP（免部署容器） | 极简 | [沙箱、生图、ParrotBox 与网页抓取](/guide/advanced-plugins#_4-firecrawl-远程网页抓取-最简免容器) |

## 多维度三色硬权限怎么配最省心？

在管理台 **「插件与表情包 → 授权策略」** 中，插件工具已按行为风险自动划分为 **只读（绿）/ 写入（黄）/ 高危（红）** 三档，推荐采用「**基线继承 + 特例叠加**」模式：

1. **默认基线规则（所有已监听聊天）**：统一只勾 **只读（绿）**——任何聊天都能查片库、查天气、查温湿度，零破坏风险。
2. **家庭群特例**：继承默认只读，额外给 MoviePilot 勾上 **写入（黄）**（允许家人自然语言订阅新片），高危（红）保持关闭。
3. **管理员私聊特例**：按需覆盖勾选 **高危（红）**（例如 MoviePilot 关联删片、ParrotBox 撤回分享页）。

::: tip 为什么不按发言人拆分工具？
BubblePilot 刻意将硬权限粒度收敛在 **工作流 × 聊天**，保证同一聊天内不同成员说话时发给大模型的 Tool Schema 字节完全一致，避免打断 Prompt Cache 导致成本飙升。
:::
