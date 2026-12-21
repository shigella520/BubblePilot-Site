---
description: Understand what BubblePilot stores, what may reach external services and what to back up before an upgrade.
---

# Security and privacy

## What stays on your server?

Your PostgreSQL instance stores chat archives, workflows, memory, run history and audit events. Unmonitored chats keep discovery metadata only. Configure message retention and recall handling for monitored chats.

::: warning External services
A model, voice transcription service, image generator or publishing tool may receive message content or attachments. Review its retention policy, tell participants and use a test conversation before enabling a group. Anyone with a public recap link may be able to read it.
:::

<DocDiagram type="security-boundary" caption="The server checks sensitive operations separately from ordinary console access." />

## Admin access

| Access | Examples |
| --- | --- |
| Login session | View system health, usage, cache metrics and run metadata |
| Separate sensitive-operation password | Read or restore memory, change credentials and permissions, export or delete archives |

BubblePilot encrypts stored provider keys and service credentials with `SETTINGS_ENCRYPTION_KEY`. Sensitive reads and changes produce audit events. Ordinary logs omit message bodies and secrets by default. Configure your reverse proxy separately to exclude webhook query strings.

## Backup checklist

Before upgrading, confirm that you can restore the following together.

1. A PostgreSQL backup made with `pg_dump`.
2. The private `.env` file, including the encryption key and both password hashes.
3. Persistent files, including `bubblepilot-memes`, `bubblepilot-generated-images` and the plugin storage directory.

Review the [changelog](/en/changelog) and the repository’s [operations guide](https://github.com/shigella520/BubblePilot/tree/main/doc) before migrating.
