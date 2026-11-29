import "dotenv/config";
import { NodeSDK } from "@opentelemetry/sdk-node";
import { LangfuseSpanProcessor } from "@langfuse/otel";
import OpenAI from "openai";
import { observeOpenAI } from "@langfuse/openai";

const sdk = new NodeSDK({
  spanProcessors: [new LangfuseSpanProcessor()],
});

sdk.start();

const openai = observeOpenAI(new OpenAI());

try {
  const res = await openai.chat.completions.create({
    messages: [{ role: "system", content: "Hello" }],
    model: "openrouter/free",
    max_tokens: 300,
  });

  console.log(res.choices[0].message.content);
} finally {
  await sdk.shutdown();
}
