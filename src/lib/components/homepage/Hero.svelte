<script lang="ts">
	import Icon from '#lib/components/global/Icon.svelte';
	import DecisionDemo from './DecisionDemo.svelte';
</script>

<section class="hero">
	<div class="container hero-grid">
		<div class="hero-copy">
			<p class="eyebrow">MCP server for coding agents</p>
			<h1>Decisions you can <span class="hero-highlight">see and click</span>.</h1>
			<p class="hero-lede">
				reasonBoard turns a trade-off your coding agent is stuck on into an interactive page in your
				browser: option cards, a weighted comparison, architecture diagrams and a discussion
				panel. You click; the agent gets your answer in the same turn.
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
				<li><Icon name="lock" size={16} /> Nothing written to disk</li>
				<li><Icon name="cursor" size={16} /> Your click decides</li>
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
		position: relative;
		overflow: clip;
		padding-block: var(--space-2xl) var(--space-3xl);
	}

	.hero::before {
		content: '';
		position: absolute;
		inset: -20% -10% auto auto;
		width: min(60rem, 90vw);
		aspect-ratio: 1;
		background: radial-gradient(circle, var(--color-primary-soft), transparent 65%);
		opacity: 0.9;
		pointer-events: none;
		z-index: 0;
	}

	.hero-grid {
		position: relative;
		z-index: 1;
		display: grid;
		align-items: center;
		gap: var(--space-xl);
	}

	.hero-copy {
		max-width: 40rem;
	}

	.hero h1 {
		margin-top: var(--space-2xs);
		font-size: var(--text-4xl);
	}

	.hero-highlight {
		color: var(--color-primary);
		background-image: linear-gradient(transparent 66%, var(--color-primary-soft) 66%);
		background-repeat: no-repeat;
		padding-inline: 0.08em;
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
		color: var(--color-primary);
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
