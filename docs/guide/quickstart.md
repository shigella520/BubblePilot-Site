# 10 分钟快速部署

BubblePilot 采用 **Docker Compose + PostgreSQL 16（含 pgvector）** 模块化单体架构，一台普通 NAS 或 Linux 服务器即可长期稳定运行。

<DocDiagram
  type="deploy-flow"
  caption="首次部署 4 步闭环：前置准备 → 双密码与密钥 → Docker 启动 → 管理台启用"
/>

## 让 AI 助手协助部署

你可以把下面的提示词交给 Codex CLI、Claude Code 或 Antigravity。先让它检查部署环境，核对方案后再运行命令。密码和密钥请在受控终端中输入。

<AiPromptCard id="quickstart" :default-open="true" />

---

## 手动部署步骤

### 前置条件

- 一台已正常收发 iMessage 的 [BlueBubbles Server](https://bluebubbles.app/)（备好 Server URL 与 REST API Password）。
- 安装了 Git、Docker Engine 与 Docker Compose v2 的 NAS 或 Linux 主机。
- BlueBubbles Server 能访问 BubblePilot 的 Webhook 地址（局域网或公网 HTTPS）。
- 固定回复测试无需模型密钥。需要 AI 回复时，再配置模型接口、模型名与 API Key。

### 1. 拉取项目并初始化 `.env`

```bash
git clone https://github.com/shigella520/BubblePilot.git
cd BubblePilot
cp .env.example .env
```

### 2. 生成独立 Secret 与双密码哈希

生成 5 组互不相同的随机密钥：

```bash
for key in POSTGRES_PASSWORD API_ACCESS_TOKEN SETTINGS_ENCRYPTION_KEY BLUEBUBBLES_WEBHOOK_SECRET SEARXNG_SECRET; do
  printf '%s=' "$key"
  openssl rand -hex 32
done
```

运行两次以下命令，分别生成**登录密码**与**敏感操作二次密码**的 `scrypt$...` 哈希（两者不能相同）：

```bash
printf '输入密码（输入不会显示）：' >&2
IFS= read -r -s BUBBLEPILOT_PLAIN_PASSWORD
printf '\n' >&2
printf '%s' "$BUBBLEPILOT_PLAIN_PASSWORD" | \
  docker compose run --rm --no-deps --build --entrypoint node app dist/app/hash-password.js
unset BUBBLEPILOT_PLAIN_PASSWORD
```

### 3. 填写 `.env` 关键配置

| 变量名 | 说明 |
| --- | --- |
| `POSTGRES_PASSWORD` / `DATABASE_URL` | 数据库密码及对应连接串 |
| `API_ACCESS_TOKEN` | 管理 API 令牌 |
| `SETTINGS_ENCRYPTION_KEY` | 数据库凭据加密密钥（**部署后务必备份**） |
| `BLUEBUBBLES_WEBHOOK_SECRET` | Webhook 鉴权密钥 |
| `BLUEBUBBLES_SERVER_URL` / `BLUEBUBBLES_ACCESS_TOKEN` | BlueBubbles Server 地址与 REST 密码 |
| `APP_LOGIN_PASSWORD_HASH` | 第一次生成的登录哈希（**必须单引号包裹**） |
| `SENSITIVE_OPERATION_PASSWORD_HASH` | 第二次生成的二次密码哈希（**必须单引号包裹**） |
| `SEARXNG_SECRET` | SearXNG 独立随机密钥 |

### 4. 启动与验收

```bash
docker compose config -q
docker compose up -d --build
docker compose ps
```

在 Docker 主机确认 `http://127.0.0.1:8080/health/ready` 返回 `200`。默认端口只绑定本机，远程访问请使用 SSH 隧道或 HTTPS 反向代理。登录管理台后，[接入 BlueBubbles 并测试 ping → pong](/guide/bluebubbles#first-reply)。
