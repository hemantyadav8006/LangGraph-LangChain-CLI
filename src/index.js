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

const history = [];

console.log('Chat agent. Type "exit" or "/exit" to quit.');
console.log("Commands: /help, /clear\n");

while (true) {
  const question = await rl.question("You: ");
  const trimmedQuestion = question.trim();

  if (!trimmedQuestion) {
    continue;
  }

  const command = trimmedQuestion.toLowerCase();

  if (command === "exit" || command === "/exit") {
    break;
  }

  if (command === "/help") {
    console.log("\nCommands:");
    console.log("  /help   Show available commands");
    console.log("  /clear  Clear conversation memory");
    console.log("  /exit   Quit the chat\n");
    continue;
  }

  if (command === "/clear") {
    history.length = 0;
    console.log("Conversation memory cleared.\n");
    continue;
  }

  history.push({ role: "user", content: trimmedQuestion });

  try {
    const result = await agent.invoke({ messages: history });
    const assistantMessage = result.messages.at(-1)?.content;

    if (assistantMessage) {
      history.push({ role: "assistant", content: assistantMessage });
      console.log("Agent:", assistantMessage, "\n");
    } else {
      history.pop();
      console.log("Agent: No response was generated.\n");
    }
  } catch (error) {
    history.pop();
    console.error("Agent error:", error.message || error);
  }
}

rl.close();
