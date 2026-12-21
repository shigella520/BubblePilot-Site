# BlueBubbles 与 iMessage 接入

BubblePilot 将 **BlueBubbles** 作为外部消息收发网关，而把监听开关、聊天归档、工作流定义和执行审计全部保存在自己的 PostgreSQL 数据库中。

## 为什么选择 iMessage 入口？

- **家庭成员零迁移成本**：只要家人使用 iPhone、iPad 或 Mac，打开系统自带的「信息」App 就能直接参与家庭群互动。
- **天然支持多模态**：文字、语音消息、图片、链接卡片与引用回复都能原样送入工作流处理。
- **精准选择性监听**：未启用监听的聊天只保留发现所需的最小元数据，**绝不归档聊天正文，也不会触发任何 AI 工作流**。

## 接入步骤

1. 在局域网 Mac 上配置并运行 [BlueBubbles Server](https://bluebubbles.app/)，确保 iMessage 可正常收发。
2. 在 BubblePilot 管理台的 **「设置 → BlueBubbles」** 中测试 REST 连接。
3. 将管理台生成的 Webhook 地址（包含独立 `BLUEBUBBLES_WEBHOOK_SECRET`）填入 BlueBubbles Server 的 Webhooks 设置，并勾选 `New Message` / `Updated Message` 等事件。
4. 在你准备接入的群聊或私聊里发送一条测试消息，管理台会自动发现该聊天。
5. 确认无误后，手动开启该聊天的监听开关，并为群成员配置本名与常用称呼（例如“妈妈”“老陈”），方便 AI 准确区分发言人。

::: tip 安全提醒
如果通过公网反向代理暴露 Webhook，请务必启用 HTTPS，并在反代日志配置中禁止记录 Webhook 查询串。
:::
