# LangGraph / LangChain CLI Research Agent 🤖🌐

An interactive, command-line AI conversational agent built with **LangChain**, **Groq**, and **Tavily**. This agent leverages fast LLM inference and live web tools to answer questions, search the internet in real time, and extract detailed content from web pages.

---

## 🌟 Key Features

- **⚡ Ultra-Fast LLM Inference**: Powered by [Groq](https://groq.com) using the `openai/gpt-oss-120b` model (with `temperature: 0` for focused, accurate responses).
- **🔎 Real-Time Web Search**: Integrates Tavily AI search (`web_search`) to retrieve up-to-date information across the web.
- **📄 Deep Web Page Reading**: Includes a content extraction tool (`visit_page`) that extracts clean Markdown directly from any target URL.
- **🛠️ Typed Tool Schemas**: Tool arguments are validated using [Zod](https://zod.dev) schemas.
- **💬 Interactive Terminal REPL**: Clean multi-turn chat experience built using Node.js `readline/promises`.
- **📦 Modern JavaScript**: Pure ES Modules (`type: "module"`) with native top-level `await`.

---

## 🏗️ Architecture & Workflow

```mermaid
flowchart TD
    User([👤 User in CLI]) -->|Enters Query| REPL[Interactive Readline Loop]
    REPL --> Agent[LangChain createAgent]
    Agent --> LLM[ChatGroq: openai/gpt-oss-120b]

    LLM --> Decision{Requires External Info?}

    Decision -- "Search Query" --> Tool1[web_search: Tavily Search API]
    Decision -- "Specific URL" --> Tool2[visit_page: Tavily Extract API]
    Decision -- "Direct Answer" --> Output[Agent Formatted Reply]

    Tool1 -->|Search Snippets| Agent
    Tool2 -->|Markdown Content| Agent
    Agent -->|Synthesized Context| LLM

    Output --> Terminal([🖥️ Terminal Output])
```

---

## 📁 Project Structure

```text
lang-graph/
├── src/
│   ├── index.js             # Agent initialization, system prompt & interactive CLI loop
│   └── tools/
│       └── tool_index.js    # Custom LangChain tools (webSearch and visitPage via Tavily)
├── .env                     # Local environment variables with API keys (IGNORED by Git)
├── .env.example             # Template file for environment variable setup
├── .gitignore               # Comprehensive Git ignore rules for safe pushing
├── package.json             # Project metadata, dependencies & run scripts
├── package-lock.json        # Exact dependency lockfile
└── README.md                # Project documentation
```

### Detailed File Descriptions

- **src/index.js**:
  - Loads environment variables with `dotenv/config`.
  - Configures `ChatGroq` model with system instructions.
  - Registers the custom `webSearch` and `visitPage` tools.
  - Runs a continuous `while (true)` terminal loop reading user queries and streaming agent replies.
- **src/tools/tool_index.js**:
  - Initializes the Tavily client using `process.env.TAVILY_API_KEY`.
  - Defines `webSearch`: performs web searches with a limit of 5 results.
  - Defines `visitPage`: performs advanced web page content extraction returning clean Markdown.
- **.gitignore**:
  - Protects `.env`, secrets, `node_modules`, and system files from being exposed on GitHub.
- **.env.example**:
  - Provides a safe placeholder configuration file to copy when setting up on a new machine.

---

## 🧰 Available Tools

| Tool Name    | Parameter          | Description                                                               | Under the Hood                                                          |
| :----------- | :----------------- | :------------------------------------------------------------------------ | :---------------------------------------------------------------------- |
| `web_search` | `query` _(string)_ | Searches the web for current events, facts, or technical information.     | `tvly.search(query, { maxResults: 5 })`                                 |
| `visit_page` | `url` _(string)_   | Reads and extracts the full content from a target URL in markdown format. | `tvly.extract([url], { extractDepth: 'advanced', format: 'markdown' })` |

---

## 🚀 Getting Started

### 1. Prerequisites

- [Node.js](https://nodejs.org/) (version **18.0.0** or higher recommended)
- A **Groq Cloud API Key**: Get one for free at [console.groq.com](https://console.groq.com)
- A **Tavily Search API Key**: Get one at [app.tavily.com](https://app.tavily.com)

---

### 2. Installation

Navigate to the project folder and install dependencies:

```bash
cd lang-graph
npm install
```

---

### 3. Environment Setup

Create your `.env` file from the provided `.env.example`:

```bash
# On Linux/macOS
cp .env.example .env

# On Windows PowerShell
copy .env.example .env
```

Open `.env` and fill in your API keys:

```env
GROQ_API_KEY=gsk_your_groq_api_key_here
TAVILY_API_KEY=tvly_your_tavily_api_key_here
```

> [!WARNING]
> **Keep your keys private!** Never share or commit your `.env` file to any public repository.

---

### 4. Running the Agent

Start the interactive CLI:

```bash
npm run dev
# or
npm start
```

You will see the greeting prompt:

```text
Chat agent. Type "exit" to quit.

You:
```

---

## 💡 Example Queries to Try

1. **Live Search**:
   ```text
   You: What are the latest releases in LangChain JavaScript ecosystem this month?
   ```
2. **Deep URL Inspection**:
   ```text
   You: Visit https://nodejs.org/en/blog and summarize the latest announcement.
   ```
3. **General Assistance**:
   ```text
   You: Explain the difference between Map and WeakMap in JavaScript with quick examples.
   ```
4. **Exit the Chat**:
   ```text
   You: exit
   ```

---

## 📦 Key Dependencies

| Dependency                                                         | Purpose                                                          |
| :----------------------------------------------------------------- | :--------------------------------------------------------------- |
| [`langchain`](https://www.npmjs.com/package/langchain)             | Agent loop framework, tool orchestration (`createAgent`, `tool`) |
| [`@langchain/groq`](https://www.npmjs.com/package/@langchain/groq) | High-speed LLM integration for Groq                              |
| [`@tavily/core`](https://www.npmjs.com/package/@tavily/core)       | AI search engine and web content extraction API                  |
| [`dotenv`](https://www.npmjs.com/package/dotenv)                   | Loads environment variables from `.env` file                     |
| [`zod`](https://www.npmjs.com/package/zod)                         | Schema validation for tool inputs                                |

---

## 🔒 Safe Git Push Checklist

Before pushing this repository to GitHub, verify that sensitive files are ignored:

1. **Verify git status**:
   Ensure `.env` does **not** appear in untracked files:
   ```bash
   git status
   ```
2. **Check ignored files**:
   Confirm that `.env` is covered by `.gitignore`:
   ```bash
   git check-ignore -v .env
   ```
   _(Should output: `.gitignore:5:.env`)_
3. **Initialize & Push**:
   ```bash
   git init
   git add .
   git commit -m "feat: initial LangChain CLI research agent with web tools"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```
