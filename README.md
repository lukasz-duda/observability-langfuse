# Langfuse

<img width="2048" height="1000" alt="screen-traces" src="https://github.com/user-attachments/assets/a72fe539-e997-4a8a-91eb-be77f6706475" />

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

<img width="1600" height="1000" alt="screen-opentelemetry" src="https://github.com/user-attachments/assets/01eb8cdd-f258-4980-b8c6-1c19999e3199" />

To run the OpenAI demo, configure `openai-demo/.env` with your Langfuse keys
(the public key starts with `pk-lf-`, and the secret key starts with `sk-lf-`),
`LANGFUSE_BASE_URL=http://localhost:3000`, and your OpenAI-compatible API key
and base URL. Then run:

```bash
cd openai-demo
npm install
npm start
```

<img width="631" height="611" alt="screen-openai" src="https://github.com/user-attachments/assets/6aab6588-b57a-4963-af31-eb31f80f4e36" />

Read more:

- https://langfuse.com/docs/observability/get-started
