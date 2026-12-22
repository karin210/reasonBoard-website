<script lang="ts">
	import { page } from '$app/state';
	import Icon from '#lib/components/global/Icon.svelte';
	import Seo from '#lib/components/global/Seo.svelte';

	const isNotFound = $derived(page.status === 404);
	const title = $derived(isNotFound ? 'Page not found | reasonBoard' : 'Something went wrong | reasonBoard');
	const description = $derived(
		isNotFound
			? 'This page does not exist. Go back to the reasonBoard homepage to see how the local MCP decision page works.'
			: 'reasonBoard could not load this page. Go back to the homepage or the quick start.'
	);
</script>

<Seo {title} {description} path={page.url.pathname} noindex />

<section class="section error-section">
	<div class="container error-inner">
		<p class="eyebrow">Error {page.status}</p>
		<h1>{isNotFound ? 'This page does not exist.' : 'Something went wrong.'}</h1>
		<p class="lede">
			{isNotFound
				? 'The link may be old, or the page may have moved. The homepage has everything about reasonBoard.'
				: 'Try again from the homepage. If the problem continues, the site may be rebuilding.'}
		</p>
		<div class="error-actions">
			<a class="btn btn-primary" href="/">
				Back to reasonBoard
				<Icon name="arrow-right" size={18} />
			</a>
			<a class="btn btn-secondary" href="/#quick-start">Quick start</a>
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
