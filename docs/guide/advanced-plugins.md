# 沙箱、生图、ParrotBox 与网页抓取

除了智能家居和私人影音库，BubblePilot 还内置了 4 个高频实用插件，覆盖 **Python 代码分析、AI 生图、语音电台分享页和公网网页抓取**。其中部署步骤较复杂的沙箱与生图容器，我们都为你准备了一键可复制的 AI Agent 代配提示词。

---

## 1. OpenSandbox 隔离代码沙箱（进阶）

让 Bot 在完全隔离的单次容器里执行 Python 脚本、解析用户发来的 CSV / PDF / 日志附件，甚至生成统计图表图片发回 iMessage 群聊。

### 核心要点
- **两段式架构**：宿主机运行 `opensandbox-server`（负责按需拉起与销毁受限 Python 容器），旁边运行 `bubblepilot-opensandbox-mcp` 适配容器对外提供受控 MCP 工具。
- **核心配置项**（见主仓库 `plugins/opensandbox/deploy/.env.example`）：
  - `SANDBOX_IMAGE`：锁定 digest 的 Python 镜像（切勿在 NAS 上跑 `docker image prune -a`，否则会误删按需拉起的沙箱运行时镜像）。
  - `SANDBOX_MEMORY_MIB`：单沙箱内存限制（默认 `512` MB）。
  - `MAX_CONCURRENT_SANDBOXES`：并发沙箱上限（普通 NAS 建议 `1`～`3`）。
- **管理台导入子目录**：`plugins/opensandbox/plugin`（并在工作流 AI 节点中绑定附件导入与图片导出传输通道）。

<AiPromptCard id="opensandbox" :default-open="true" />

---

## 2. Image Gen 独立生图插件

让家人在 iMessage 里直接用自然语言画图（海报、头像、趣味配图），生成的图片通过安全传输通道自动以原生图片附件发回聊天，并自带每日与单会话配额防刷爆账单。

### 核心要点
- **关键环境变量**（`plugins/image-gen/deploy/.env.example`）：
  - `IMAGE_API_BASE_URL` / `IMAGE_API_KEY` / `IMAGE_MODEL`：上游 OpenAI 兼容生图接口与模型。
  - `IMAGE_DEFAULT_QUALITY` / `IMAGE_MAX_QUALITY`：默认画质与上限（如 `medium` / `high`）。
  - `IMAGE_DAILY_LIMIT` / `IMAGE_SESSION_LIMIT`：每日全站生图上限（默认 `20`）与单轮会话上限（默认 `4`）。
- **管理台导入子目录**：`plugins/image-gen/plugin`。

<AiPromptCard id="image-gen" />

---

## 3. ParrotBox 封面与电台语音分享页

[ParrotBox](https://github.com/shigella520/ParrotBox) 是一个独立的轻量自托管应用，可以把 BubblePilot 生成的每日群聊日报、周报或长文分析，一键变成**带 AI 封面图 + 语音电台朗读的精美公开网页**。

### 进阶联动玩法
- **双语言电台播报**：在 ParrotBox 后台把 TTS 音色切换为普通话（如 `zh-CN-YunhaoNeural`）或港式粤语（如 `zh-HK-WanLungNeural` / `zh-HK-HiuMaanNeural`），并在 BubblePilot 定时日报指令顶部加上对应口吻要求（详见 [角色长期记忆与电台日报](/guide/memory-and-schedules#定时日报与粤语电台播报模板)）。
- **风险分层建议**：ParrotBox 的 `create_share_page` 属于写入权限（默认开放给群聊），而 `revoke_share_page` / `regenerate_share_page` 属于高危/计费权限，建议仅开放给管理员私聊。

---

## 4. Firecrawl 远程网页抓取（最简免容器）

如果你已经启用了 SearXNG 联网搜索，再配合 Firecrawl 插件就可以让 Bot 按需点开具体网页读取完整正文（不依赖本地额外起容器）。

### 2 分钟接入步骤
1. 在管理台 **「插件与表情包 → 导入插件」** 中选择 Git 导入：
   - 仓库：`https://github.com/shigella520/BubblePilot.git`
   - 分支：`main`
   - 子目录：`plugins/firecrawl`
2. 填入你的 Firecrawl 远程 MCP 地址与 API Key，测试发现工具后保存安装，在「授权策略」勾选只读权限即可生效。
