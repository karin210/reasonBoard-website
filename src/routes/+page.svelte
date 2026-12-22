<script lang="ts">
	import Seo from '#lib/components/global/Seo.svelte';
	import DeepDives from '#lib/components/homepage/DeepDives.svelte';
	import Faq from '#lib/components/homepage/Faq.svelte';
	import Features from '#lib/components/homepage/Features.svelte';
	import Hero from '#lib/components/homepage/Hero.svelte';
	import HowItWorks from '#lib/components/homepage/HowItWorks.svelte';
	import Principles from '#lib/components/homepage/Principles.svelte';
	import QuickStart from '#lib/components/homepage/QuickStart.svelte';
	import { site } from '#lib/data/site';
</script>

<Seo title={site.title} description={site.description} />

<Hero />
<HowItWorks />
<Features />
<DeepDives />
<Principles />
<QuickStart />
<Faq />
