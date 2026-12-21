# 智能家居与私人影音库

直连自家局域网里的智能家居与 NAS 私人片库，是 BubblePilot 区别于云端大厂 Agent 的核心体验。两者均采用**独立薄封装 MCP 适配容器**，与主应用通过 Docker 内网互通。

<DocDiagram
  type="plugin-arch"
  caption="薄封装 MCP 适配容器模式：凭据隔离在适配容器内，敏感设备与高危操作双层可控"
/>

---

## 1. Home Assistant 智能家居

### 快速接入 3 步走

1. **在 Home Assistant 创建长期访问令牌**：进入 Home Assistant 个人资料 → 安全 → 创建长期访问令牌（Long-Lived Access Token）。
2. **启动适配容器**：复制主仓库 `plugins/home-assistant/deploy/` 下的 `compose.yaml` 与 `.env.example` 到 NAS 的 Dockge / Compose 目录，改名为 `.env` 并填入以下核心变量：

| 环境变量 | 说明与推荐配置 |
| --- | --- |
| `HA_BASE_URL` | 内网 Home Assistant 地址，如 `http://192.0.2.20:8123` |
| `HA_ACCESS_TOKEN` | 上一步生成的长期访问令牌 |
| `MCP_BEARER_TOKEN` | 随机生成 ≥ 24 位令牌，供 BubblePilot 鉴权调用 |
| `HA_DENIED_DOMAINS` | 默认已屏蔽 `camera,lock,alarm_control_panel,person,device_tracker` 等高敏域 |
| `HA_DENIED_ENTITY_PATTERNS` | 按关键词屏蔽路由器、token、GPS、IP 等敏感实体 |
| `HA_DENIED_ENTITIES` | **进阶技巧**：把家里离线/重复接入的设备 ID（如重复的空调实体）填进这里，避免模型选错设备！ |

3. **在 BubblePilot 后台导入插件**：
   - 打开 **「插件与表情包 → 导入插件」**，选择 Git 导入：
     - 仓库：`https://github.com/shigella520/BubblePilot.git`
     - 分支：`main`
     - 子目录：`plugins/home-assistant/plugin`
   - 填入适配容器内网 MCP 地址（如 `http://home-assistant-mcp:18093/mcp`）与 `MCP_BEARER_TOKEN`，测试并安装。
   - 在 **「授权策略」** 中为目标聊天开放「只读」。当前适配器支持查询设备状态、历史和统计数据，不提供开关控制。可用“今天客厅最高温度是多少？”测试接入。

<AiPromptCard id="home-assistant" />

---

## 2. MoviePilot 私人影音库

### 快速接入 3 步走

1. **获取 MoviePilot API Token**：在 MoviePilot v3 后台设置里复制 `API_TOKEN`。
2. **启动适配容器**：使用主仓库 `plugins/moviepilot/deploy/compose.yaml` 与 `.env.example`：

| 环境变量 | 说明与推荐配置 |
| --- | --- |
| `MP_BASE_URL` | 内网 MoviePilot 后端地址（通常是 `3001` 端口，如 `http://192.0.2.30:3001`） |
| `MP_API_TOKEN` | MoviePilot API Token |
| `MCP_BEARER_TOKEN` | 随机生成 ≥ 24 位令牌 |
| `MP_DELETE_TIMEOUT_SECONDS` | 删片单步超时（默认 `90` 秒），多集连续剧会自动走适配层后台异步清理作业，绝不卡死 AI 节点 |

3. **导入插件并配置三色分层权限**：
   - Git 导入子目录：`plugins/moviepilot/plugin`（分支 `main`）。
   - **强烈推荐的家庭授权组合**：
     - **默认基线**：仅勾 **只读（绿）**（搜片、查库、看空间）。
     - **家庭群**：勾 **只读（绿）+ 写入（黄）**（让家人直接自然语言订阅新片）。
     - **管理员私聊**：勾 **读 + 写 + 高危（红）**（允许先列整理记录、确认后清理已看影片及源文件）。

::: tip 批量订阅防站点熔断小贴士
如果你打算让家人在群里一次性订阅整个漫威/哈利波特系列，建议先在 MoviePilot 站点管理里给 PT 站点配好温和流控（如每 60 秒 10 次、间隔 5 秒），避免高频并发触发站点保护。
:::

<AiPromptCard id="moviepilot" />
