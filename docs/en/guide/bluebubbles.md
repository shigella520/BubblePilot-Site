---
description: Connect BlueBubbles Server on a Mac, enable one monitored conversation and verify a fixed reply.
---

# BlueBubbles and iMessage

BlueBubbles is the gateway to Messages on your Mac. BubblePilot stores monitoring settings, archives, workflow definitions and run history in PostgreSQL.

<DocDiagram type="webhook-flow" caption="Incoming events pass through authentication, duplicate detection and the monitoring check." />

## Connect the gateway

1. Send and receive an iMessage on the Mac. Start [BlueBubbles Server](https://bluebubbles.app/).
2. In BubblePilot, open **Settings → BlueBubbles** and test the REST connection.
3. Copy the generated webhook URL into the server’s Webhooks settings. Subscribe to **New Message** and **Updated Message**. The Mac must be able to reach the URL.
4. From a second account, send a message to a private test chat. Find it in the console, complete secondary verification and enable monitoring only for that chat. Add member names and nicknames if needed.

::: warning Treat the webhook URL as a secret
The URL contains your webhook secret. Use HTTPS for public endpoints and disable query string logging on the reverse proxy. A conversation with monitoring off keeps only discovery metadata. Its message bodies are not archived and it does not trigger AI workflows.
:::

## Get your first reply {#first-reply}

Create a **Message trigger → Reply → End** workflow. Enable the trigger for the test chat only, match `ping` and set the fixed reply to `pong`. Save and enable the workflow. Send a **new** `ping` from the second account and check for `pong` in Messages.

If the chat never appears, check webhook connectivity and subscriptions. If it appears without a reply, check monitoring, the active workflow version and the execution trace. For AI replies, configure a model provider and add an AI node after the trigger.
