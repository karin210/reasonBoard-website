<script lang="ts">
	import Logo from './Logo.svelte';
	import { site } from '#lib/data/site';
</script>

<footer class="site-footer">
	<div class="container footer-grid">
		<div class="footer-brand">
			<a class="brand" href="/">
				<Logo size={26} />
				<span>reasonBoard</span>
			</a>
			<p class="footer-tagline">{site.tagline}</p>
			<p class="footer-note">
				A local MCP server for coding agents. No accounts, no cloud.
			</p>
		</div>

		<nav class="footer-col" aria-labelledby="footer-product">
			<h2 id="footer-product">Product</h2>
			<ul>
				<li><a href="/#how-it-works">How it works</a></li>
				<li><a href="/#the-page">The decision page</a></li>
				<li><a href="/#deep-dives">Deep dives</a></li>
				<li><a href="/guide">Guide</a></li>
				<li><a href="/#principles">Three rules</a></li>
			</ul>
		</nav>

		<nav class="footer-col" aria-labelledby="footer-start">
			<h2 id="footer-start">Get started</h2>
			<ul>
				<li><a href="/#quick-start">Quick start</a></li>
				<li><a href="/#faq">FAQ</a></li>
				<li><a href="/llms.txt">llms.txt</a></li>
				<li><a href="/sitemap.xml">Sitemap</a></li>
			</ul>
		</nav>
	</div>

	<div class="container footer-bottom">
		<p>reasonBoard v{site.version} · MCP server for coding agents</p>
		<p>Runs locally on 127.0.0.1</p>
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
		font-family: var(--font-display);
		font-size: 1.1rem;
		font-weight: 700;
		letter-spacing: -0.02em;
		text-decoration: none;
	}

	.footer-tagline {
		margin-top: var(--space-s);
		font-family: var(--font-display);
		font-size: var(--text-l);
		font-weight: 600;
	}

	.footer-note {
		margin-top: 0.3rem;
		max-width: 32ch;
		color: var(--color-muted);
		font-size: var(--text-s);
	}

	.footer-col h2 {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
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
		color: var(--color-primary);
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
