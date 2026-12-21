---
description: Set up read-only access to Home Assistant and manage MoviePilot subscriptions for a family chat.
---

# Home Assistant and MoviePilot

Run a separate MCP adapter for each service. Connect the adapter to BubblePilot over a private Docker network. Use a different bearer token for each adapter.

<DocDiagram type="plugin-arch" caption="Each adapter holds its service credentials and enforces its own filters and limits." />

Both examples use Git import in the plugin manager. Enter `https://github.com/shigella520/BubblePilot.git`, select `main` and choose the subdirectory below. Check compatibility if you run a tagged release.

## Home Assistant

1. In your Home Assistant profile, open Security and create a long-lived access token.
2. Copy `compose.yaml` and `.env.example` from `plugins/home-assistant/deploy/` to the adapter directory. Copy the example to `.env` and set these values.

| Setting | Value |
| --- | --- |
| `HA_BASE_URL` | Internal URL, e.g. `http://192.0.2.20:8123` |
| `HA_ACCESS_TOKEN` | Long-lived access token |
| `MCP_BEARER_TOKEN` | Random secret of at least 24 characters |
| `HA_DENIED_DOMAINS` | Retain exclusions for cameras, locks, alarms, people and trackers |
| `HA_DENIED_ENTITY_PATTERNS` | Exclude names associated with credentials, location or networking |
| `HA_DENIED_ENTITIES` | Add specific sensitive, duplicate or offline entity IDs |

3. Run `docker compose config -q` and `docker compose up -d`. Import `plugins/home-assistant/plugin`. Enter the internal MCP endpoint (for example `http://home-assistant-mcp:8080/mcp`) and matching bearer token. Test the connection and install.
4. Grant read access to your test chat. Ask “What was the highest living room temperature today?” The adapter reads states, history and statistics. It cannot switch devices on or off.

<AiPromptCard id="home-assistant" />

## MoviePilot

1. Get your API token from MoviePilot v3. Use the Compose file and example environment from `plugins/moviepilot/deploy/`.
2. Create a private `.env` and set the following values.

| Setting | Value |
| --- | --- |
| `MP_BASE_URL` | MoviePilot backend, e.g. `http://192.0.2.30:3001` |
| `MP_API_TOKEN` | MoviePilot API token |
| `MCP_BEARER_TOKEN` | Independent random secret of at least 24 characters |
| `MP_DELETE_TIMEOUT_SECONDS` | Per-step timeout for cleanup, normally 90 seconds |

3. Validate and start Compose in that directory. Import `plugins/moviepilot/plugin` and test the adapter URL with its bearer token.
4. Start with read-only library checks. Grant write access for family subscriptions. Reserve deletion for a private admin workflow. Check file paths and backups before confirming cleanup.

For large subscription batches, review your provider’s request limits and configure rate limiting in MoviePilot first.

<AiPromptCard id="moviepilot" />
