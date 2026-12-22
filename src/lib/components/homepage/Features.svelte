<script lang="ts">
	import SectionHead from '#lib/components/global/SectionHead.svelte';
	import { features } from '#lib/data/features';
	import FeatureVisual from './FeatureVisual.svelte';
</script>

<section id="the-page" class="section">
	<div class="container">
		<SectionHead
			index="02"
			eyebrow="The decision page"
			title="One page, built for deciding."
			lede="Option cards, a weighted matrix, diagrams of what changes, a discussion panel and deep dives. Everything the agent sends is validated before it reaches the page."
		/>

		<div class="feature-grid">
			{#each features as feature (feature.id)}
				<article class="feature-card">
					<div class="feature-visual">
						<FeatureVisual kind={feature.visual} />
					</div>
					<div class="feature-copy">
						<h3>{feature.title}</h3>
						<p>{feature.body}</p>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<style>
	.feature-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
		gap: var(--space-m);
	}

	.feature-card {
		display: flex;
		flex-direction: column;
		gap: var(--space-s);
		padding: var(--space-m);
		border: 1px solid var(--color-line);
		border-radius: var(--radius-l);
		background: var(--color-surface);
		box-shadow: var(--shadow-sm);
	}

	.feature-visual {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 12rem;
		padding: var(--space-s);
		border: 1px solid var(--color-line);
		border-radius: var(--radius-m);
		background: var(--color-surface-soft);
	}

	.feature-copy h3 {
		font-size: var(--text-l);
	}

	.feature-copy p {
		margin-top: 0.35rem;
		color: var(--color-muted);
		font-size: var(--text-s);
	}
</style>
