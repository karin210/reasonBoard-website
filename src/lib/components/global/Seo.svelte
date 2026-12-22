<script lang="ts">
	import { page } from '$app/state';
	import {
		defaultLocale,
		localeDetails,
		locales,
		localizePath,
		stripLocale,
		type Locale
	} from '#lib/i18n/locales';
	import { site } from '#lib/data/site';
	import { features } from '#lib/data/features';
	import { faqItems } from '#lib/data/faq';
	import { i18n } from '#lib/i18n';
	import { withBase, withoutBase } from '#lib/utils/paths';

	let {
		title,
		description,
		noindex = false
	}: {
		title: string;
		description: string;
		noindex?: boolean;
	} = $props();

	const origin = $derived(page.url.origin);
	const canonical = $derived(`${origin}${page.url.pathname}`);
	const home = $derived(`${origin}${i18n.href('/')}`);
	const t = $derived(i18n.messages.site);
	const ogImage = $derived(`${origin}${withBase('/og.png')}`);
	const ogImageAlt = $derived(`${site.name} — ${t.tagline}`);

	const jsonLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@graph': [
				{
					'@type': 'WebSite',
					'@id': `${home}#website`,
					name: site.name,
					url: home,
					description: t.description,
					inLanguage: i18n.locale
				},
				{
					'@type': 'SoftwareApplication',
					'@id': `${home}#app`,
					name: site.name,
					url: home,
					applicationCategory: 'DeveloperApplication',
					operatingSystem: 'Windows, macOS, Linux',
					softwareVersion: site.version,
					description: t.description,
					featureList: features[i18n.locale].map((feature) => feature.title)
				},
				{
					'@type': 'FAQPage',
					'@id': `${home}#faq`,
					inLanguage: i18n.locale,
					mainEntity: faqItems[i18n.locale].map((item) => ({
						'@type': 'Question',
						name: item.question,
						acceptedAnswer: {
							'@type': 'Answer',
							text: item.answer
						}
					}))
				}
			]
		}).replace(/</g, '\\u003c')
	);

	function alternateUrl(locale: Locale): string {
		const path = localizePath(stripLocale(withoutBase(page.url.pathname)), locale);
		return `${origin}${withBase(path)}`;
	}
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	{#if !noindex}
		{#each locales as locale (locale)}
			<link rel="alternate" hreflang={locale} href={alternateUrl(locale)} />
		{/each}
		<link rel="alternate" hreflang="x-default" href={alternateUrl(defaultLocale)} />
	{/if}
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:locale" content={localeDetails[i18n.locale].openGraph} />
	{#each locales.filter((locale) => locale !== i18n.locale) as locale (locale)}
		<meta property="og:locale:alternate" content={localeDetails[locale].openGraph} />
	{/each}
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={ogImageAlt} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={ogImage} />
	<meta name="twitter:image:alt" content={ogImageAlt} />
	{#if noindex}
		<meta name="robots" content="noindex, nofollow" />
	{/if}
	<meta name="theme-color" content={site.themeColor.light} media="(prefers-color-scheme: light)" />
	<meta name="theme-color" content={site.themeColor.dark} media="(prefers-color-scheme: dark)" />
	{@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>
