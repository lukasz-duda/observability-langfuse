# Langfuse

Start Langfuse:

```bash
docker compose up -d
```

Create user, project and API keys:

https://langfuse.com/self-hosting/deployment/docker-compose#walkthrough

Set keys and add trace:

```bash
export LANGFUSE_PUBLIC_KEY="pk-lf-2002cd4c-5c30-4b11-aaba-9fe7df4a9570"
export LANGFUSE_SECRET_KEY="sk-lf-42c77a9b-c066-47c9-9069-70059beae1c4"
./test.sh
```

Read more:

- https://langfuse.com/docs/observability/get-started
