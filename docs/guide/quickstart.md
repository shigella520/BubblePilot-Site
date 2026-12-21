# 10 分钟快速部署

BubblePilot 采用 **Docker Compose + PostgreSQL 16（含 pgvector）** 模块化单体架构，一台普通 NAS 或 Linux 服务器即可长期稳定运行。

## 前置条件

- 一台已正常收发 iMessage 的 [BlueBubbles Server](https://bluebubbles.app/)（需备好 Server URL 与 REST API Password）。
- 安装了 Git、Docker Engine 与 Docker Compose v2 的 NAS 或 Linux 主机。
- BlueBubbles Server 能够访问 BubblePilot 的 Webhook 地址（局域网私有地址或公网 HTTPS 均可）。
- 一个或多个 OpenAI 兼容 AI 接口（Base URL、模型名与 API Key）。

## 1. 拉取项目并初始化配置

```bash
git clone https://github.com/shigella520/BubblePilot.git
cd BubblePilot
cp .env.example .env
```

## 2. 生成独立 Secret 与双密码哈希

首先生成 5 组互不相同的随机密钥：

```bash
for key in POSTGRES_PASSWORD API_ACCESS_TOKEN SETTINGS_ENCRYPTION_KEY BLUEBUBBLES_WEBHOOK_SECRET SEARXNG_SECRET; do
  printf '%s=' "$key"
  openssl rand -hex 32
done
```

BubblePilot 要求**登录密码**与**敏感操作二次密码**相互独立且不能相同。以下命令仅从标准输入读取密码，不会在终端回显，请运行两次分别生成两套 `scrypt$...` 哈希：

```bash
printf '输入密码（输入不会显示）：' >&2
IFS= read -r -s BUBBLEPILOT_PLAIN_PASSWORD
printf '\n' >&2
printf '%s' "$BUBBLEPILOT_PLAIN_PASSWORD" | \
  docker compose run --rm --no-deps --build --entrypoint node app dist/app/hash-password.js
unset BUBBLEPILOT_PLAIN_PASSWORD
```

## 3. 填写 `.env` 关键配置

替换 `.env` 中所有 `CHANGE_ME` 占位符：

| 变量名 | 说明 |
| --- | --- |
| `POSTGRES_PASSWORD` | 数据库密码 |
| `DATABASE_URL` | 同步替换为与 `POSTGRES_PASSWORD` 一致的连接串 |
| `API_ACCESS_TOKEN` | 管理 API 访问令牌 |
| `SETTINGS_ENCRYPTION_KEY` | 加密数据库内凭据的稳定密钥（**部署后请妥善备份**） |
| `BLUEBUBBLES_WEBHOOK_SECRET` | Webhook 鉴权密钥 |
| `BLUEBUBBLES_SERVER_URL` | BlueBubbles 地址（示例：`http://192.0.2.10:1234`） |
| `BLUEBUBBLES_ACCESS_TOKEN` | BlueBubbles REST API Password |
| `APP_LOGIN_PASSWORD_HASH` | 第一次生成的哈希（**必须用单引号包裹**） |
| `SENSITIVE_OPERATION_PASSWORD_HASH` | 第二次生成的不同哈希（**必须用单引号包裹**） |
| `SEARXNG_SECRET` | SearXNG 密钥（即使暂不开启联网搜索也需填写） |

::: warning 注意保留单引号
`scrypt$...` 哈希中包含 `$` 符号，在 `.env` 中务必使用单引号包裹，避免被变量展开：
```dotenv
APP_LOGIN_PASSWORD_HASH='scrypt$...'
SENSITIVE_OPERATION_PASSWORD_HASH='scrypt$...'
```
:::

## 4. 启动并检查健康状态

```bash
docker compose config -q
docker compose up -d --build
docker compose ps
```

访问 `/health/ready` 返回 `200` 后，即可登录 Web 管理台，按顺序完成：
1. 在「设置 → BlueBubbles」核对连接并复制 Webhook URL 到 BlueBubbles Server；
2. 在「AI 服务」添加 Provider 与路由；
3. 在「消息」中仅对你需要的家庭群或私聊开启监听；
4. 在「自动化」中激活工作流。

## 进阶：使用 AI Coding Agent 辅助部署

如果希望由 Codex CLI 等工具协助检查端口、反代与配置，可直接参考主仓库 [README.md](https://github.com/shigella520/BubblePilot#推荐提供服务器信息让-codex-协助部署) 中的受控部署提示词模板（自动隔离真实凭据，不向对话粘贴明文密码）。
