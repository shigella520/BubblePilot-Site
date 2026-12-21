---
description: Learn how BubblePilot checks MCP tool access by workflow, chat and risk level before and after each call.
---

# Plugins and permissions

BubblePilot imports declarative plugin packages. Tools run behind HTTP MCP endpoints, so the app host does not execute plugin scripts. You control which tools are available to a workflow in each chat.

<DocDiagram type="permission-layers" caption="Resolve permissions, filter the model’s tool list and check access again at execution time." />

## Choose a plugin

| Plugin | Capabilities | Setup |
| --- | --- | --- |
| [Home Assistant](/en/guide/smart-home-and-media#home-assistant) | Read states, history and statistics | Adapter container |
| [MoviePilot](/en/guide/smart-home-and-media#moviepilot) | Search the library, subscribe and manage cleanup | Adapter container |
| [OpenSandbox](/en/guide/advanced-plugins#opensandbox) | Analyze files and return charts | Sandbox server and adapter |
| [Image Gen](/en/guide/advanced-plugins#image-gen) | Generate or edit images with quotas | Adapter and image provider |
| [ParrotBox](/en/guide/advanced-plugins#parrotbox) | Publish a narrated recap | Separate service and plugin |
| [Firecrawl](/en/guide/advanced-plugins#firecrawl) | Read public web pages | Remote MCP endpoint |

## Set a permission policy

In the plugin manager, review the tools discovered during import. Select an authorization policy and attach the approved plugin to the intended workflow. Permissions apply to a **workflow and chat pair**. Everyone using that workflow in the same chat has the same tool access.

1. **Default** — Grant only the read tools you need (green). Read access may still expose private information.
2. **Family chat** — Add MoviePilot write access (yellow) for subscriptions. Keep high-risk actions disabled.
3. **Private admin chat** — Grant high-risk tools (red) only if needed for operations such as deleting files or revoking pages.

The server removes unauthorized tools from the model’s tool list and checks access again around each call. A revocation can block a result, but it cannot undo an action already performed by an external service. Review the execution trace after testing each policy.
