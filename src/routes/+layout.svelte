<script lang="ts">
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import '../styles/app.css';

	import favicon from '#lib/assets/favicon.svg';
	import ScrollTop from '#lib/components/global/ScrollTop.svelte';
	import SiteFooter from '#lib/components/global/SiteFooter.svelte';
	import SiteHeader from '#lib/components/global/SiteHeader.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} type="image/svg+xml" />
	<meta name="color-scheme" content="light dark" />
</svelte:head>

<a class="skip-link" href="#main">Skip to content</a>
<SiteHeader />
<main id="main" tabindex="-1">
	{@render children()}
</main>
<SiteFooter />
<ScrollTop />
