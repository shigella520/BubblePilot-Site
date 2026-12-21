---
description: Follow a message from a Mac running BlueBubbles to a workflow on your own server, then choose a first integration.
---

<script setup>
import { withBase } from 'vitepress'
import { ArrowUpRight, MessageCircle, Server } from 'lucide-vue-next'
</script>

# What is BubblePilot?

BubblePilot is an open-source, self-hosted assistant for iMessage. Your family sends a text, photo or voice note in Messages. You decide which conversations to monitor, what triggers a reply and which tools each workflow can use.

<div class="guide-start">
  <a :href="withBase('/en/guide/quickstart')">
    <Server /><strong>Deploy BubblePilot</strong>
    <span>Start the server and database</span><ArrowUpRight />
  </a>
  <a :href="withBase('/en/guide/bluebubbles')">
    <MessageCircle /><strong>Connect iMessage</strong>
    <span>Get your first test reply</span><ArrowUpRight />
  </a>
</div>

## How a message travels

Suppose someone asks the family chat, “Is our movie ready for Friday?”

1. [BlueBubbles Server](https://bluebubbles.app/) receives the message on a Mac and sends a webhook to BubblePilot.
2. BubblePilot checks monitoring and workflow triggers. The workflow loads the group’s context and the tools it can access.
3. MoviePilot checks the library. BubblePilot replies in the same conversation. You can inspect the run in the admin console.

<DocDiagram type="architecture" caption="BlueBubbles handles delivery. BubblePilot runs the workflow, checks access and maintains the archive." />

## Pick a first project

| Goal | Guide |
| --- | --- |
| Check whether the AC is off | [Home Assistant](/en/guide/smart-home-and-media#home-assistant) |
| Find a film or request a subscription | [MoviePilot](/en/guide/smart-home-and-media#moviepilot) |
| Remember plans and send a daily recap | [Memory and schedules](/en/guide/memory-and-schedules) |
| Analyze a file, create an image or read a page | [Advanced plugins](/en/guide/advanced-plugins) |
| Let family request films while restricting deletion | [Permissions](/en/guide/plugins-and-permissions) |

## Where does my data go?

Your PostgreSQL database holds chat archives, workflows, memory and execution records. External models, transcription providers and publishing services may receive content. Review [security and privacy](/en/guide/security-and-privacy) with participants before monitoring a group.

These guides follow the `main` branch. Check the [changelog](/en/changelog) for packaged versions. Some admin screens and upstream guides use Chinese.
