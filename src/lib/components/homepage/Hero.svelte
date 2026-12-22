<script lang="ts">
	import Icon from '#lib/components/global/Icon.svelte';
	import { i18n } from '#lib/i18n';
	import DecisionDemo from './DecisionDemo.svelte';

	const t = $derived(i18n.messages.hero);
</script>

<section class="hero">
	<div class="container hero-grid">
		<div class="hero-copy">
			<h1><span>{t.title}</span> <strong>{t.titleStrong}</strong></h1>
			<p class="hero-lede">
				{t.lede}
			</p>
			<div class="hero-actions">
				<a class="btn btn-primary" href="#quick-start">
					{t.install}
					<Icon name="arrow-right" size={18} />
				</a>
				<a class="btn btn-secondary" href="#how-it-works">{t.how}</a>
			</div>
			<ul class="hero-facts">
				<li><Icon name="shield" size={16} /> {t.facts.local}</li>
				<li><Icon name="lock" size={16} /> {t.facts.memory}</li>
				<li><Icon name="cursor" size={16} /> {t.facts.you}</li>
			</ul>
		</div>

		<div class="hero-demo" id="demo">
			<DecisionDemo />
			<p class="demo-caption">
				{t.demoCaption}
			</p>
		</div>
	</div>
</section>

<style>
	.hero {
		padding-block: var(--space-xl) var(--space-2xl);
	}

	.hero-grid {
		display: grid;
		align-items: center;
		gap: var(--space-xl);
	}

	.hero-copy {
		max-width: 40rem;
		container-type: inline-size;
	}

	.hero h1 {
		/* Sized to the column, so the headline takes three lines at most in both languages. */
		font-size: min(var(--text-4xl), 10.2cqi);
	}

	.hero h1 span,
	.hero h1 strong {
		display: block;
	}

	.hero h1 span {
		font-weight: 400;
	}

	.hero h1 strong {
		font-weight: 700;
	}

	.hero-lede {
		margin-top: var(--space-m);
		max-width: 34rem;
		color: var(--color-muted);
		font-size: var(--text-l);
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-s);
		margin-top: var(--space-l);
	}

	.hero-facts {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-s) var(--space-m);
		margin-top: var(--space-l);
		padding: 0;
		list-style: none;
		color: var(--color-muted);
		font-size: var(--text-s);
	}

	.hero-facts li {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
	}

	.hero-facts :global(svg) {
		flex: none;
		color: var(--color-ink);
	}

	.hero-demo {
		min-width: 0;
	}

	.demo-caption {
		margin-top: var(--space-s);
		max-width: 34rem;
		margin-inline: auto;
		color: var(--color-muted);
		font-size: var(--text-xs);
		text-align: center;
	}

	@media (min-width: 62rem) {
		.hero-grid {
			grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr);
			gap: var(--space-2xl);
		}
	}
</style>
