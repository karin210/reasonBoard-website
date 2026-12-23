export const en = {
	site: {
		tagline: 'See every option. Choose the path.',
		title: 'reasonBoard | See every option, choose the path',
		description:
			'reasonBoard is a local MCP server for AI coding agents. It models an engineering decision as an interactive page in your browser, with the options, a weighted comparison, architecture diagrams and a discussion, and returns your choice to the agent.'
	},
	header: {
		skip: 'Skip to content',
		home: 'reasonBoard home',
		main: 'Main',
		mobile: 'Mobile',
		menu: 'Menu',
		install: 'Install',
		installLong: 'Install reasonBoard',
		nav: {
			howItWorks: 'How it works',
			page: 'The page',
			quickStart: 'Quick start',
			deepDives: 'Deep dives',
			guide: 'Guide',
			faq: 'FAQ'
		}
	},
	footer: {
		note: 'A local MCP server for coding agents. No accounts, no cloud.',
		product: 'Product',
		howItWorks: 'How it works',
		page: 'The decision page',
		deepDives: 'Deep dives',
		guide: 'Guide',
		principles: 'Its three rules',
		start: 'Get started',
		quickStart: 'Quick start',
		faq: 'FAQ',
		sitemap: 'Sitemap',
		kind: 'MCP server for coding agents',
		local: 'Runs locally on 127.0.0.1'
	},
	projectLinks: {
		github: 'reasonBoard on GitHub',
		npm: 'reasonBoard on npm'
	},
	scrollTop: 'Scroll to top',
	copy: {
		copy: 'Copy',
		copied: 'Copied',
		failed: 'Select and copy',
		copyLabel: 'Copy to clipboard',
		copiedLabel: 'Copied to clipboard',
		failedLabel: 'Could not copy. Select the text and copy it manually.',
		terminal: 'Terminal'
	},
	error: {
		notFound: {
			title: 'Page not found',
			description:
				'This page does not exist. Go back to the reasonBoard homepage to see how the local MCP decision page works.',
			lede: 'The link may be old, or the page may have moved. The homepage has everything about reasonBoard.'
		},
		generic: {
			title: 'Something went wrong',
			description:
				'reasonBoard could not load this page. Go back to the homepage or the quick start.',
			lede: 'Try again from the homepage. If the problem continues, the site may be rebuilding.'
		},
		back: 'Back to reasonBoard',
		quickStart: 'Quick start'
	},
	hero: {
		title: 'Visualize software decisions.',
		titleStrong: 'Understand faster.',
		lede: 'An MCP server that models your software engineering decisions. Instead of answering with a wall of text, your coding agent shows you what you want to know: options side by side, weighted scores and architecture diagrams, on a page that’s comfortable to explore.',
		install: 'Install reasonBoard',
		how: 'See how it works',
		facts: {
			local: 'Runs locally on 127.0.0.1',
			memory: 'Decisions stay in memory',
			you: 'Only you decide'
		},
		demoCaption:
			'A working demo, simplified. The real page adds the comparison, diagrams, deep dives and discussion.'
	},
	demo: {
		label: 'Interactive demo of the reasonBoard decision page',
		local: 'Local',
		status: 'Agent waiting for you',
		eyebrow: 'Decision needed',
		recommendationLabel: 'Agent recommendation',
		recommends: 'Agent recommends',
		choose: 'Choose an option',
		recommended: 'Recommended',
		effort: 'Effort',
		risk: 'Risk',
		reversible: 'Reversible',
		levels: { low: 'low', medium: 'medium', high: 'high' },
		reversibility: { easy: 'easy', moderate: 'moderate', hard: 'hard' },
		fit: 'Weighted fit',
		sent: 'Decision sent to the agent',
		again: 'Try again',
		note: 'The agent receives this as the tool result. It documents the decision, then asks before changing your project.',
		yourChoice: 'Your choice',
		select: 'Select an option',
		confirm: 'Submit decision'
	},
	howItWorks: {
		title: 'How a question becomes a decision',
		lede: 'reasonBoard doesn’t decide for you. It puts the options where you can compare them, then returns one answer to the agent.',
		useCase: {
			title: 'An example: one monorepo or two repos?',
			lede: 'A shop keeps its web app and its API in separate repos, and the shared types drift apart. Its developer asks the agent what to do.',
			terminalTitle: 'Coding agent, in the terminal',
			prompt: 'Should shop-web and shop-api become one monorepo, or stay as two repos?',
			research: 'I’ll check how the two repos share types and deploy.',
			researchDetail: 'Read shop-web/types/api.ts, shop-api/internal/http',
			opening:
				'I’ve opened the comparison in your browser and I’ll wait for your answer there. Press Esc to talk to me here first.',
			openingDetail: 'reasonboard · request_decision',
			waiting: 'Waiting for your choice…',
			terminalCaption: '**1. You ask in your terminal.** The agent reads the code and calls reasonBoard.',
			viewCaption:
				'**2. The decision opens in your browser.** The real view, with the options, their scores and the agent’s recommendation.',
			viewAlt:
				'The reasonBoard decision view: the context, the agent’s recommendation to keep separate repos and generate the client, and two option cards with effort, risk, reversibility, pros and a weighted fit of 89% and 69%. The bar below has the decision record switch, an optional reason and the choice.',
			diagramCaption:
				'**3. You see what would change.** Further down the same page: what the recommended option adds and removes.',
			diagramAlt:
				'Diagram of the repositories and CI with the recommended option: openapi.yaml and a generated API client are added, and the copied types file is removed.',
			enlarge: 'Open the image at full size'
		}
	},
	features: {
		title: 'What the decision page shows',
		lede: 'Everything the agent sends is validated before it reaches the page.',
		visual: {
			criterion: 'Criterion',
			stay: 'Stay',
			components: 'components',
			removed: 'removed',
			added: 'added',
			derivedAdded: 'derived · added',
			diagramNote: 'vs today: 1 removed · 2 added · 3 new connections',
			discussion: 'Discussion',
			topics: '2 topics',
			question: 'Why is migration cost a 2?',
			questionMeta: 'You · just now',
			answer:
				'It touches ~40 components. The rewrite can go store by store, starting with `cartStore`.',
			answerMeta: 'Agent · read `src/stores/cart.ts`',
			ask: 'Ask about this option…',
			chips: ['Minimal re-renders', 'Derived atoms', 'Suspense-ready'],
			connected: 'connected',
			localFacts: ['192-bit token', 'in memory', '127.0.0.1 only'],
			onDemand: {
				reference: 'Reference: #1',
				question: 'How would each one affect our tests?',
				tag: 'New',
				rows: [
					['New dependency', 'None', 'jotai'],
					['Derived totals', 'Manual', 'Derived atoms'],
					['Testing', 'Reset stores between tests', 'Fresh store per test']
				]
			}
		}
	},
	quickStart: {
		title: 'Set it up with one command',
		lede: 'Then ask your agent for a decision, in any project.',
		requirements: {
			title: 'Check the requirements',
			body: 'Node.js 20 or later, and a coding agent that supports stdio MCP servers. Your projects can be in any language.'
		},
		setup: {
			title: 'Set up your agents',
			codeLabel: 'In your terminal',
			note: 'It finds your coding agents, shows what it would change and asks before registering reasonBoard for all your projects. Allowing its tools, so the agent doesn’t ask before every call, is a separate, optional question.'
		},
		ask: {
			title: 'Ask for a decision',
			label: 'Try this prompt',
			prompt: "I'm not sure whether to keep X or move to Y. Show me the options in reasonBoard.",
			note: 'Start a new session of your agent first. The view also opens by itself when an answer compares engineering paths.'
		},
		tips: {
			title: 'Good to know',
			items: [
				'**See the changes first.** `npx reasonboard setup --dry-run` shows what it would do and stops.',
				'**No timeout by default.** The agent waits as long as you need. Set `REASONBOARD_TIMEOUT_MS` to add a limit.',
				'**Headless machine?** Set `REASONBOARD_NO_OPEN`; the decision URL arrives in the first progress message.',
				'**Check the connection.** In Claude Code, `claude mcp list` should say `✔ Connected`.',
				'**Changed your mind?** `npx reasonboard uninstall` takes reasonBoard out of your agents, after asking.'
			]
		},
		agents: {
			title: 'Which agents it covers',
			body: 'Setup covers Claude Code, Codex, Cursor, OpenCode, Antigravity CLI, Gemini CLI, Cline CLI and Zed. In any other client with stdio support, such as VS Code or Windsurf, register `npx -y reasonboard` as the server command.'
		},
		cloud: {
			title: 'No cloud, no account',
			body: 'The page is served from `127.0.0.1`, behind a secret token per decision. Decisions live in memory only.'
		}
	},
	deepDives: {
		title: 'A deep dive for every option',
		lede: 'Open an option in its own tab and the agent breaks down what choosing it would mean for this project, mostly as charts and diagrams.',
		points: [
			'Composed for this option, not filled from a fixed template.',
			'16 block kinds, from graphs and sequences to metrics, risks, files and wireframes.',
			'Files read from disk: today’s code next to the agent’s changes.',
			'One tab per option, so two futures can sit side by side.'
		],
		windowTitle: 'Deep dive',
		windowTag: 'Option 2 of 2',
		benefits: ['Atom-level re-renders', 'Derived atoms', 'React 19 Suspense'],
		metrics: 'Metrics',
		churn: 'Re-render churn',
		bundle: 'Bundle size',
		layout: 'Repository layout',
		foot: 'Prepared on demand by the agent, from your real project files.',
		caption: 'An example deep dive for one option. The agent chooses the blocks.',
		kindsTitle: 'The 16 block kinds',
		kindsBody: 'The agent picks the ones that explain this decision.'
	},
	principles: { title: 'Three rules it always follows' },
	faq: {
		title: 'Frequently asked questions',
		lede: 'Privacy, timeouts, agents, and what reasonBoard doesn’t do yet.',
		more: 'The full security model, tool schemas and configuration live in the reasonBoard repository’s `docs/` folder.'
	},
	guide: {
		seoTitle: 'Guide | reasonBoard',
		seoDescription:
			'Learn how to use reasonBoard: option cards, project references, the discussion panel, the context picker, deep dives, decision records, the MCP tools, configuration and security.',
		title: 'How to use reasonBoard',
		lede: 'A practical tour of the page reasonBoard opens in your browser and the tools behind it: how to read the options, open your editor from a reference, ask the agent questions, export a section as an image and finish the decision.',
		quickStart: 'Quick start',
		demo: 'Try the demo',
		toc: 'On this page'
	}
};

export type Messages = typeof en;
