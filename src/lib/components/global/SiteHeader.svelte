<script lang="ts">
	import Icon from './Icon.svelte';
	import Logo from './Logo.svelte';
	import { site } from '#lib/data/site';

	let menuOpen = $state(false);
</script>

<header class="site-header">
	<div class="container header-inner">
		<a class="brand" href="/" aria-label="reasonBoard home">
			<Logo size={28} />
			<span>reasonBoard</span>
		</a>

		<nav class="site-nav" aria-label="Main">
			<ul>
				{#each site.nav as item}
					<li><a href={item.href}>{item.label}</a></li>
				{/each}
			</ul>
		</nav>

		<div class="header-actions">
			<a class="btn btn-primary header-cta" href="/#quick-start">Install</a>

			<details class="mobile-menu" bind:open={menuOpen}>
				<summary
					onkeydown={(event) => {
						if (event.key === 'Escape') menuOpen = false;
					}}
				>
					<Icon name="menu" size={20} />
					<span class="visually-hidden">Menu</span>
				</summary>
				<div class="mobile-menu-panel">
					<nav aria-label="Mobile">
						<ul>
							{#each site.nav as item}
								<li>
									<a href={item.href} onclick={() => (menuOpen = false)}>{item.label}</a>
								</li>
							{/each}
							<li>
								<a href="/#quick-start" onclick={() => (menuOpen = false)}>Install reasonBoard</a>
							</li>
						</ul>
					</nav>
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
		background: color-mix(in srgb, var(--color-background) 88%, transparent);
		backdrop-filter: blur(12px);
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
		font-family: var(--font-display);
		font-size: 1.15rem;
		font-weight: 700;
		letter-spacing: -0.02em;
		text-decoration: none;
	}

	.brand:hover span {
		color: var(--color-primary);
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
		color: var(--color-primary);
		border-color: var(--color-primary);
	}

	.mobile-menu-panel {
		position: absolute;
		right: 0;
		top: calc(100% + 0.5rem);
		min-width: 14rem;
		padding: 0.5rem;
		border: 1px solid var(--color-line);
		border-radius: var(--radius-m);
		background: var(--color-surface);
		box-shadow: var(--shadow-md);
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
		color: var(--color-primary);
	}

	@media (max-width: 60rem) {
		.site-nav {
			display: none;
		}

		.mobile-menu {
			display: block;
		}
	}
</style>
