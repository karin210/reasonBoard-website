<script lang="ts">
	import type { Snippet } from 'svelte';
	import { getGuideSection } from '#lib/data/guide';

	let { id, children }: { id: string; children: Snippet } = $props();

	const section = $derived(getGuideSection(id));
</script>

<section {id} class="guide-section">
	<header class="guide-section-head">
		<p class="eyebrow">
			<span class="eyebrow-num">{section.index}</span>
			<span class="eyebrow-sep" aria-hidden="true">/</span>
			{section.eyebrow}
		</p>
		<h2>{section.title}</h2>
		<p class="lede">{section.lede}</p>
	</header>
	{@render children()}
</section>

<style>
	.guide-section {
		padding-block: var(--space-xl);
		border-top: 1px solid var(--color-line);
	}

	.guide-section:first-child {
		padding-top: 0;
		border-top: 0;
	}

	.guide-section-head {
		max-width: 48rem;
		margin-bottom: var(--space-l);
	}

	.guide-section-head h2 {
		font-size: var(--text-2xl);
	}

	.eyebrow-num {
		color: var(--color-muted);
		font-weight: 500;
	}

	.eyebrow-sep {
		color: var(--color-faint);
	}
</style>
