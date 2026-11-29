# Langfuse

Start Langfuse:

```bash
docker compose up -d
```

Create user, project and API keys:

https://langfuse.com/self-hosting/deployment/docker-compose#walkthrough

Set keys and add trace:

```bash
export LANGFUSE_PUBLIC_KEY="pk-lf-<your-public-key>"
export LANGFUSE_SECRET_KEY="sk-lf-<your-secret-key>"
./test.sh
```

To run the OpenAI demo, configure `openai-demo/.env` with your Langfuse keys
(the public key starts with `pk-lf-`, and the secret key starts with `sk-lf-`),
`LANGFUSE_BASE_URL=http://localhost:3000`, and your OpenAI-compatible API key
and base URL. Then run:

```bash
cd openai-demo
npm install
npm start
```

Read more:

- https://langfuse.com/docs/observability/get-started
