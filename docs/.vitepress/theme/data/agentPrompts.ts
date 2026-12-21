export interface AgentPromptPreset {
  id:
    | "quickstart"
    | "home-assistant"
    | "moviepilot"
    | "opensandbox"
    | "image-gen"
    | "daily-radio";
  title: string;
  badge: string;
  description: string;
  prompt: string;
}

export const agentPrompts: Record<AgentPromptPreset["id"], AgentPromptPreset> = {
  quickstart: {
    id: "quickstart",
    title: "BubblePilot 首次全自动部署提示词（安全隔离凭据）",
    badge: "推荐 · AI 一键代配",
    description:
      "将模板中的虚构服务器地址、域名与 BlueBubbles 内网地址替换为你的真实环境后发送给 Codex / Claude Code；涉及真实密码与 API Key 时会自动暂停让你在受控终端输入。",
    prompt: `请帮我把 BubblePilot 部署到下面的服务器。先阅读仓库里的 AGENTS.md、README.md、doc/部署与运维.md 和 .env.example，先给出执行计划并检查缺失信息，确认后再动手。

服务器信息（请替换为你的真实值）：
- 操作系统：Ubuntu 24.04 / Synology NAS (Docker Compose v2)
- SSH：deploy@bubblepilot.example.com:22（已配好 SSH Key）
- 部署目录：/opt/bubblepilot
- 对外域名：https://bubblepilot.example.com
- 反向代理：Caddy（如未安装请先告诉我）

BlueBubbles：
- Server URL：http://192.0.2.10:1234
- REST API Password：需要时暂停，让我在受控终端输入

执行与安全要求：
1. 先检查端口、DNS、HTTPS、Docker 和目录权限；发现阻塞项先停止说明。
2. 生成彼此独立的 POSTGRES_PASSWORD、API_ACCESS_TOKEN、SETTINGS_ENCRYPTION_KEY、BLUEBUBBLES_WEBHOOK_SECRET、SEARXNG_SECRET，直接写入权限 600 的 .env，不在输出或日志中打印。
3. 登录密码与敏感操作二次密码必须不同；需要输入时暂停让我通过标准输入生成 scrypt$ 哈希，并用单引号写入 .env。
4. 配置反代 HTTPS 且禁止日志记录 Webhook 查询串；不要暴露 PostgreSQL 或 SearXNG 到公网。
5. 运行 docker compose config -q && docker compose up -d --build，验收 /health/ready 返回 200 及 BlueBubbles REST 连通。
6. 完成后输出：已完成项、需要我填入 BlueBubbles 的 Webhook URL、以及仍需我在管理台手动确认开启的聊天监听项。`,
  },
  "home-assistant": {
    id: "home-assistant",
    title: "Home Assistant 插件与实体黑名单一键代配提示词",
    badge: "AI Agent 代配",
    description:
      "适合需要部署 Docker 适配容器、连入 bubblepilot_mcp 内网，并自动排查离线或重复设备写入黑名单的场景。",
    prompt: `请帮我在 NAS 上部署并配置 BubblePilot 的 Home Assistant MCP 适配容器。先读取 BubblePilot 仓库的 plugins/home-assistant/deploy/compose.yaml 和 .env.example。

环境信息（请替换为你的真实值）：
- SSH 主机：nas-docker
- 部署目录：/volume2/ssd/dockge/home-assistant-mcp
- Home Assistant 内网地址：http://192.0.2.20:8123
- BubblePilot 共享 Docker 网络：bubblepilot_mcp
- 需要额外过滤的实体（可选）：如离线空调或重复接入的同一设备实体

要求：
1. 生成 >=32 位随机 MCP_BEARER_TOKEN，HA_ACCESS_TOKEN 需要时暂停让我输入，不写入普通日志或聊天明文。
2. 保留默认的敏感域屏蔽（lock, camera, alarm_control_panel 等），把需要排除的实体加入 HA_DENIED_ENTITIES。
3. 执行 docker compose config -q && docker compose up -d，验证容器 healthy 且能从 bubblepilot 主容器访问 /health。
4. 完成后告诉我导入插件时要填的 Git 子目录（plugins/home-assistant/plugin）和内网 MCP URL。`,
  },
  moviepilot: {
    id: "moviepilot",
    title: "MoviePilot 插件容器部署与三色权限配置提示词",
    badge: "AI Agent 代配",
    description:
      "自动检查 MoviePilot 端口连通性、拉起适配容器并给出「默认只读 / 家庭群订阅 / 管理员删片」三色权限核对清单。",
    prompt: `请帮我在 NAS 上部署 BubblePilot 的 MoviePilot MCP 适配容器。先读取 BubblePilot 仓库的 plugins/moviepilot/deploy/compose.yaml 和 .env.example。

环境信息（请替换为你的真实值）：
- SSH 主机：nas-docker
- 部署目录：/volume2/ssd/dockge/moviepilot-mcp
- MoviePilot v3 内网地址：http://192.0.2.30:3001
- BubblePilot 共享 Docker 网络：bubblepilot_mcp

要求：
1. 生成随机 MCP_BEARER_TOKEN；MP_API_TOKEN 需要时暂停让我输入，不打印明文。
2. 启动容器并验证能正常请求 MoviePilot /api/v1/subscribe/ 返回 HTTP 200。
3. 验证 BubblePilot 主容器可通过内网访问该 MCP 服务。
4. 完成后给出管理台导入步骤（Git 子目录 plugins/moviepilot/plugin）以及「默认只读 / 家庭群只读+写入 / 管理员全量」的授权建议。`,
  },
  opensandbox: {
    id: "opensandbox",
    title: "OpenSandbox 沙箱服务与 MCP 适配容器一键代配提示词",
    badge: "高复杂度 · 强烈推荐 AI 代配",
    description:
      "OpenSandbox 涉及隔离运行时镜像预拉取、内存/超时限制与双容器组网，直接复制给 AI Agent 校验架构并一次性配好最省心。",
    prompt: `请帮我在 NAS / Linux 服务器上部署 BubblePilot 的 OpenSandbox 隔离代码沙箱与 MCP 适配容器。先仔细阅读 BubblePilot 仓库的 plugins/opensandbox/README.md、plugins/opensandbox/deploy/compose.yaml 和 .env.example。

环境信息（请替换为你的真实值）：
- SSH 主机：nas-docker
- CPU 架构：x86_64（或 arm64，请先核对）
- 部署目录：/volume2/ssd/dockge/opensandbox
- BubblePilot 共享 Docker 网络：bubblepilot_mcp

要求：
1. 先核对主机架构并预拉取对应架构的 Python 运行时镜像（切勿执行任何 docker image prune -a 命令）。
2. 按内存 512 MiB、单次超时 60s、TTL 600s 配置 .env，生成独立鉴权凭据，不打印明文。
3. 启动 opensandbox-server 与 opensandbox-mcp，验证健康检查通过且能完成一次最小 Python 执行探活并自动销毁沙箱容器。
4. 完成后告诉我 BubblePilot 管理台导入子目录（plugins/opensandbox/plugin）、内网 MCP URL，以及工作流 AI 节点开启「附件处理 / 图片回复」绑定的检查项。`,
  },
  "image-gen": {
    id: "image-gen",
    title: "Image Gen 独立生图适配容器一键代配提示词",
    badge: "AI Agent 代配",
    description:
      "自动完成生图容器部署、每日/单会话配额限流配置与 BubblePilot 图片回复通道验证。",
    prompt: `请帮我部署 BubblePilot 的 Image Gen 独立生图 MCP 适配容器。先读取 BubblePilot 仓库的 plugins/image-gen/deploy/compose.yaml 和 .env.example。

环境信息（请替换为你的真实值）：
- SSH 主机：nas-docker
- 部署目录：/volume2/ssd/dockge/image-gen
- 上游生图 Base URL：https://images.example.test
- 生图模型：gpt-image-2
- 预算控制：每日上限 20 张、单会话上限 4 张、默认画质 medium

要求：
1. 生成随机 MCP_BEARER_TOKEN；IMAGE_API_KEY 需要时暂停让我输入，不打印明文。
2. 接入 bubblepilot_mcp 内网并启动容器，确认健康检查通过。
3. 告诉我管理台 Git 导入子目录（plugins/image-gen/plugin）以及开启 AI 节点图片回复能力的步骤。`,
  },
  "daily-radio": {
    id: "daily-radio",
    title: "每日群聊电台日报（含 ParrotBox 语音分享页）任务指令模板",
    badge: "开箱即用模板",
    description:
      "发给群里的 Bot 创建每日 00:00 周期定时任务（或在管理台「自动化 → 定时任务」编辑）；如需普通话播报，把首段【语言铁律】改为普通话口吻即可。",
    prompt: `【语言铁律】本篇日报全文（含副标题、各栏目正文、ParrotBox 分享页及群内播报）必须全程使用简体粤语、轻松自然的电台主播播报口吻（如“今日”“我哋”“嘅”“咗”“喺”“冇”“唔系”“倾咗”“搞掂”“仲有”），禁止写成普通话书面语；句式偏短利落、适合语音朗读，避免生僻粤字和过多括号符号；专有名词与人名保持原样。为兼容周报检索，仍保留“统计日期”“今日速览”“日报”等固定栏目词。

每天 00:00 在当前群发布前一天的群聊日报：
1）统计前一天 00:00:00 至 23:59:59（+08:00）全天消息量与按成员发言统计（区分真人与 Bot）。
2）使用 query_chat_messages(authorKind="participant") 按热点小时通读真人发言，排除 Bot 历史播报。
3）写 Markdown 日报：开头写统计日期，栏目为今日速览、发言统计、主要话题、明确待办（空栏目省略），末尾写热点时段与覆盖说明。
4）调用 ParrotBox 的 create_share_page 生成带封面与语音朗读的分享页（cover=true, narration=true, wait_seconds=90）。
5）把去 Markdown 符号后的纯文本日报与分享页链接发到当前群；若分享页超时失败，照常发送纯文本日报。`,
  },
};
