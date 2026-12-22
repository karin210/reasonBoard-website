export interface FaqItem {
	id: string;
	question: string;
	answer: string;
}

export const faqItems: FaqItem[] = [
	{
		id: 'local',
		question: 'Does my code leave my machine?',
		answer:
			'reasonBoard itself runs only on your machine. It binds to 127.0.0.1, uses a secret token per decision, keeps decisions in memory, and reads only files a deep dive lists — refusing secrets such as .env files. Your coding agent still talks to its model provider as usual; reasonBoard adds no cloud service and no account.'
	},
	{
		id: 'agent-decides',
		question: 'Can the agent make the decision for me?',
		answer:
			'No. The decision is your click in the browser, or a choice you make in the chat, which the agent records only after you confirm it. The agent can send a recommendation, but it is shown as a callout and never preselected.'
	},
	{
		id: 'timeout',
		question: 'What happens if I ignore the page?',
		answer:
			'The decision stays open as long as you need, and the agent keeps waiting. To talk to it in its chat instead, press Esc there: the view stays open, and saying “continue” takes the agent back to it. Stop task ends the whole task, and REASONBOARD_TIMEOUT_MS adds a time limit.'
	},
	{
		id: 'clients',
		question: 'Which MCP clients and agents work?',
		answer:
			'Any MCP client that supports stdio servers. npx reasonboard setup covers Claude Code, Codex, Cursor, OpenCode, Antigravity CLI, Gemini CLI, Cline CLI and Zed. VS Code, Windsurf and others can be registered by hand with npx -y reasonboard as the server command.'
	},
	{
		id: 'adr',
		question: 'Does reasonBoard write an ADR?',
		answer:
			'Not yet. Your choice comes back to the agent as the tool result. Structured output and ADR generation are planned.'
	},
	{
		id: 'npm',
		question: 'Is reasonBoard published on npm?',
		answer:
			'Yes, as a public beta: the package is reasonboard. Run npx reasonboard setup to register it with your coding agents; there is nothing to clone or build. The tools and settings may still change between versions.'
	},
	{
		id: 'areas',
		question: 'Which kinds of decisions does it fit?',
		answer:
			'Any area of software engineering. The example decisions cover frontend state and repository layout; the same option cards, topology diagrams and 16 deep-dive block kinds cover CI, infra, data pipelines, APIs, firmware and more.'
	},
	{
		id: 'editors',
		question: 'Which editors can open file references?',
		answer:
			'Zed, VS Code, Cursor, Windsurf, VSCodium and JetBrains IDEs. reasonBoard detects the editor when Claude Code runs in its terminal; the page also has a Linked editor picker, and REASONBOARD_EDITOR overrides detection.'
	},
	{
		id: 'offline',
		question: 'Does the decision page need the internet?',
		answer:
			'No. It is plain HTML, CSS and JavaScript with no framework and no CDN, served locally under a strict Content-Security-Policy, so it works offline. Your agent still needs its model connection to answer questions and prepare deep dives.'
	}
];
