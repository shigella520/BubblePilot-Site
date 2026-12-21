# BlueBubbles 与 iMessage 接入

BubblePilot 将 **BlueBubbles** 作为外部消息收发网关，而把监听开关、聊天归档、工作流定义和执行审计全部保存在自己的 PostgreSQL 数据库中。

<DocDiagram
  type="webhook-flow"
  caption="入站消息处理管线：验签去重 → 统一信封 → 聊天监听开关隔离"
/>

## 接入步骤

1. 在局域网 Mac 上配置并运行 [BlueBubbles Server](https://bluebubbles.app/)，确保 iMessage 可正常收发。
2. 在 BubblePilot 管理台的 **「设置 → BlueBubbles」** 中测试 REST 连接。
3. 复制管理台生成的 Webhook 地址（包含独立 `BLUEBUBBLES_WEBHOOK_SECRET`）填入 BlueBubbles Server 的 Webhooks 设置，勾选 `New Message` 与 `Updated Message`。
4. 在你准备接入的家庭群或私聊里发送一条测试消息，管理台会自动发现该聊天。
5. 确认无误后，仅对目标聊天开启监听开关，并在聊天详情里为群成员配置本名与常用称呼（例如“妈妈”“老陈”），方便 AI 准确区分发言人。

::: warning 监听最小化原则
未启用监听的聊天只保留发现所需的最小元数据，**绝不归档聊天正文，也不会触发任何 AI 工作流**。公网暴露 Webhook 时务必启用 HTTPS，并在反代日志中禁止记录查询串。
:::

## 验证第一条回复 {#first-reply}

新建「消息触发 → 回复 → 结束」工作流。只选择测试聊天，开启触发器，匹配 `ping`，回复内容固定为 `pong`。保存并启用后，用另一个账号重新发一条 `ping`，确认原聊天收到 `pong`。

如果找不到聊天，先检查 Webhook 地址和事件订阅。如果能看到聊天但没有回复，检查监听开关、已启用的工作流版本和执行轨迹。收发正常后再添加模型服务和 AI 节点。
