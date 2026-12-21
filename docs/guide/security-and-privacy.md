# 本地私有部署与安全边界

把 AI 接入家庭群、私人片库和智能家居，安全边界必须是默认内置的硬约束，而不是事后补丁。

<DocDiagram
  type="security-boundary"
  caption="BubblePilot 双重认证与凭据加密边界：脱敏概览与敏感操作物理隔离"
/>

## 1. 数据 100% 留在你自己的实例

- **PostgreSQL 权威来源**：所有聊天归档、工作流配置、长期记忆、执行轨迹与审计日志全部存储在你本地的 PostgreSQL 16 实例中。
- **按聊天最小化归档**：未开启监听的聊天不落库正文；已监听聊天支持配置正文保留期与消息撤回同步。
- **日志默认脱敏**：聊天正文、记忆原文、API Key 与 Webhook Secret 默认不写入普通应用日志与诊断字段。

## 2. 双密码控制与全操作审计

| 操作级别 | 认证要求 | 涵盖操作 |
| --- | --- | --- |
| **普通管理态** | 登录密码（Session） | 查看运行概览、执行元信息、用量与缓存趋势 |
| **敏感操作态** | **独立二次密码**（后端强校验） | 查看记忆正文、编辑/回滚记忆、修改 AI/插件凭据、改授权策略、导出或删除归档 |

- **不可变审计日志**：所有敏感读取与变更都会写入审计事件表（仅记录操作类型、对象 ID 与版本号，不落正文明文）。
- **运行时凭据加密**：AI Provider Key、BlueBubbles 令牌与插件连接密钥使用 `SETTINGS_ENCRYPTION_KEY` 加密存储。

## 3. 备份与升级检查清单

升级前请务必配套备份以下 3 项：
1. **PostgreSQL 逻辑备份**（`pg_dump`）；
2. **`.env` 密钥文件**（尤其是 `SETTINGS_ENCRYPTION_KEY` 与两套密码哈希）；
3. **持久化卷**（表情包卷 `bubblepilot-memes` 与生成图片卷 `bubblepilot-generated-images`）。

::: tip 完整运维文档
更深入的迁移回滚、故障排查与可靠性演练请参阅主仓库 [doc/部署与运维.md](https://github.com/shigella520/BubblePilot/blob/main/doc/%E9%83%A8%E7%BD%B2%E4%B8%8E%E8%BF%90%E7%BB%B4.md)。
:::
