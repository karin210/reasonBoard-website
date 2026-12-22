<script lang="ts">
	import Icon from '#lib/components/global/Icon.svelte';
	import DecisionDemo from './DecisionDemo.svelte';
</script>

<section class="hero">
	<div class="container hero-grid">
		<div class="hero-copy">
			<h1><span>See every option.</span> <strong>Choose the path.</strong></h1>
			<p class="hero-lede">
				reasonBoard is an MCP server for coding agents. Ask yours “X or Y?” and it models the
				decision as a page in your browser: the options, their trade-offs, a weighted comparison and
				what each one changes in your architecture. You choose, and the agent carries on.
			</p>
			<div class="hero-actions">
				<a class="btn btn-primary" href="#quick-start">
					Install reasonBoard
					<Icon name="arrow-right" size={18} />
				</a>
				<a class="btn btn-secondary" href="#how-it-works">See how it works</a>
			</div>
			<ul class="hero-facts">
				<li><Icon name="shield" size={16} /> Runs locally on 127.0.0.1</li>
				<li><Icon name="lock" size={16} /> Decisions stay in memory</li>
				<li><Icon name="cursor" size={16} /> Only you decide</li>
			</ul>
		</div>

		<div class="hero-demo" id="demo">
			<DecisionDemo />
			<p class="demo-caption">
				A working demo, simplified. The real page adds the comparison, diagrams, deep dives and
				discussion.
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
	}

	.hero h1 {
		font-size: var(--text-4xl);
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
