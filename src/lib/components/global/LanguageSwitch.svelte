<script lang="ts">
	import { page } from '$app/state';
	import { i18n } from '#lib/i18n';
	import { localeDetails, locales, localizePath, stripLocale } from '#lib/i18n/locales';
	import { withBase, withoutBase } from '#lib/utils/paths';

	const others = $derived(locales.filter((locale) => locale !== i18n.locale));
</script>

<!-- Links to this same page in the other language, keeping the scroll position and focus. -->
{#each others as locale (locale)}
	<a
		class="language-switch"
		href={withBase(localizePath(stripLocale(withoutBase(page.url.pathname)), locale))}
		hreflang={locale}
		lang={locale}
		title={localeDetails[locale].name}
		data-sveltekit-reset="false"
	>
		<span aria-hidden="true">{localeDetails[locale].short}</span>
		<span class="visually-hidden">{localeDetails[locale].name}</span>
	</a>
{/each}

<style>
	.language-switch {
		display: inline-grid;
		place-items: center;
		min-width: 2.5rem;
		min-height: 2.4rem;
		border-radius: var(--radius-s);
		color: var(--color-muted);
		font-size: var(--text-s);
		font-weight: 600;
		text-decoration: none;
	}

	.language-switch:hover {
		background: var(--color-surface-soft);
		color: var(--color-ink);
	}
</style>
