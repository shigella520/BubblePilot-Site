import type { AgentPromptPreset } from "./agentPrompts";

const setup = `Check the repository instructions, example environment file and Compose configuration first. Show me the plan and missing inputs before changing anything. Ask me to enter credentials in a private terminal. Never echo credentials or put them in chat or logs.`;

export const englishPrompts: Record<AgentPromptPreset["id"], AgentPromptPreset> = {
  quickstart: {
    id: "quickstart", badge: "Setup assistant", title: "Deploy BubblePilot",
    description: "Replace the example hostnames and paths first. Keep passwords and API keys out of the prompt.",
    prompt: `Help me deploy https://github.com/shigella520/BubblePilot. ${setup}

Host: deploy@bubblepilot.example.com (Ubuntu, SSH key, Docker Compose v2)
Directory: /opt/bubblepilot
HTTPS: https://bubblepilot.example.com behind Caddy
BlueBubbles: http://192.0.2.10:1234

1. Check ports, DNS, TLS, Docker and directory permissions. Preserve any existing deployment and secrets.
2. For a new installation create independent POSTGRES_PASSWORD, API_ACCESS_TOKEN, SETTINGS_ENCRYPTION_KEY, BLUEBUBBLES_WEBHOOK_SECRET and SEARXNG_SECRET values in a mode 600 .env file. Update DATABASE_URL to match.
3. Guide me through generating two different scrypt password hashes via stdin. Single-quote the hashes in .env.
4. Disable query string logging for webhooks. Keep PostgreSQL and SearXNG private.
5. Run docker compose config -q and docker compose up -d --build. Check for HTTP 200 on /health/ready and test the BlueBubbles connection.
6. Show me where to find the webhook URL locally. Leave monitoring off until I choose a test chat. Explain how to verify a fixed ping/pong workflow.`,
  },
  "home-assistant": {
    id: "home-assistant", badge: "Setup assistant", title: "Connect Home Assistant",
    description: "Deploy the read-only adapter and check which devices it exposes.",
    prompt: `Set up plugins/home-assistant/deploy on my NAS (SSH alias nas-docker) for http://192.0.2.20:8123 on the bubblepilot_mcp network. ${setup}

Generate an independent MCP_BEARER_TOKEN of at least 32 random characters and ask for HA_ACCESS_TOKEN privately. Keep sensitive domains blocked. Suggest duplicate or offline entities to add to HA_DENIED_ENTITIES and confirm with me first.
Validate Compose, start the service and check its health from the BubblePilot network. Report the internal MCP URL and how to import plugins/home-assistant/plugin. Test a read-only temperature query.`,
  },
  moviepilot: {
    id: "moviepilot", badge: "Setup assistant", title: "Connect MoviePilot",
    description: "Check connectivity and prepare different permissions for family and admin chats.",
    prompt: `Set up plugins/moviepilot/deploy on nas-docker for MoviePilot v3 at http://192.0.2.30:3001. ${setup}

Generate an independent MCP_BEARER_TOKEN and ask for MP_API_TOKEN privately. Connect the adapter to bubblepilot_mcp and check connectivity from BubblePilot. Use a read-only test and do not change the library.
Explain how to import plugins/moviepilot/plugin. Suggest read access by default, subscriptions in the family chat and high-risk operations only in a private admin chat.`,
  },
  opensandbox: {
    id: "opensandbox", badge: "Advanced setup", title: "Set up OpenSandbox",
    description: "Check the runtime image, resource limits and cleanup before accepting files.",
    prompt: `Set up OpenSandbox and its MCP adapter on nas-docker using plugins/opensandbox/README.md and plugins/opensandbox/deploy. ${setup}

Verify the CPU architecture, pre-pull the matching pinned Python runtime and avoid image pruning. Set the memory limit to 512 MiB, execution timeout to 60 seconds and lifetime to 600 seconds. Generate separate secrets. Connect the adapter to bubblepilot_mcp.
Start both services and check that a minimal Python calculation succeeds and the sandbox is destroyed. Report the internal MCP URL and how to import plugins/opensandbox/plugin and bind attachment input and image output to the AI node.`,
  },
  "image-gen": {
    id: "image-gen", badge: "Setup assistant", title: "Connect an image model",
    description: "Set cost limits and check the image reply channel.",
    prompt: `Deploy plugins/image-gen/deploy on nas-docker. ${setup}

Use https://images.example.test as the example provider. Confirm the actual model and endpoint with me. Set medium quality and caps of 20 images per day and 4 per session. Generate a separate MCP_BEARER_TOKEN and ask for IMAGE_API_KEY privately.
Join bubblepilot_mcp, start the service and check its health. Explain how to import plugins/image-gen/plugin and enable image replies. Ask before any billable request.`,
  },
  "daily-radio": {
    id: "daily-radio", badge: "Task template", title: "Schedule an audio recap",
    description: "Use this in a monitored test chat. Only enable sharing with everyone’s consent.",
    prompt: `Every day at midnight in this chat’s time zone, recap the previous calendar day in conversational English. Use short sentences suited to audio.

1. Read participant messages with query_chat_messages(authorKind="participant"). Exclude bot messages. Note any gaps in coverage.
2. Include the date, message count, key decisions, times and explicit action items. Omit private details and empty sections.
3. Only if everyone has agreed to external sharing, use ParrotBox create_share_page with cover=true, narration=true and wait_seconds=90.
4. Send the plain text recap to this chat. Include the link if publication succeeded. Otherwise send the text alone.`,
  },
};
