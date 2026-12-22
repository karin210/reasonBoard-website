<script lang="ts">
	import { page } from '$app/state';
	import { site } from '#lib/data/site';
	import { features } from '#lib/data/features';
	import { faqItems } from '#lib/data/faq';

	let {
		title,
		description,
		path = page.url.pathname,
		noindex = false
	}: {
		title: string;
		description: string;
		path?: string;
		noindex?: boolean;
	} = $props();

	const origin = $derived(page.url.origin);
	const canonical = $derived(`${origin}${path}`);
	const ogImage = $derived(`${origin}/og.png`);
	const ogImageAlt = $derived(`${site.name} — ${site.tagline}`);

	const jsonLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@graph': [
				{
					'@type': 'WebSite',
					'@id': `${origin}/#website`,
					name: site.name,
					url: origin,
					description: site.description,
					inLanguage: 'en'
				},
				{
					'@type': 'SoftwareApplication',
					'@id': `${origin}/#app`,
					name: site.name,
					url: origin,
					applicationCategory: 'DeveloperApplication',
					operatingSystem: 'Windows, macOS, Linux',
					softwareVersion: site.version,
					description: site.description,
					featureList: features.map((feature) => feature.title)
				},
				{
					'@type': 'FAQPage',
					'@id': `${origin}/#faq`,
					mainEntity: faqItems.map((item) => ({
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
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:locale" content="en_US" />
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
