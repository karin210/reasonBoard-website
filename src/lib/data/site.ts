export const site = {
	name: 'reasonBoard',
	version: '0.1.0-beta.1',
	tagline: 'Decisions you can see and click.',
	title: 'reasonBoard | Decisions you can see and click',
	description:
		'reasonBoard is a local MCP server for AI coding agents. It turns a project decision into an interactive browser page — option cards, weighted comparison, architecture diagrams and discussion — and returns your click to the agent in the same turn.',
	nav: [
		{ label: 'How it works', href: '/#how-it-works' },
		{ label: 'The page', href: '/#the-page' },
		{ label: 'Deep dives', href: '/#deep-dives' },
		{ label: 'Guide', href: '/guide' },
		{ label: 'Quick start', href: '/#quick-start' },
		{ label: 'FAQ', href: '/#faq' }
	],
	installCommand: 'npx reasonboard setup',
	registerCommand: 'claude mcp add --scope user reasonboard -- npx -y reasonboard',
	themeColor: {
		light: '#f6f6f3',
		dark: '#131315'
	}
} as const;
