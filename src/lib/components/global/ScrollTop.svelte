<script lang="ts">
	import { i18n } from '#lib/i18n';
	import Icon from './Icon.svelte';

	let scrollY = $state(0);
	let viewportHeight = $state(0);

	const visible = $derived(viewportHeight > 0 && scrollY > viewportHeight);

	function toTop() {
		// Smooth or instant: follows `scroll-behavior` in app.css, which respects reduced motion.
		window.scrollTo({ top: 0 });
		// The button hides at the top, so keyboard users continue from the header.
		document.querySelector<HTMLElement>('.site-header a')?.focus({ preventScroll: true });
	}
</script>

<svelte:window bind:scrollY bind:innerHeight={viewportHeight} />

<button class="scroll-top" type="button" aria-label={i18n.messages.scrollTop} data-visible={visible} onclick={toTop}>
	<Icon name="arrow-up" size={20} />
</button>

<style>
	.scroll-top {
		position: fixed;
		right: max(var(--gutter), env(safe-area-inset-right));
		bottom: max(var(--gutter), env(safe-area-inset-bottom));
		z-index: 40;
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		padding: 0;
		border: 1.5px solid var(--color-frame);
		border-radius: var(--radius-s);
		background: var(--color-background);
		color: var(--color-ink);
		cursor: pointer;
		opacity: 0;
		visibility: hidden;
		transition:
			opacity 160ms ease,
			visibility 160ms ease,
			color 160ms ease,
			border-color 160ms ease;
	}

	.scroll-top[data-visible='true'] {
		opacity: 1;
		visibility: visible;
	}

	.scroll-top:hover {
		border-color: var(--color-primary);
		color: var(--color-primary-text);
	}
</style>
