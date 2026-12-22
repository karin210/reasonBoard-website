<script lang="ts">
	import Icon from '#lib/components/global/Icon.svelte';
	import SectionHead from '#lib/components/global/SectionHead.svelte';
	import { faqItems } from '#lib/data/faq';
</script>

<section id="faq" class="section">
	<div class="container faq-grid">
		<SectionHead
			index="05"
			eyebrow="FAQ"
			title="The questions developers ask first."
			lede="Short answers about privacy, timeouts, clients and what reasonBoard does not do yet."
		/>

		<div class="faq-list">
			{#each faqItems as item (item.id)}
				<details class="faq-item">
					<summary>
						<span>{item.question}</span>
						<Icon name="plus" size={18} />
					</summary>
					<div class="faq-answer">
						<p>{item.answer}</p>
					</div>
				</details>
			{/each}

			<p class="faq-more">
				The full security model, tool schemas and configuration live in the reasonBoard repository’s
				<code>docs/</code> folder.
			</p>
		</div>
	</div>
</section>

<style>
	.faq-grid {
		display: grid;
		gap: var(--space-xl);
		align-items: start;
	}

	.faq-list {
		border-top: 1px solid var(--color-line);
	}

	.faq-item {
		border-bottom: 1px solid var(--color-line);
	}

	.faq-item summary {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-s);
		padding-block: var(--space-s);
		font-family: var(--font-display);
		font-size: var(--text-l);
		font-weight: 600;
		line-height: 1.3;
		cursor: pointer;
		list-style: none;
	}

	.faq-item summary::-webkit-details-marker {
		display: none;
	}

	.faq-item summary :global(svg) {
		flex: none;
		color: var(--color-muted);
		transition: transform 160ms ease;
	}

	.faq-item[open] summary :global(svg) {
		color: var(--color-primary);
		transform: rotate(45deg);
	}

	.faq-answer {
		max-width: 58ch;
		padding-bottom: var(--space-m);
	}

	.faq-answer p {
		color: var(--color-muted);
		font-size: var(--text-s);
	}

	.faq-more {
		margin-top: var(--space-m);
		color: var(--color-muted);
		font-size: var(--text-xs);
	}

	@media (min-width: 60rem) {
		.faq-grid {
			grid-template-columns: minmax(0, 0.75fr) minmax(0, 1.25fr);
		}

		.faq-grid :global(.section-head) {
			margin-bottom: 0;
		}
	}
</style>
