<script lang="ts">
	let {
		index,
		eyebrow,
		title,
		lede
	}: {
		index?: string;
		eyebrow: string;
		title: string;
		lede?: string;
	} = $props();
</script>

<header class="section-head">
	<p class="eyebrow">
		{#if index}
			<span class="eyebrow-num">{index}</span>
			<span class="eyebrow-sep" aria-hidden="true">/</span>
		{/if}
		{eyebrow}
	</p>
	<h2>{title}</h2>
	{#if lede}
		<p class="lede">{lede}</p>
	{/if}
</header>

<style>
	.eyebrow-num {
		color: var(--color-muted);
		font-weight: 500;
	}

	.eyebrow-sep {
		color: var(--color-faint);
	}
</style>
