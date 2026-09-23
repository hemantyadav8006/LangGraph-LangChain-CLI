// CLI chat Agent with Web Search Tool

import "dotenv/config";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { createAgent } from "langchain";
import { ChatGroq } from "@langchain/groq";
import { webSearch, visitPage } from "./tools/tool_index.js";

const agent = createAgent({
  model: new ChatGroq({
    model: "openai/gpt-oss-120b",
    temperature: 0,
  }),
  tools: [webSearch, visitPage],
  systemPrompt:
    "You are a helpful assistant. Answer clearly and keep replies short. You also have access to tools like web_search and visit_page.",
});

const rl = readline.createInterface({
  input,
  output,
});

console.log('Chat agent. Type "exit" to quit.\n');

while (true) {
  const question = await rl.question("You: ");

  if (question.trim().toLowerCase() === "exit") {
    break;
  }

  if (!question.trim()) {
    continue;
  }

  const result = await agent.invoke({
    messages: [
      {
        role: "user",
        content: question,
      },
    ],
  });

  console.log("Agent:", result.messages.at(-1)?.content, "\n");
}

rl.close();
