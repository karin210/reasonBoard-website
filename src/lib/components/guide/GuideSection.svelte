<script lang="ts">
	import type { Snippet } from 'svelte';
	import { getGuideSection } from '#lib/data/guide';
	import { i18n } from '#lib/i18n';

	let { id, children }: { id: string; children: Snippet } = $props();

	const section = $derived(getGuideSection(id, i18n.locale));
</script>

<section {id} class="guide-section">
	<header class="guide-section-head">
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
</style>
