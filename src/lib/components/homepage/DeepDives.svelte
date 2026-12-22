<script lang="ts">
	import Icon from '#lib/components/global/Icon.svelte';
	import SectionHead from '#lib/components/global/SectionHead.svelte';
	import { blockKindDetails } from '#lib/data/blocks';
</script>

<section id="deep-dives" class="section">
	<div class="container">
		<div class="dive-grid">
			<div class="dive-copy">
				<SectionHead
					index="03"
					eyebrow="Deep dives"
					title="Every option gets its own page."
					lede="Open an option in its own tab and the agent breaks down what choosing it would mean for this project — mostly as charts and diagrams."
				/>

				<ul class="dive-points">
					<li>
						<Icon name="check" size={18} />
						<span>Composed for this option, not filled from a fixed template.</span>
					</li>
					<li>
						<Icon name="check" size={18} />
						<span>16 block kinds, from graphs and sequences to metrics, risks, files and wireframes.</span>
					</li>
					<li>
						<Icon name="check" size={18} />
						<span>Files read from disk: today’s code next to the agent’s changes.</span>
					</li>
					<li>
						<Icon name="check" size={18} />
						<span>One tab per option, so two futures can sit side by side.</span>
					</li>
				</ul>
			</div>

			<div class="dive-visual">
				<div class="dive-window" aria-hidden="true">
					<div class="dive-window-bar">
						<span class="dive-window-dot"></span>
						<span>Deep dive · Migrate to jotai</span>
						<span class="dive-window-tag">Option 2 of 2</span>
					</div>
					<div class="dive-window-body">
						<p class="dive-window-eyebrow">Option deep dive</p>
						<h3>Migrate to jotai</h3>
						<ul class="benefits">
							<li>Atom-level re-renders</li>
							<li>Derived atoms</li>
							<li>React 19 Suspense</li>
						</ul>

						<div class="dive-block">
							<p class="dive-block-title">Metrics</p>
							<div class="metric-row">
								<span>Re-render churn</span>
								<span class="metric-values"><s>38</s> → <strong>9</strong></span>
							</div>
							<div class="metric-bars">
								<span class="bar bar-today" style="--bar: 82%"></span>
								<span class="bar bar-after" style="--bar: 19%"></span>
							</div>
							<div class="metric-row">
								<span>Bundle size</span>
								<span class="metric-values">12 → <strong class="worse">18 kB</strong></span>
							</div>
							<div class="metric-bars">
								<span class="bar bar-today" style="--bar: 40%"></span>
								<span class="bar bar-worse" style="--bar: 60%"></span>
							</div>
						</div>

						<div class="dive-block">
							<p class="dive-block-title">Repository layout</p>
							<ul class="file-tree">
								<li><span class="change-mark change-added">+</span> src/atoms/cart.ts</li>
								<li><span class="change-mark change-edited">~</span> src/stores/cart.ts</li>
								<li><span class="change-mark change-unchanged">·</span> src/stores/ui.ts</li>
							</ul>
						</div>

						<p class="dive-window-foot">
							Prepared on demand by the agent, from your real project files.
						</p>
					</div>
				</div>
				<p class="dive-caption">An example deep dive for one option. The agent chooses the blocks.</p>
			</div>
		</div>

		<div class="block-kinds">
			<div class="block-kinds-head">
				<h3>Sixteen shapes, one catalog</h3>
				<p>The agent picks the blocks that explain this decision. It does not fill a fixed template.</p>
			</div>
			<ul class="block-grid">
				{#each blockKindDetails as block (block.name)}
					<li>
						<strong>{block.name}</strong>
						<span>{block.description}</span>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<style>
	.dive-grid {
		display: grid;
		gap: var(--space-xl);
		align-items: start;
	}

	.dive-copy :global(.section-head) {
		margin-bottom: var(--space-l);
	}

	.dive-points {
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.dive-points li {
		display: flex;
		align-items: flex-start;
		gap: 0.6rem;
		color: var(--color-muted);
		font-size: var(--text-s);
	}

	.dive-points :global(svg) {
		flex: none;
		margin-top: 0.15rem;
		color: var(--color-good);
	}

	.dive-window {
		border: 1px solid var(--color-line-strong);
		border-radius: var(--radius-l);
		background: var(--color-surface);
		box-shadow: var(--shadow-md);
		overflow: hidden;
	}

	.dive-window-bar {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.55rem 0.8rem;
		border-bottom: 1px solid var(--color-line);
		background: var(--color-surface-soft);
		color: var(--color-muted);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
	}

	.dive-window-dot {
		width: 0.45rem;
		height: 0.45rem;
		border-radius: 50%;
		background: var(--color-good);
		flex: none;
	}

	.dive-window-tag {
		margin-left: auto;
		font-size: 0.6rem;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	.dive-window-body {
		padding: var(--space-m);
	}

	.dive-window-eyebrow {
		color: var(--color-primary);
		font-family: var(--font-mono);
		font-size: 0.62rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.dive-window-body h3 {
		margin-top: 0.2rem;
		font-size: var(--text-xl);
	}

	.benefits {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem;
		margin: 0.6rem 0 0;
		padding: 0;
		list-style: none;
	}

	.benefits li {
		padding: 0.2rem 0.55rem;
		border: 1px solid var(--color-line);
		border-radius: 999px;
		color: var(--color-muted);
		font-size: var(--text-xs);
	}

	.dive-block {
		margin-top: var(--space-m);
		padding-top: var(--space-s);
		border-top: 1px solid var(--color-line);
	}

	.dive-block-title {
		margin-bottom: 0.4rem;
		color: var(--color-muted);
		font-family: var(--font-mono);
		font-size: 0.62rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.metric-row {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.5rem;
		font-size: var(--text-s);
	}

	.metric-row + .metric-bars {
		margin-bottom: 0.6rem;
	}

	.metric-values {
		color: var(--color-muted);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
	}

	.metric-values strong {
		color: var(--color-good);
	}

	.metric-values .worse {
		color: var(--color-bad);
	}

	.metric-bars {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		margin-top: 0.3rem;
	}

	.bar {
		display: block;
		width: var(--bar);
		height: 0.35rem;
		border-radius: 999px;
		background: var(--color-line-strong);
	}

	.bar-after {
		background: var(--color-good);
	}

	.bar-worse {
		background: var(--color-bad);
	}

	.file-tree {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		margin: 0;
		padding: 0;
		list-style: none;
		color: var(--color-ink);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
	}

	.file-tree li {
		display: flex;
		align-items: center;
		gap: 0.4rem;
	}

	.change-mark {
		display: inline-grid;
		place-items: center;
		width: 1.1rem;
		height: 1.1rem;
		border-radius: 4px;
		font-family: var(--font-mono);
		font-size: 0.7rem;
		font-weight: 700;
		flex: none;
	}

	.change-added {
		background: var(--color-good-soft);
		color: var(--color-good);
	}

	.change-edited {
		background: var(--color-mid-soft);
		color: var(--color-mid);
	}

	.change-unchanged {
		background: var(--color-surface-soft);
		color: var(--color-muted);
	}

	.dive-window-foot {
		margin-top: var(--space-m);
		padding-top: var(--space-s);
		border-top: 1px solid var(--color-line);
		color: var(--color-muted);
		font-size: var(--text-xs);
	}

	.dive-caption {
		margin-top: var(--space-s);
		color: var(--color-muted);
		font-size: var(--text-xs);
		text-align: center;
	}

	.block-kinds {
		margin-top: var(--space-2xl);
		padding-top: var(--space-xl);
		border-top: 1px solid var(--color-line);
	}

	.block-kinds-head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--space-s);
		margin-bottom: var(--space-m);
	}

	.block-kinds-head h3 {
		font-size: var(--text-xl);
	}

	.block-kinds-head p {
		max-width: 40ch;
		color: var(--color-muted);
		font-size: var(--text-s);
	}

	.block-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
		gap: var(--space-xs);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.block-grid li {
		padding: 0.55rem 0.7rem;
		border: 1px solid var(--color-line);
		border-radius: var(--radius-s);
		background: var(--color-surface);
	}

	.block-grid strong {
		display: block;
		font-family: var(--font-display);
		font-size: var(--text-s);
	}

	.block-grid span {
		display: block;
		margin-top: 0.1rem;
		color: var(--color-muted);
		font-size: var(--text-xs);
	}

	@media (min-width: 60rem) {
		.dive-grid {
			grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
			gap: var(--space-2xl);
		}
	}
</style>
