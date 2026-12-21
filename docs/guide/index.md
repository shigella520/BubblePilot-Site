# 什么是 BubblePilot

**BubblePilot** 是一个面向 [BlueBubbles](https://bluebubbles.app/) 的**自托管消息自动化、内容归档与多插件 AI Agent 平台**。

它不是又一个需要全家下载注册的独立聊天 App，而是直接把私人 AI 接入苹果全家桶原生的 **iMessage**，让全家人零门槛一起用，同时安全直连自家局域网里的智能家居与私人影音库。

<DocDiagram
  type="architecture"
  caption="BubblePilot 总体架构：iMessage 原生入口 + 本地 NAS 私有核心 + 内网薄封装 MCP 适配器"
/>

## 五大核心卖点

1. **简单易用**：日常聊天式交互，支持文字、语音、图片与链接卡片，不需要背命令。
2. **原生 iMessage 入口，全家人一起用**：长辈和家人在 iPhone / iPad / Mac 的「信息」里直接发消息就能互动，无需装任何新 App。
3. **直连局域网智能家居**：通过本地 Home Assistant MCP 适配器查询环境温湿度与家电开关状态，支持实体黑名单硬隔离。
4. **个人 / 私人影音库管家**：原生集成 MoviePilot 与 Jellyfin，一句话搜片查库存、自动订阅新片、按进度提醒追剧，管理员私聊可安全清理已看影片。
5. **彻底的本地私有部署**：运行在自己的 NAS 或 Linux 服务器上，PostgreSQL 是所有聊天归档、长期记忆、凭据与审计记录的唯一权威来源。

## 与大厂云端 Agent 的核心区别

| 维度 | 大厂云端 Agent（独立 App） | BubblePilot（本地私有部署） |
| --- | --- | --- |
| 使用入口 | 独立 App，家人很难长期用起来 | 原生 iMessage，拉进家庭群即用 |
| 数据归属 | 对话与家庭信息上云 | 100% 留在本地 NAS / PostgreSQL |
| 内网能力 | 无法直接访问局域网设备与片库 | 直连 Home Assistant / MoviePilot / Jellyfin / 沙箱 |
| 权限隔离 | 依赖提示词软约束 | 代码级硬拦截：按工作流 × 聊天 × 读/写/高危分层 |
| 模型选择 | 绑定单一平台 | 自由接入多路 OpenAI 兼容服务并支持故障自动降级 |

::: tip 推荐阅读路线
- 首次安装：直接前往 [10 分钟快速部署](/guide/quickstart)（内置 AI Agent 一键代配提示词）。
- 想把家里空调灯光与 NAS 影视库接进来：查看 [智能家居与私人影音库](/guide/smart-home-and-media)。
- 想装代码沙箱、AI 生图或电台日报：查看 [沙箱、生图、ParrotBox 与网页抓取](/guide/advanced-plugins)。
:::
