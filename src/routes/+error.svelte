<script lang="ts">
	import { page } from '$app/state';
	import Icon from '#lib/components/global/Icon.svelte';
	import Seo from '#lib/components/global/Seo.svelte';
	import { i18n } from '#lib/i18n';

	const t = $derived(i18n.messages.error);
	const copy = $derived(page.status === 404 ? t.notFound : t.generic);
</script>

<Seo title={`${copy.title} | reasonBoard`} description={copy.description} noindex />

<section class="section error-section">
	<div class="container error-inner">
		<h1>{copy.title}</h1>
		<p class="lede">
			{copy.lede}
		</p>
		<div class="error-actions">
			<a class="btn btn-primary" href={i18n.href('/')}>
				{t.back}
				<Icon name="arrow-right" size={18} />
			</a>
			<a class="btn btn-secondary" href={i18n.href('/#quick-start')}>{t.quickStart}</a>
		</div>
	</div>
</section>

<style>
	.error-section {
		min-height: 60svh;
		display: grid;
		align-items: center;
		border-top: 0;
	}

	.error-inner {
		max-width: 40rem;
	}

	.error-inner h1 {
		font-size: var(--text-3xl);
	}

	.error-actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-s);
		margin-top: var(--space-l);
	}
</style>
