export interface BlockKind {
	name: string;
	description: string;
}

export const blockKindDetails: BlockKind[] = [
	{ name: 'Impact', description: 'Trade-offs as diverging bars' },
	{ name: 'Metrics', description: 'Today vs after, with the change' },
	{ name: 'Chart', description: 'Grouped bars, one to three series' },
	{ name: 'Graph', description: 'Boxes and arrows, changes marked' },
	{ name: 'Tree', description: 'Repository or module hierarchy' },
	{ name: 'Sequence', description: 'Participants and messages' },
	{ name: 'Entities', description: 'Schemas, events and payloads' },
	{ name: 'Table', description: 'Endpoints, ownership, config' },
	{ name: 'Timeline', description: 'Phases in order, no durations' },
	{ name: 'Risks', description: 'Likelihood × impact and mitigations' },
	{ name: 'Files', description: 'Real files next to the changes' },
	{ name: 'Code', description: 'A before / after snippet' },
	{ name: 'Wireframes', description: 'Example screens, before / after' },
	{ name: 'Steps', description: 'Journeys and runbooks' },
	{ name: 'Areas', description: 'Which parts of the codebase change' },
	{ name: 'Text', description: 'A short note or warning' }
];
