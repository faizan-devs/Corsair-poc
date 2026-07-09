# Corsair GitHub Agent POC

A proof of concept that uses Corsair and the OpenAI Agents SDK to interact with GitHub using natural language.

## Features

* Connects to GitHub through Corsair
* Uses OpenAI Agents SDK for reasoning and tool calling
* Lists repositories, issues, and other GitHub information
* Demonstrates how AI agents can use authenticated SaaS integrations without building custom API wrappers

## Tech Stack

* Node.js
* TypeScript
* Corsair
* OpenAI Agents SDK
* SQLite

## Setup

Install dependencies:

```bash
pnpm install
```

Create a `.env` file:

```env
OPENAI_API_KEY=your_openai_api_key
CORSAIR_KEK=your_corsair_kek
```

Set your GitHub token:

```bash
export GITHUB_TOKEN=your_github_token
```

Verify the token:

```bash
echo $GITHUB_TOKEN
```

Initialize the database:

```bash
sqlite3 corsair.db < migration.sql
```

Connect GitHub:

```bash
pnpm corsair setup --plugin=github api_key=$GITHUB_TOKEN --backfill
```

## Run

```bash
pnpm exec tsx src/server/agent.ts
```

or

```bash
pnpm exec tsx <file-path>
```

## Example Prompt

```text
List my GitHub repositories with the most open issues.
```

## Project Structure

```text
.
├── migration.sql
├── src/
│   ├── server/
│   │   ├── agent.ts
│   │   └── corsair.ts
│   └── test/
│       └── interact.ts
├── corsair.db
├── package.json
└── README.md
```

## Notes

* Do not commit `.env`
* Do not commit `corsair.db`
* GitHub credentials are managed through Corsair integrations
* Add `.env` and `*.db` to `.gitignore`
