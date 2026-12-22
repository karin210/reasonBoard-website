<script lang="ts">
	import Icon from './Icon.svelte';
	import Logo from './Logo.svelte';
	import LanguageSwitch from './LanguageSwitch.svelte';
	import ProjectLinks from './ProjectLinks.svelte';
	import { siteNav } from '#lib/data/site';
	import { i18n } from '#lib/i18n';

	let menuOpen = $state(false);
	const t = $derived(i18n.messages.header);
</script>

<header class="site-header">
	<div class="container header-inner">
		<a class="brand" href={i18n.href('/')} aria-label={t.home}>
			<Logo size={34} />
			<span class="wordmark"><strong>reason</strong>Board</span>
		</a>

		<nav class="site-nav" aria-label={t.main}>
			<ul>
				{#each siteNav as item (item.path)}
					<li><a href={i18n.href(item.path)}>{t.nav[item.label]}</a></li>
				{/each}
			</ul>
		</nav>

		<div class="header-actions">
			<div class="header-links">
				<ProjectLinks />
			</div>
			<LanguageSwitch />
			<a class="btn btn-primary header-cta" href={i18n.href('/#quick-start')}>{t.install}</a>

			<details class="mobile-menu" bind:open={menuOpen}>
				<summary
					onkeydown={(event) => {
						if (event.key === 'Escape') menuOpen = false;
					}}
				>
					<Icon name="menu" size={20} />
					<span class="visually-hidden">{t.menu}</span>
				</summary>
				<div class="mobile-menu-panel">
					<nav aria-label={t.mobile}>
						<ul>
							{#each siteNav as item (item.path)}
								<li>
									<a href={i18n.href(item.path)} onclick={() => (menuOpen = false)}>{t.nav[item.label]}</a>
								</li>
							{/each}
							<li>
								<a href={i18n.href('/#quick-start')} onclick={() => (menuOpen = false)}>{t.installLong}</a>
							</li>
						</ul>
					</nav>
					<div class="mobile-menu-links">
						<ProjectLinks labels />
					</div>
				</div>
			</details>
		</div>
	</div>
</header>

<style>
	.site-header {
		position: sticky;
		top: 0;
		z-index: 50;
		border-bottom: 1px solid var(--color-line);
		background: var(--color-background);
	}

	.header-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-m);
		min-height: var(--header-height);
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

	.site-nav ul {
		display: flex;
		align-items: center;
		gap: var(--space-m);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.site-nav a {
		display: inline-block;
		padding-block: 0.4rem;
		color: var(--color-muted);
		font-size: var(--text-s);
		text-decoration: none;
	}

	.site-nav a:hover {
		color: var(--color-ink);
	}

	.header-actions {
		display: flex;
		align-items: center;
		gap: var(--space-xs);
	}

	.header-cta {
		min-height: 2.4rem;
		padding: 0.5rem 0.95rem;
		font-size: var(--text-xs);
	}

	.mobile-menu {
		display: none;
		position: relative;
	}

	.mobile-menu summary {
		display: inline-grid;
		place-items: center;
		width: 2.5rem;
		height: 2.5rem;
		border: 1px solid var(--color-line-strong);
		border-radius: var(--radius-s);
		background: var(--color-surface);
		color: var(--color-ink);
		cursor: pointer;
		list-style: none;
	}

	.mobile-menu summary::-webkit-details-marker {
		display: none;
	}

	.mobile-menu[open] summary {
		color: var(--color-primary-text);
		border-color: var(--color-primary);
	}

	.mobile-menu-panel {
		position: absolute;
		right: 0;
		top: calc(100% + 0.5rem);
		min-width: 14rem;
		padding: 0.5rem;
		border: 1.5px solid var(--color-frame);
		border-radius: var(--radius-m);
		background: var(--color-surface);
	}

	.mobile-menu-panel ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.mobile-menu-panel a {
		display: block;
		padding: 0.55rem 0.65rem;
		border-radius: var(--radius-s);
		color: var(--color-ink);
		font-size: var(--text-s);
		text-decoration: none;
	}

	.mobile-menu-panel a:hover {
		background: var(--color-surface-soft);
		color: var(--color-primary-text);
	}

	.mobile-menu-links {
		margin-top: 0.5rem;
		padding: 0.5rem 0.65rem 0;
		border-top: 1px solid var(--color-line);
	}

	/* No room beside the full navigation; the footer and the mobile menu have these links too. */
	@media (max-width: 68rem) {
		.header-links {
			display: none;
		}
	}

	@media (max-width: 60rem) {
		.site-nav {
			display: none;
		}

		.mobile-menu {
			display: block;
		}
	}

	/* No room for everything here; the menu also links to the install steps. */
	@media (max-width: 23rem) {
		.header-cta {
			display: none;
		}
	}
</style>
