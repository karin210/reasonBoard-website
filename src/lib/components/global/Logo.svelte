<script lang="ts">
	let { size = 28 }: { size?: number } = $props();
</script>

<svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false" class="logo">
	<rect width="32" height="32" rx="8" class="logo-bg" />
	<path
		d="M12 23V11M12 17c0-4 3-6 8-5.5"
		fill="none"
		stroke-width="3"
		stroke-linecap="round"
		stroke-linejoin="round"
		class="logo-mark"
	/>
</svg>

<style>
	.logo-bg {
		fill: var(--color-primary);
	}

	.logo-mark {
		stroke: var(--color-primary-ink);
	}
</style>
