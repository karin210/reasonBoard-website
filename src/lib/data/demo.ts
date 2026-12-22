export type Level = 'low' | 'medium' | 'high';
export type Reversibility = 'easy' | 'moderate' | 'hard';

export interface DemoScore {
	criterionId: string;
	score: number;
	note?: string;
}

export interface DemoOption {
	id: string;
	name: string;
	summary: string;
	pros: string[];
	cons: string[];
	effort: Level;
	risk: Level;
	reversibility: Reversibility;
	scores: DemoScore[];
}

export interface DemoCriterion {
	id: string;
	name: string;
	weight: number;
}

export interface DemoDecision {
	title: string;
	context: string;
	criteria: DemoCriterion[];
	options: DemoOption[];
	recommendation: {
		optionId: string;
		rationale: string;
	};
}

export const demoDecision: DemoDecision = {
	title: 'Choose the state layer: stay on zustand or migrate to jotai',
	context:
		'3 zustand stores used by ~40 components. cartStore mixes server data with UI state; derived totals are manual useMemo.',
	criteria: [
		{ id: 'rerenders', name: 'Re-render granularity', weight: 4 },
		{ id: 'migration-cost', name: 'Migration cost', weight: 5 },
		{ id: 'derived-state', name: 'Derived state ergonomics', weight: 3 },
		{ id: 'familiarity', name: 'Team familiarity', weight: 2 }
	],
	options: [
		{
			id: 'stay-zustand',
			name: 'Stay on zustand, split stores',
			summary:
				'Keep zustand but split cartStore into server and UI slices, with selectors everywhere.',
			pros: ['No new dependency', 'Team already knows it', 'Incremental, low-risk refactor'],
			cons: ['Selector discipline needs review', 'Derived state stays manual'],
			effort: 'low',
			risk: 'low',
			reversibility: 'easy',
			scores: [
				{ criterionId: 'rerenders', score: 3 },
				{ criterionId: 'migration-cost', score: 5 },
				{ criterionId: 'derived-state', score: 2 },
				{ criterionId: 'familiarity', score: 5 }
			]
		},
		{
			id: 'jotai',
			name: 'Migrate to jotai',
			summary: 'Replace the stores with atoms; derived values become derived atoms.',
			pros: [
				'Atom-level subscriptions, minimal re-renders',
				'Derived atoms replace ad-hoc useMemo',
				'Fits React 19 Suspense'
			],
			cons: ['~40 components to rewrite', 'The team must learn atom patterns'],
			effort: 'high',
			risk: 'medium',
			reversibility: 'hard',
			scores: [
				{ criterionId: 'rerenders', score: 5 },
				{ criterionId: 'migration-cost', score: 2 },
				{ criterionId: 'derived-state', score: 5 },
				{ criterionId: 'familiarity', score: 2 }
			]
		}
	],
	recommendation: {
		optionId: 'stay-zustand',
		rationale:
			'The re-render problem comes from store shape, not the library. Splitting cartStore fixes most of it at a fraction of the migration cost.'
	}
};
