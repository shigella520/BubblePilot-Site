# 什么是 BubblePilot

**BubblePilot** 是一个面向 [BlueBubbles](https://bluebubbles.app/) 的**自托管消息自动化、内容归档与多插件 AI Agent 平台**。

它不是又一个需要全家下载注册的独立聊天 App，而是直接把私人 AI 接入苹果全家桶原生的 **iMessage**，让全家人零门槛一起用，同时安全直连自家局域网里的智能家居与私人影音库。

## 五大核心卖点

1. **简单易用**：日常聊天式交互，支持文字、语音、图片与链接卡片，不需要背命令。
2. **原生 iMessage 入口，全家人一起用**：长辈和家人在 iPhone / iPad / Mac 的「信息」里直接发消息就能互动，无需装任何新 App。
3. **直连局域网智能家居**：通过本地 Home Assistant MCP 适配器查询环境温湿度与家电开关状态，支持实体黑名单硬隔离。
4. **个人 / 私人影音库管家**：原生集成 MoviePilot 与 Jellyfin，一句话搜片查库存、自动订阅新片、按进度提醒追剧，管理员私聊可安全清理已看影片。
5. **彻底的本地私有部署**：运行在自己的 NAS 或 Linux 服务器上，PostgreSQL 是所有聊天归档、长期记忆、凭据与审计记录的唯一权威来源。

## 与大厂云端 Agent 的核心区别

| 维度 | 大厂云端 Agent | BubblePilot |
| --- | --- | --- |
| 使用入口 | 独立 App，家人很难长期用起来 | 原生 iMessage，拉进家庭群即用 |
| 数据归属 | 对话与家庭信息上云 | 100% 留在本地 NAS / PostgreSQL |
| 内网能力 | 无法直接访问局域网设备与片库 | 直连 Home Assistant / MoviePilot / Jellyfin / 沙箱 |
| 权限隔离 | 依赖提示词软约束 | 代码级硬拦截：按工作流 × 聊天 × 读/写/高危分层 |
| 模型选择 | 绑定单一平台 | 自由接入多路 OpenAI 兼容服务并支持故障自动降级 |

## 工作原理简览

```text
iPhone / iPad / Mac (iMessage)
        │
        ▼
BlueBubbles Server (局域网 Mac)
        │  Webhook / REST
        ▼
BubblePilot (Docker Compose + PostgreSQL 16)
  ├─ 统一消息信封 & 幂等去重
  ├─ 聊天归档 / 语音转写 / 图片理解 / 长期记忆
  ├─ 可视化工作流引擎 & 定时任务调度
  └─ 代码级硬权限 MCP 网关
        ├─ Home Assistant（智能家居）
        ├─ MoviePilot / Jellyfin（私人影音库）
        ├─ OpenSandbox（隔离代码沙箱）
        ├─ Image Gen（AI 生图）
        └─ ParrotBox（封面与语音电台分享页）
```

::: tip 接下来看什么？
- 准备部署？直接进入 [10 分钟快速部署](/guide/quickstart)。
- 想了解怎么接智能家居和私人影院？查看 [智能家居与私人影音库](/guide/smart-home-and-media)。
:::
