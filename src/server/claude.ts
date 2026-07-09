import 'dotenv/config';

import { createSdkMcpServer, query } from '@anthropic-ai/claude-agent-sdk';
import { ClaudeProvider } from '@corsair-dev/mcp';
import { corsair } from './corsair.ts';

const provider = new ClaudeProvider();
const tools = await provider.build({ corsair });
const server = createSdkMcpServer({ name: 'corsair', tools });

const stream = query({
	prompt: 'List my GitHub repos with the most commits.',
	options: {
		model: 'claude-opus-4-6',
		mcpServers: { corsair: server },
	},
});

for await (const event of stream) {
	if ('result' in event) process.stdout.write(event.result);
}
