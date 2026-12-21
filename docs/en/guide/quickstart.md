---
description: Deploy BubblePilot with Docker Compose, set up credentials and test your first iMessage reply without a model key.
---

# Quick start

You’ll run BlueBubbles on a Mac and BubblePilot on a Docker host. The included Compose stack uses PostgreSQL 16 with pgvector. **A fixed reply works without a model API key.**

<DocDiagram type="deploy-flow" caption="Test Messages first, create credentials, start the stack and enable one test chat." />

## What you need

- A Mac signed in to iMessage with [BlueBubbles Server](https://bluebubbles.app/) running. Have its server URL and REST API password ready.
- A NAS or Linux host with Git, Bash, OpenSSL, Docker Engine and Compose v2.
- Network access from BubblePilot to BlueBubbles and from the Mac to the webhook. Use HTTPS outside your trusted network.

## Optional setup assistant

You can give this prompt to a coding assistant with access to your server. Review the plan before running it.

<AiPromptCard id="quickstart" :default-open="true" />

## Install manually

### 1. Get the source

Use a new directory. Keep an existing installation’s configuration intact.

```bash
git clone https://github.com/shigella520/BubblePilot.git
cd BubblePilot
cp .env.example .env
chmod 600 .env
```

This builds from `main`. For a tagged version, read the [release notes](/en/changelog) and use the matching configuration.

### 2. Create secrets and passwords

In a private terminal, generate five independent values. Save them in `.env` and keep them out of shared logs.

```bash
for key in POSTGRES_PASSWORD API_ACCESS_TOKEN SETTINGS_ENCRYPTION_KEY BLUEBUBBLES_WEBHOOK_SECRET SEARXNG_SECRET; do
  printf '%s=' "$key"
  openssl rand -hex 32
done
```

Set the database URL and BlueBubbles credentials in `.env` as described below. Run the following Bash snippet **twice** with different passwords. The first hash is for login, the second for sensitive operations.

```bash
printf 'Password (hidden): ' >&2
IFS= read -r -s BUBBLEPILOT_PLAIN_PASSWORD
printf '\n' >&2
printf '%s' "$BUBBLEPILOT_PLAIN_PASSWORD" | \
  docker compose run --rm --no-deps --build --entrypoint node app dist/app/hash-password.js
unset BUBBLEPILOT_PLAIN_PASSWORD
```

### 3. Check your .env file

| Variable | Value |
| --- | --- |
| `POSTGRES_PASSWORD` and `DATABASE_URL` | Use the same generated password in both places. Keep the Compose hostname `postgres`. |
| `API_ACCESS_TOKEN` | Independent admin API secret |
| `SETTINGS_ENCRYPTION_KEY` | Credential encryption key. Back it up securely before use. |
| `BLUEBUBBLES_WEBHOOK_SECRET` | Independent webhook secret |
| `BLUEBUBBLES_SERVER_URL` and `BLUEBUBBLES_ACCESS_TOKEN` | Mac server URL and BlueBubbles REST password |
| `APP_LOGIN_PASSWORD_HASH` | First `scrypt$...` hash in single quotes |
| `SENSITIVE_OPERATION_PASSWORD_HASH` | Second hash in single quotes |
| `SEARXNG_SECRET` | Independent search service secret |

### 4. Start and verify

```bash
docker compose config -q
docker compose up -d --build
docker compose ps
curl -i http://localhost:8080/health/ready
```

Expect HTTP 200 on the default port. The default port binds to loopback. Use an SSH tunnel or an HTTPS reverse proxy for remote access. Open the console on your Docker host and sign in. If readiness fails, check container health, the database password and the configured port.

Next, [connect BlueBubbles and test ping → pong](/en/guide/bluebubbles#first-reply). Add a model provider, routing and context once delivery works.
