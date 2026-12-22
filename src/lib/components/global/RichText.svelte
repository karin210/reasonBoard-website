<script lang="ts">
	// Renders `code` and **bold** in translated strings, without injecting HTML.
	let { text }: { text: string } = $props();

	const parts = $derived(text.split(/(`[^`]+`|\*\*[^*]+\*\*)/).filter(Boolean));
</script>

{#each parts as part}{#if part.startsWith('`')}<code>{part.slice(1, -1)}</code
		>{:else if part.startsWith('**')}<strong>{part.slice(2, -2)}</strong>{:else}{part}{/if}{/each}
