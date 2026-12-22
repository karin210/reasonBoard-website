<script lang="ts">
	import { demoDecision } from '#lib/data/demo';
	import { fitPercent, levelTone, reversibilityTone } from '#lib/utils/decision';
	import GuideSection from './GuideSection.svelte';

	const sample = demoDecision.options[0];
	const fit = fitPercent(sample, demoDecision.criteria);
</script>

<GuideSection id="option-cards">
	<div class="cards-layout">
		<div class="guide-prose">
			<p>
				Every option is a standard radio button inside a card. Click a card or press
				<kbd>1</kbd>–<kbd>6</kbd> to select it; <kbd>Tab</kbd> moves focus to the group and the arrow
				keys move the selection. Selecting a card highlights its column in the comparison and switches
				the diagram to that option.
			</p>

			<h3>What is on a card</h3>
			<ul>
				<li>
					<strong>Name and summary</strong> — what the option is and what choosing it means in
					practice.
				</li>
				<li>
					<strong>Tags</strong> — <em>Recommended</em> for the agent’s pick, and <em>New</em> or
					<em>Updated</em> when the agent revised it during the discussion.
				</li>
				<li>
					<strong>Effort, risk and reversibility</strong> — badges coloured by level, from low to
					high and easy to hard.
				</li>
				<li>
					<strong>Weighted fit</strong> — the option’s scores, weighted by criterion importance, as
					a percentage.
				</li>
				<li>
					<strong>Pros (+) and cons (−)</strong> — the short case for and against the option.
				</li>
				<li>
					<strong>Dive into →</strong> — opens the option’s
					<a href="#deep-dives">deep dive</a> in its own named tab, with its status next to the
					link: <em>Preparing deep dive…</em> or <em>Deep dive ready</em>.
				</li>
			</ul>

			<p>
				The agent’s recommendation is only a tag on the card; it is never preselected. Only your
				click chooses an option.
			</p>
		</div>

		<figure class="card-sample">
			<div class="card-sample-body" aria-hidden="true">
				<div class="card-sample-head">
					<h3>{sample.name}</h3>
					<span class="tag">Recommended</span>
				</div>
				<p class="card-sample-summary">{sample.summary}</p>
				<div class="card-sample-badges">
					<span class="badge badge-{levelTone(sample.effort)}">Effort {sample.effort}</span>
					<span class="badge badge-{levelTone(sample.risk)}">Risk {sample.risk}</span>
					<span class="badge badge-{reversibilityTone(sample.reversibility)}">
						Reversible {sample.reversibility}
					</span>
				</div>
				<div class="card-sample-fit">
					<span>Weighted fit</span>
					<strong>{fit}%</strong>
				</div>
				<ul class="card-sample-pros">
					{#each sample.pros as pro}
						<li><span>+</span> {pro}</li>
					{/each}
				</ul>
				<ul class="card-sample-cons">
					{#each sample.cons as con}
						<li><span>−</span> {con}</li>
					{/each}
				</ul>
				<p class="card-sample-dive">Dive into →</p>
			</div>
			<figcaption>An illustrative option card, using the example decision from the demo.</figcaption>
		</figure>
	</div>
</GuideSection>

<style>
	.cards-layout {
		display: grid;
		gap: var(--space-l);
		align-items: start;
	}

	.card-sample {
		margin: 0;
		padding: var(--space-m);
		border: 1px solid var(--color-line);
		border-radius: var(--radius-l);
		background: var(--color-surface);
		box-shadow: var(--shadow-sm);
	}

	.card-sample-head {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: var(--space-xs);
	}

	.card-sample-head h3 {
		font-size: var(--text-m);
	}

	.card-sample-summary {
		margin-top: 0.35rem;
		color: var(--color-muted);
		font-size: var(--text-s);
	}

	.card-sample-badges {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem;
		margin-top: var(--space-s);
	}

	.card-sample-fit {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--space-s);
		margin-top: var(--space-s);
		padding-top: var(--space-s);
		border-top: 1px dashed var(--color-line);
		color: var(--color-muted);
		font-size: var(--text-s);
	}

	.card-sample-fit strong {
		color: var(--color-ink);
		font-family: var(--font-display);
		font-size: var(--text-l);
	}

	.card-sample-pros,
	.card-sample-cons {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		margin: var(--space-s) 0 0;
		padding: 0;
		list-style: none;
		color: var(--color-muted);
		font-size: var(--text-xs);
	}

	.card-sample-pros li,
	.card-sample-cons li {
		display: flex;
		gap: 0.35rem;
	}

	.card-sample-pros span {
		color: var(--color-good);
		font-weight: 700;
	}

	.card-sample-cons span {
		color: var(--color-bad);
		font-weight: 700;
	}

	.card-sample-dive {
		margin-top: var(--space-s);
		padding-top: var(--space-s);
		border-top: 1px solid var(--color-line);
		color: var(--color-primary);
		font-size: var(--text-s);
		font-weight: 600;
	}

	.card-sample figcaption {
		margin-top: var(--space-s);
		color: var(--color-muted);
		font-size: var(--text-xs);
	}

	@media (min-width: 64rem) {
		.cards-layout {
			grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
		}
	}
</style>
