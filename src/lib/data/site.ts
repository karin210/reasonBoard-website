export const site = {
	name: 'reasonBoard',
	version: '0.1.0-beta.1',
	tagline: 'See every option. Choose the path.',
	title: 'reasonBoard | See every option, choose the path',
	description:
		'reasonBoard is a local MCP server for AI coding agents. It models an engineering decision as an interactive page in your browser, with the options, a weighted comparison, architecture diagrams and a discussion, and returns your choice to the agent.',
	nav: [
		{ label: 'How it works', href: '/#how-it-works' },
		{ label: 'The page', href: '/#the-page' },
		{ label: 'Quick start', href: '/#quick-start' },
		{ label: 'Deep dives', href: '/#deep-dives' },
		{ label: 'Guide', href: '/guide' },
		{ label: 'FAQ', href: '/#faq' }
	],
	installCommand: 'npx reasonboard setup',
	registerCommand: 'claude mcp add --scope user reasonboard -- npx -y reasonboard',
	themeColor: {
		light: '#ffffff',
		dark: '#12161e'
	}
} as const;
