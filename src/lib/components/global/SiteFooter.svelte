<script lang="ts">
	import Logo from './Logo.svelte';
	import ProjectLinks from './ProjectLinks.svelte';
	import { site } from '#lib/data/site';
	import { i18n } from '#lib/i18n';
	import { withBase } from '#lib/utils/paths';

	const t = $derived(i18n.messages.footer);
</script>

<footer class="site-footer">
	<div class="container footer-grid">
		<div class="footer-brand">
			<a class="brand" href={i18n.href('/')}>
				<Logo size={34} />
				<span class="wordmark"><strong>reason</strong>Board</span>
			</a>
			<p class="footer-tagline">{i18n.messages.site.tagline}</p>
			<p class="footer-note">
				{t.note}
			</p>
			<div class="footer-links">
				<ProjectLinks labels />
			</div>
		</div>

		<nav class="footer-col" aria-labelledby="footer-product">
			<h2 id="footer-product">{t.product}</h2>
			<ul>
				<li><a href={i18n.href('/#how-it-works')}>{t.howItWorks}</a></li>
				<li><a href={i18n.href('/#the-page')}>{t.page}</a></li>
				<li><a href={i18n.href('/#deep-dives')}>{t.deepDives}</a></li>
				<li><a href={i18n.href('/guide')}>{t.guide}</a></li>
				<li><a href={i18n.href('/#principles')}>{t.principles}</a></li>
			</ul>
		</nav>

		<nav class="footer-col" aria-labelledby="footer-start">
			<h2 id="footer-start">{t.start}</h2>
			<ul>
				<li><a href={i18n.href('/#quick-start')}>{t.quickStart}</a></li>
				<li><a href={i18n.href('/#faq')}>{t.faq}</a></li>
				<li><a href={withBase('/llms.txt')}>llms.txt</a></li>
				<li><a href={withBase('/sitemap.xml')}>{t.sitemap}</a></li>
			</ul>
		</nav>
	</div>

	<div class="container footer-bottom">
		<p>reasonBoard v{site.version} · {t.kind}</p>
		<p>{t.local}</p>
	</div>
</footer>

<style>
	.site-footer {
		padding-block: var(--space-xl) var(--space-m);
		border-top: 1px solid var(--color-line);
		background: var(--color-surface-soft);
	}

	.footer-grid {
		display: grid;
		gap: var(--space-xl);
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		font-family: var(--font-body);
		font-size: 1.15rem;
		font-weight: 400;
		letter-spacing: -0.02em;
		text-decoration: none;
	}

	.footer-tagline {
		margin-top: var(--space-s);
		font-family: var(--font-body);
		font-size: var(--text-l);
		font-weight: 600;
	}

	.footer-note {
		margin-top: 0.3rem;
		max-width: 32ch;
		color: var(--color-muted);
		font-size: var(--text-s);
	}

	.footer-links {
		margin-top: var(--space-s);
	}

	.footer-col h2 {
		font-size: var(--text-xs);
		font-weight: 600;
		color: var(--color-muted);
	}

	.footer-col ul {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		margin: var(--space-s) 0 0;
		padding: 0;
		list-style: none;
	}

	.footer-col a {
		color: var(--color-ink);
		font-size: var(--text-s);
		text-decoration: none;
	}

	.footer-col a:hover {
		color: var(--color-primary-text);
		text-decoration: underline;
		text-underline-offset: 2px;
	}

	.footer-bottom {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: var(--space-s);
		margin-top: var(--space-xl);
		padding-top: var(--space-s);
		border-top: 1px solid var(--color-line);
		color: var(--color-muted);
		font-size: var(--text-xs);
	}

	@media (min-width: 48rem) {
		.footer-grid {
			grid-template-columns: 1.5fr 1fr 1fr;
		}
	}
</style>
