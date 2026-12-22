import type { DemoCriterion, DemoOption, Level, Reversibility } from '#lib/data/demo';

export function scoreFor(option: DemoOption, criterionId: string): number {
	return option.scores.find((score) => score.criterionId === criterionId)?.score ?? 0;
}

export function bestScore(options: DemoOption[], criterionId: string): number {
	return Math.max(...options.map((option) => scoreFor(option, criterionId)));
}

export function fitPercent(option: DemoOption, criteria: DemoCriterion[]): number {
	const maximum = criteria.reduce((total, criterion) => total + criterion.weight * 5, 0);
	if (maximum === 0) return 0;

	const earned = criteria.reduce(
		(total, criterion) => total + criterion.weight * scoreFor(option, criterion.id),
		0
	);

	return Math.round((earned / maximum) * 100);
}

export function levelTone(level: Level): 'good' | 'mid' | 'bad' {
	return level === 'low' ? 'good' : level === 'medium' ? 'mid' : 'bad';
}

export function reversibilityTone(value: Reversibility): 'good' | 'mid' | 'bad' {
	return value === 'easy' ? 'good' : value === 'moderate' ? 'mid' : 'bad';
}
