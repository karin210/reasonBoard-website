<script lang="ts">
	import npmIcon from '#lib/assets/npm-icon.svg';
	import { site } from '#lib/data/site';
	import { i18n } from '#lib/i18n';

	let { labels = false }: { labels?: boolean } = $props();

	const t = $derived(i18n.messages.projectLinks);
</script>

<!-- Links to the source code and the package. Without `labels`, only the icons are visible. -->
<ul class={['project-links', { 'with-labels': labels }]}>
	<li>
		<a href={site.repositoryUrl} title={labels ? undefined : t.github}>
			<span class="github-icon" aria-hidden="true"></span>
			<span class={{ 'visually-hidden': !labels }}>{labels ? 'GitHub' : t.github}</span>
		</a>
	</li>
	<li>
		<a href={site.packageUrl} title={labels ? undefined : t.npm}>
			<img src={npmIcon} alt="" width="18" height="18" />
			<span class={{ 'visually-hidden': !labels }}>{labels ? 'npm' : t.npm}</span>
		</a>
	</li>
</ul>

<style>
	.project-links {
		display: flex;
		align-items: center;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.with-labels {
		gap: var(--space-m);
	}

	a {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.45rem;
		min-width: 2.4rem;
		min-height: 2.4rem;
		border-radius: var(--radius-s);
		color: var(--color-ink);
		font-size: var(--text-s);
		text-decoration: none;
	}

	.project-links:not(.with-labels) a:hover {
		background: var(--color-surface-soft);
	}

	.with-labels a:hover {
		color: var(--color-primary-text);
		text-decoration: underline;
		text-underline-offset: 2px;
	}

	/* The file is drawn in one dark colour; as a mask it takes the text colour in both themes. */
	.github-icon {
		width: 18px;
		height: 18px;
		background: currentColor;
		/* The drawing fills two thirds of its canvas, so it is enlarged to match the npm icon. */
		mask: url('../../assets/github-icon.svg') center / 150% no-repeat;
	}

	img {
		border-radius: 2px;
	}
</style>
