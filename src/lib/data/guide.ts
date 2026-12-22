export interface GuideSectionMeta {
	id: string;
	index: string;
	eyebrow: string;
	title: string;
	lede: string;
}

export const guideSections: GuideSectionMeta[] = [
	{
		id: 'top-bar',
		index: '01',
		eyebrow: 'Top bar',
		title: 'Stop task, Linked editor and the status pill.',
		lede: 'Three controls sit in the top bar. The status pill tells you where the agent is; Linked editor chooses where project files open; Stop task ends the whole task.'
	},
	{
		id: 'project-references',
		index: '02',
		eyebrow: 'Project references',
		title: 'Paths, symbols and folders that take you there.',
		lede: 'When the agent mentions a file, a function or a type that exists in your project, the page turns it into a link that opens your editor at the right place.'
	},
	{
		id: 'option-cards',
		index: '03',
		eyebrow: 'Option cards',
		title: 'Each option, at a glance.',
		lede: 'One card per option holds what you need to compare them: the summary, the trade-off badges, the weighted fit, the pros and cons, and a way into the option’s deep dive.'
	},
	{
		id: 'discussion-panel',
		index: '04',
		eyebrow: 'Discussion panel',
		title: 'Ask the agent while you read.',
		lede: 'The Discussion button opens a full-height panel on the right. It is one conversation for the decision, shared across every open page and tab.'
	},
	{
		id: 'context-picker',
		index: '05',
		eyebrow: 'Context picker',
		title: 'Point at the page, ask about that.',
		lede: 'The pointer button next to Send turns the page into a picker, the way the browser’s inspector does. Pick an element or drag over text, and the agent suggests two questions about it.'
	},
	{
		id: 'deep-dives',
		index: '06',
		eyebrow: 'Deep dives',
		title: 'A whole page for one option.',
		lede: 'Dive into → opens a tab composed for that option on demand: its header, its main benefits, and the blocks that explain what choosing it would change.'
	},
	{
		id: 'decision-bar',
		index: '07',
		eyebrow: 'Decision bar & endings',
		title: 'Make the call, or answer in the chat.',
		lede: 'The bar pinned at the bottom of every page holds your choice and Confirm decision. Once you confirm, it tells you the agent has your answer.'
	},
	{
		id: 'mcp-tools',
		index: '08',
		eyebrow: 'MCP tools',
		title: 'What your agent calls, and what comes back.',
		lede: 'reasonBoard exposes five MCP tools. Three wait while you are in the view; the others record a choice made in the chat and hand the agent the block formats.'
	},
	{
		id: 'configuration',
		index: '09',
		eyebrow: 'Configuration',
		title: 'Set it up, allow it, tune it.',
		lede: 'reasonBoard needs Node.js 20 or later and an MCP client that supports stdio servers. One command sets up your agents, and a few environment variables change how long it waits and which editor references open.'
	},
	{
		id: 'privacy-security',
		index: '10',
		eyebrow: 'Privacy & security',
		title: 'Local by default, careful with agent text.',
		lede: 'The server listens on your machine only, guards every request with a per-decision token, and renders everything the agent writes as text, never as HTML.'
	}
];

export function getGuideSection(id: string): GuideSectionMeta {
	const section = guideSections.find((item) => item.id === id);

	if (!section) {
		throw new Error(`Unknown guide section: ${id}`);
	}

	return section;
}
