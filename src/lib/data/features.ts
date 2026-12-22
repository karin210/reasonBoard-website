export type FeatureVisualKind =
	| 'cards'
	| 'matrix'
	| 'diagram'
	| 'discussion'
	| 'deepdive'
	| 'local';

export interface Feature {
	id: string;
	visual: FeatureVisualKind;
	title: string;
	body: string;
}

export const features: Feature[] = [
	{
		id: 'cards',
		visual: 'cards',
		title: 'Option cards, at a glance',
		body: 'Every option carries its summary, pros and cons, effort, risk, reversibility and a weighted fit score. The agent’s recommendation is tagged, never preselected.'
	},
	{
		id: 'matrix',
		visual: 'matrix',
		title: 'A weighted comparison',
		body: 'Criteria × options, with importance weights, 1–5 scores, one-line notes and the weighted fit row. The best score in each row gets a ring.'
	},
	{
		id: 'diagram',
		visual: 'diagram',
		title: 'Architecture as changes',
		body: 'The agent sends only what an option adds, modifies or removes. reasonBoard draws today and each option, marking new and dropped connections.'
	},
	{
		id: 'discussion',
		visual: 'discussion',
		title: 'A discussion, not a detour',
		body: 'Ask the agent questions beside the page. It reads your code before answering and can revise or add options. One conversation follows you across tabs.'
	},
	{
		id: 'deepdive',
		visual: 'deepdive',
		title: 'Deep dives per option',
		body: 'Open any option in its own tab. The agent composes the page from 16 block kinds — graphs, metrics, trees, sequences, risks, real files — for this decision.'
	},
	{
		id: 'local',
		visual: 'local',
		title: 'Local and private',
		body: 'Everything runs on 127.0.0.1 behind a per-decision secret token. Decisions live in memory, agent text is rendered as text, and only exact files are served.'
	}
];
