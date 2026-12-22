<script lang="ts">
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import '../styles/app.css';

	import favicon from '#lib/assets/favicon.svg';
	import ScrollTop from '#lib/components/global/ScrollTop.svelte';
	import SiteFooter from '#lib/components/global/SiteFooter.svelte';
	import SiteHeader from '#lib/components/global/SiteHeader.svelte';
	import { i18n } from '#lib/i18n';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	// The server sets `lang` (hooks.server.ts); this keeps it right after client-side navigation.
	$effect(() => {
		document.documentElement.lang = i18n.locale;
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} type="image/svg+xml" />
	<meta name="color-scheme" content="light dark" />
</svelte:head>

<a class="skip-link" href="#main">{i18n.messages.header.skip}</a>
<SiteHeader />
<main id="main" tabindex="-1">
	{@render children()}
</main>
<SiteFooter />
<ScrollTop />
