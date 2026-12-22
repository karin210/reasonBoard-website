export interface GuideSectionMeta {
	id: string;
	title: string;
	lede: string;
}

export const guideSections: GuideSectionMeta[] = [
	{
		id: 'top-bar',
		title: 'Top bar',
		lede: 'Three controls sit in the top bar. The status pill tells you where the agent is; Linked editor chooses where project files open; Stop task ends the whole task.'
	},
	{
		id: 'project-references',
		title: 'Project references',
		lede: 'When the agent mentions a file, a function or a type that exists in your project, the page turns it into a link that opens your editor at the right place.'
	},
	{
		id: 'option-cards',
		title: 'Option cards',
		lede: 'One card per option holds what you need to compare them: the summary, the trade-off badges, the weighted fit, the pros and cons, and a way into the option’s deep dive.'
	},
	{
		id: 'discussion-panel',
		title: 'Discussion panel',
		lede: 'The Discussion button opens a full-height panel on the right. It is one conversation for the decision, shared across every open page and tab.'
	},
	{
		id: 'context-picker',
		title: 'Context picker',
		lede: 'The pointer button next to Send turns the page into a picker, the way the browser’s inspector does. Pick an element or drag over text, and the agent suggests two questions about it.'
	},
	{
		id: 'deep-dives',
		title: 'Deep dives',
		lede: 'Dive into → opens a tab composed for that option on demand: its header, its main benefits, and the blocks that explain what choosing it would change.'
	},
	{
		id: 'decision-bar',
		title: 'Decision bar and endings',
		lede: 'The bar pinned at the bottom of every page holds your choice and Confirm decision. Once you confirm, it tells you the agent has your answer.'
	},
	{
		id: 'mcp-tools',
		title: 'MCP tools',
		lede: 'reasonBoard exposes five MCP tools. Three wait while you are in the view; the others record a choice made in the chat and hand the agent the block formats.'
	},
	{
		id: 'configuration',
		title: 'Configuration',
		lede: 'reasonBoard needs Node.js 20 or later and an MCP client that supports stdio servers. One command sets up your agents, and a few environment variables change how long it waits and which editor references open.'
	},
	{
		id: 'privacy-security',
		title: 'Privacy and security',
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
