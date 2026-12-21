---
title: 更新日志
description: 查看 BubblePilot 从 v1.0.0 到 v3.1.0 的功能更新、升级提醒和 GitHub 正式版发布说明。
sidebar: false
pageClass: bp-releases
aside: right
lastUpdated: false
---

# 更新日志

这里记录 [BubblePilot 正式发布的版本](https://github.com/shigella520/BubblePilot/releases)。官网演示与指南跟随 `main` 分支，部分功能可能尚未打包发布。

## v3.1.0 <span>最新版本</span> {#v3-1-0}

<time datetime="2026-12-04">2026 年 12 月 4 日</time>

**生图与改图、周期任务和漏消息补录**

- 新增独立生图与改图插件，沙箱可以将处理后的文件、图片和 GIF 发回聊天。
- 支持核对并补录 BlueBubbles 漏推的消息，多个聊天可以并行处理。
- 周期任务可以调用已授权工具，例如发出选片提醒前先查本周新片。

::: tip 从 3.0.0 升级
请先[备份数据](/guide/security-and-privacy#_3-备份与升级检查清单)，对照发布说明，在 Compose 配置中补上生成图片的持久化卷，再重启服务。
:::

[完整发布说明 ↗](https://github.com/shigella520/BubblePilot/releases/tag/v3.1.0)

## v3.0.0 {#v3-0-0}

<time datetime="2026-11-04">2026 年 11 月 4 日</time>

**插件、代码沙箱和主动交流**

- 支持导入 MCP 工具并按工作流授权，可用 OpenSandbox 在临时环境中执行 Python。
- 新增定时提醒、空闲主动交流和表情包回复，支持图片与 GIF 合集管理。

[完整发布说明 ↗](https://github.com/shigella520/BubblePilot/releases/tag/v3.0.0)

## v2.0.0 {#v2-0-0}

<time datetime="2026-09-17">2026 年 9 月 17 日</time>

**历史检索与多角色助手**

- 支持用关键词和向量检索已授权的历史消息，一次任务可组合历史查询、统计和联网搜索。
- 能识别不同助手的历史发言。聊天上下文改用双窗口原文，移除滚动文字摘要。

[完整发布说明 ↗](https://github.com/shigella520/BubblePilot/releases/tag/v2.0.0)

## v1.2.0 {#v1-2-0}

<time datetime="2026-08-12">2026 年 8 月 12 日</time>

**长对话处理与提示词缓存**

- 支持分批生成长对话摘要，复用稳定的提示词前缀。
- 管理台新增按模型服务商查看用量、请求次数和缓存命中率的功能。

[完整发布说明 ↗](https://github.com/shigella520/BubblePilot/releases/tag/v1.2.0)

## v1.1.0 {#v1-1-0}

<time datetime="2026-08-09">2026 年 8 月 9 日</time>

**联网搜索与图片理解**

- 模型可按需调用服务商搜索或自托管的 SearXNG。
- 支持识别图片附件和链接预览图，图片不可用时仍能处理文字。

[完整发布说明 ↗](https://github.com/shigella520/BubblePilot/releases/tag/v1.1.0)

## v1.0.0 {#v1-0-0}

<time datetime="2026-08-07">2026 年 8 月 7 日</time>

**首个正式版本**

接入 BlueBubbles 后即可选择要监听的聊天，使用可视化画布编排工作流，并追踪消息、模型调用和回复过程。

[完整发布说明 ↗](https://github.com/shigella520/BubblePilot/releases/tag/v1.0.0)
