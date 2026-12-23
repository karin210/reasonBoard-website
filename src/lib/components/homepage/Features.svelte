<script lang="ts">
	import SectionHead from '#lib/components/global/SectionHead.svelte';
	import { features } from '#lib/data/features';
	import { i18n } from '#lib/i18n';
	import FeatureVisual from './FeatureVisual.svelte';
</script>

<section id="the-page" class="section">
	<div class="container">
		<SectionHead
			title={i18n.messages.features.title} lede={i18n.messages.features.lede}
		/>

		<div class="feature-grid">
			{#each features[i18n.locale] as feature (feature.id)}
				<article class="feature" data-feature={feature.id}>
					<div class="feature-copy">
						<h3>{feature.title}</h3>
						<p>{feature.body}</p>
					</div>
					<div class="feature-visual">
						<FeatureVisual kind={feature.visual} />
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<style>
	.feature-grid {
		display: grid;
		gap: var(--space-xl) var(--space-l);
	}

	.feature {
		display: flex;
		flex-direction: column;
		gap: var(--space-m);
		min-width: 0;
		padding-top: var(--space-s);
		border-top: 1.5px solid var(--color-frame);
	}

	.feature-visual {
		display: flex;
		flex: 1;
		align-items: center;
		justify-content: center;
		min-width: 0;
		padding: var(--space-m);
		border-radius: var(--radius-m);
		background: var(--color-surface-soft);
	}

	.feature-visual :global(.visual) {
		max-width: 30rem;
	}

	.feature-copy h3 {
		font-size: var(--text-xl);
	}

	.feature-copy p {
		margin-top: 0.5rem;
		max-width: 56ch;
		color: var(--color-muted);
		font-size: var(--text-m);
	}

	@media (min-width: 60rem) {
		.feature-grid {
			grid-template-columns: repeat(12, minmax(0, 1fr));
		}

		.feature {
			grid-column: span 5;
		}

		.feature[data-feature='diagram'],
		.feature[data-feature='discussion'] {
			grid-column: span 7;
		}

		.feature[data-feature='matrix'],
		.feature[data-feature='on-demand'],
		.feature[data-feature='local'] {
			display: grid;
			grid-column: 1 / -1;
			grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
			gap: var(--space-l);
		}

		.feature[data-feature='matrix'] :global(.visual),
		.feature[data-feature='on-demand'] :global(.visual) {
			max-width: 36rem;
		}
	}
</style>
