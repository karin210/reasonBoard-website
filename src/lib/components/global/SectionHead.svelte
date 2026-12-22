<script lang="ts">
	let { title, lede }: { title: string; lede?: string } = $props();
</script>

<header class="section-head">
	<h2>{title}</h2>
	{#if lede}
		<p class="lede">{lede}</p>
	{/if}
</header>
