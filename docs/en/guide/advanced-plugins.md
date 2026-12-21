---
description: Connect a Python sandbox, image provider, narrated sharing pages and web reader to BubblePilot.
---

# Sandbox, images, audio and web

These integrations are optional. Start with one test chat, check the provider’s data policy and grant the minimum [tool permissions](/en/guide/plugins-and-permissions) required.

## OpenSandbox

Use a temporary Python container to analyze a CSV, extract text or send a chart back to Messages. The sandbox server creates and removes containers. A separate MCP adapter exposes tools to BubblePilot.

Check `plugins/opensandbox/deploy/.env.example` before starting both services.

- Pin `SANDBOX_IMAGE` to a compatible image digest. Avoid pruning the preloaded runtime image between jobs.
- `SANDBOX_MEMORY_MIB` defaults to 512 MiB per sandbox.
- Set `MAX_CONCURRENT_SANDBOXES` according to available resources. Start with one on a small NAS.

Import `plugins/opensandbox/plugin` and bind attachment input and image output on the AI node. Test with a small, non-sensitive file.

<AiPromptCard id="opensandbox" :default-open="true" />

## Image Gen

The adapter sends requests to an OpenAI-compatible image service and returns an image attachment. Review `plugins/image-gen/deploy/.env.example`.

| Setting | Purpose |
| --- | --- |
| `IMAGE_API_BASE_URL`, `IMAGE_API_KEY`, `IMAGE_MODEL` | Provider endpoint, credential and model |
| `IMAGE_DEFAULT_QUALITY`, `IMAGE_MAX_QUALITY` | Default and maximum quality |
| `IMAGE_DAILY_LIMIT`, `IMAGE_SESSION_LIMIT` | Daily and session caps, normally 20 and 4 |

Import `plugins/image-gen/plugin` and enable image replies on the AI node. Check pricing before testing.

<AiPromptCard id="image-gen" />

## ParrotBox

[ParrotBox](https://github.com/shigella520/ParrotBox) turns a recap into a web page with a cover and narration. Install the service separately, import its plugin and choose a voice that matches the script. See the [scheduled recap template](/en/guide/memory-and-schedules#audio-recap).

Publishing with `create_share_page` requires write access. Treat the link as public and get permission first. Reserve `revoke_share_page` and `regenerate_share_page` for a private admin chat. Regeneration can incur charges.

## Firecrawl

Firecrawl can read the full text of a public page after a search. To use a remote MCP endpoint, import `plugins/firecrawl` from the `main` branch of `https://github.com/shigella520/BubblePilot.git`.

Enter the remote endpoint and API key. Test discovery, review the tools and enable only read access. Keep private URLs and tokens out of requests.
