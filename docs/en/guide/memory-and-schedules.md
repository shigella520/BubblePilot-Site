---
description: Review and lock chat memories, schedule recurring reminders and create a spoken recap with ParrotBox.
---

# Memory and schedules

An assistant can keep track of a group’s plans, look up past messages and run a task later. Give it only the history and tools it needs.

<DocDiagram type="memory-lifecycle" caption="New messages inform a draft. The server checks its length and locked entries before saving a version." />

## Role memory {#memory}

You can inspect, edit and restore two kinds of Markdown notes.

- **BOT_MEMORY** holds general guidance for the assistant across chats. Avoid putting names, contact details or group-specific plans here.
- **CHAT_MEMORY** holds preferences, agreements and open tasks for one authorized conversation. Review the notes when plans change.

| Safeguard | What happens |
| --- | --- |
| Length limits | The initial draft targets 85% of the configured limit. The default is 2,000 characters, adjustable from 500 to 4,000. |
| Compression | Two retries can shorten an oversized draft without resending the conversation. |
| Cursor protection | An `over_limit` result keeps the message cursor in place for a later retry. |
| Locked entries | Lines containing the literal marker `[锁定]` must survive automatic updates unchanged. |
| Untrusted messages | Filters help keep jokes and attempts to overwrite the assistant’s role out of long-term notes. Review important entries yourself. |

## Recurring tasks {#schedules}

Ask in the chat to create, change or cancel a reminder. One-off, daily, weekly, monthly and interval schedules are supported. Confirm the time zone and check the task in the console.

> Every Friday at 6 PM, check for new movies in our library and ask the group what we should watch.

The task needs access to MoviePilot for the library check. A recap needs access to the chat archive.

## Audio recap {#audio-recap}

Use the template below to summarize participant messages and optionally publish a narrated page with [ParrotBox](/en/guide/advanced-plugins#parrotbox). For Cantonese, choose a voice such as `zh-HK-WanLungNeural` and request a conversational Cantonese script. Changing only the voice won’t translate the text.

<AiPromptCard id="daily-radio" />
