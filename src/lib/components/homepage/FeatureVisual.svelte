<script lang="ts">
	import type { FeatureVisualKind } from '#lib/data/features';
	import { demoDecision } from '#lib/data/demo';
	import { bestScore, fitPercent, scoreFor } from '#lib/utils/decision';

	let { kind }: { kind: FeatureVisualKind } = $props();

	const jotaiOption =
		demoDecision.options.find((option) => option.id === 'jotai') ?? demoDecision.options[1];
</script>

{#if kind === 'cards'}
	<div class="visual visual-cards" aria-hidden="true">
		<div class="mini-card">
			<div class="mini-card-head">
				<strong>{jotaiOption.name}</strong>
				<span class="mini-fit">{fitPercent(jotaiOption, demoDecision.criteria)}%</span>
			</div>
			<p class="mini-summary">{jotaiOption.summary}</p>
			<div class="mini-badges">
				<span class="badge badge-bad">Effort high</span>
				<span class="badge badge-mid">Risk medium</span>
			</div>
			<ul class="mini-list">
				{#each jotaiOption.pros.slice(0, 2) as pro}
					<li class="pro">+ {pro}</li>
				{/each}
				{#each jotaiOption.cons.slice(0, 1) as con}
					<li class="con">− {con}</li>
				{/each}
			</ul>
		</div>
	</div>
{:else if kind === 'matrix'}
	<div class="visual visual-matrix" aria-hidden="true">
		<table>
			<thead>
				<tr>
					<th>Criterion</th>
					<th>Stay</th>
					<th>Jotai</th>
				</tr>
			</thead>
			<tbody>
				{#each demoDecision.criteria.slice(0, 3) as criterion (criterion.id)}
					<tr>
						<th scope="row">
							<span>{criterion.name}</span>
							<span class="weight">
								{'●'.repeat(criterion.weight)}{'○'.repeat(5 - criterion.weight)}
							</span>
						</th>
						{#each demoDecision.options as option (option.id)}
							<td
								class={scoreFor(option, criterion.id) ===
								bestScore(demoDecision.options, criterion.id)
									? 'best'
									: ''}
							>
								<span class="score">{scoreFor(option, criterion.id)}</span>
							</td>
						{/each}
					</tr>
				{/each}
				<tr class="fit-row">
					<th scope="row">Weighted fit</th>
					{#each demoDecision.options as option (option.id)}
						<td>
							<strong>{fitPercent(option, demoDecision.criteria)}%</strong>
						</td>
					{/each}
				</tr>
			</tbody>
		</table>
	</div>
{:else if kind === 'diagram'}
	<div class="visual visual-diagram" aria-hidden="true">
		<svg viewBox="0 0 360 210" role="presentation">
			<defs>
				<marker
					id="reasonboard-arrow-new"
					viewBox="0 0 10 10"
					refX="8"
					refY="5"
					markerWidth="5"
					markerHeight="5"
					orient="auto-start-reverse"
				>
					<path d="M0 0 10 5 0 10z" class="head-new" />
				</marker>
				<marker
					id="reasonboard-arrow-dropped"
					viewBox="0 0 10 10"
					refX="8"
					refY="5"
					markerWidth="5"
					markerHeight="5"
					orient="auto-start-reverse"
				>
					<path d="M0 0 10 5 0 10z" class="head-dropped" />
				</marker>
			</defs>

			<g class="edges">
				<path class="edge edge-new" d="M112 105 C 155 105 175 62 228 52" marker-end="url(#reasonboard-arrow-new)" />
				<path class="edge edge-new" d="M112 105 C 155 105 175 140 228 155" marker-end="url(#reasonboard-arrow-new)" />
				<path class="edge edge-new" d="M292 150 L 292 124" marker-end="url(#reasonboard-arrow-new)" />
				<path class="edge edge-dropped" d="M112 105 C 155 105 175 32 228 30" marker-end="url(#reasonboard-arrow-dropped)" />
			</g>

			<g class="node node-unchanged" transform="translate(10 80)">
				<rect width="102" height="50" rx="10" />
				<text x="51" y="22" text-anchor="middle" class="name">~40</text>
				<text x="51" y="36" text-anchor="middle" class="kind">components</text>
			</g>

			<g class="node node-removed" transform="translate(228 8)">
				<rect width="112" height="44" rx="10" />
				<text x="56" y="19" text-anchor="middle" class="name removed-name">cartStore</text>
				<text x="56" y="33" text-anchor="middle" class="kind">removed</text>
			</g>

			<g class="node node-added" transform="translate(228 78)">
				<rect width="122" height="46" rx="10" />
				<text x="61" y="20" text-anchor="middle" class="name">cart atoms</text>
				<text x="61" y="34" text-anchor="middle" class="kind">added</text>
			</g>

			<g class="node node-added" transform="translate(228 150)">
				<rect width="122" height="46" rx="10" />
				<text x="61" y="20" text-anchor="middle" class="name">cartTotalsAtom</text>
				<text x="61" y="34" text-anchor="middle" class="kind">derived · added</text>
			</g>
		</svg>
		<p class="diagram-note">vs today: 1 removed · 2 added · 3 new connections</p>
	</div>
{:else if kind === 'discussion'}
	<div class="visual visual-discussion" aria-hidden="true">
		<div class="chat-head">
			<span class="chat-title">Discussion</span>
			<span class="chat-topics">2 topics</span>
		</div>
		<div class="chat-body">
			<div class="bubble bubble-dev">
				<p>Why is migration cost a 2?</p>
				<span class="bubble-meta">You · just now</span>
			</div>
			<div class="bubble bubble-agent">
				<p>
					It touches ~40 components. The rewrite can go store by store, starting with
					<code>cartStore</code>.
				</p>
				<span class="bubble-meta">Agent · read <code>src/stores/cart.ts</code></span>
			</div>
		</div>
		<div class="chat-composer">
			<span>Ask about this option…</span>
			<span class="chat-send">↑</span>
		</div>
	</div>
{:else if kind === 'deepdive'}
	<div class="visual visual-dive" aria-hidden="true">
		<div class="dive-head">
			<p class="dive-eyebrow">Deep dive · Migrate to jotai</p>
			<ul class="dive-chips">
				<li>Minimal re-renders</li>
				<li>Derived atoms</li>
				<li>Suspense-ready</li>
			</ul>
		</div>
		<div class="dive-block">
			<p class="dive-block-title">Metrics</p>
			<div class="metric">
				<div class="metric-row">
					<span>Re-render churn</span>
					<span class="metric-values"><s>38</s> → <strong>9</strong></span>
				</div>
				<div class="metric-bars">
					<span class="bar bar-today" style="--bar: 82%"></span>
					<span class="bar bar-after" style="--bar: 19%"></span>
				</div>
			</div>
			<div class="metric">
				<div class="metric-row">
					<span>Bundle size</span>
					<span class="metric-values">12 → <strong class="worse">18 kB</strong></span>
				</div>
				<div class="metric-bars">
					<span class="bar bar-today" style="--bar: 40%"></span>
					<span class="bar bar-worse" style="--bar: 60%"></span>
				</div>
			</div>
		</div>
	</div>
{:else if kind === 'local'}
	<div class="visual visual-local" aria-hidden="true">
		<div class="terminal">
			<p><span class="terminal-prompt">$</span> claude mcp list</p>
			<p class="terminal-ok"><span>✓</span> reasonboard · connected</p>
			<p class="terminal-dim">http://127.0.0.1:51234/d/7f3a…</p>
		</div>
		<ul class="local-facts">
			<li>192-bit token</li>
			<li>in memory</li>
			<li>127.0.0.1 only</li>
		</ul>
	</div>
{/if}

<style>
	.visual {
		width: 100%;
	}

	.mini-card {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
		padding: 0.8rem;
		border: 1.5px solid var(--color-primary);
		border-radius: var(--radius-m);
		background: var(--color-surface);
		box-shadow: 0 0 0 3px var(--color-primary-soft);
	}

	.mini-card-head {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: var(--font-display);
	}

	.mini-card-head strong {
		font-size: var(--text-s);
		line-height: 1.25;
	}

	.mini-fit {
		color: var(--color-primary);
		font-size: var(--text-s);
		font-weight: 700;
	}

	.mini-summary {
		color: var(--color-muted);
		font-size: var(--text-xs);
		line-height: 1.45;
	}

	.mini-badges {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem;
	}

	.mini-badges .badge {
		padding: 0.1em 0.45em;
		font-size: 0.62rem;
	}

	.mini-list {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		margin: 0;
		padding: 0;
		list-style: none;
		font-size: var(--text-xs);
	}

	.mini-list .pro {
		color: var(--color-good);
	}

	.mini-list .con {
		color: var(--color-bad);
	}

	.visual-matrix table {
		width: 100%;
		border-collapse: collapse;
		font-size: var(--text-xs);
	}

	.visual-matrix th,
	.visual-matrix td {
		padding: 0.45rem 0.35rem;
		border-bottom: 1px solid var(--color-line);
		text-align: center;
	}

	.visual-matrix thead th {
		color: var(--color-muted);
		font-family: var(--font-mono);
		font-size: 0.6rem;
		font-weight: 500;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	.visual-matrix tbody th {
		color: var(--color-ink);
		font-weight: 500;
		text-align: left;
	}

	.visual-matrix .weight {
		display: block;
		margin-top: 0.15rem;
		color: var(--color-primary);
		font-size: 0.55rem;
		letter-spacing: 0.08em;
	}

	.visual-matrix .score {
		display: inline-grid;
		place-items: center;
		width: 1.6rem;
		height: 1.6rem;
		border-radius: 50%;
	}

	.visual-matrix td.best .score {
		color: var(--color-primary);
		font-weight: 700;
		box-shadow: inset 0 0 0 1.5px var(--color-primary);
	}

	.visual-matrix .fit-row th,
	.visual-matrix .fit-row td {
		border-bottom: 0;
	}

	.visual-matrix .fit-row th {
		color: var(--color-muted);
		font-family: var(--font-mono);
		font-size: 0.6rem;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	.visual-matrix .fit-row strong {
		font-family: var(--font-display);
		font-size: var(--text-s);
	}

	.visual-diagram svg {
		width: 100%;
		height: auto;
	}

	.visual-diagram .edge {
		fill: none;
		stroke-width: 1.8;
	}

	.visual-diagram .edge-new {
		stroke: var(--color-good);
	}

	.visual-diagram .edge-dropped {
		stroke: var(--color-bad);
		stroke-dasharray: 4 4;
	}

	.visual-diagram .head-new {
		fill: var(--color-good);
	}

	.visual-diagram .head-dropped {
		fill: var(--color-bad);
	}

	.visual-diagram .node rect {
		fill: var(--color-surface);
		stroke: var(--color-line-strong);
		stroke-width: 1.5;
	}

	.visual-diagram .node-added rect {
		fill: var(--color-good-soft);
		stroke: var(--color-good);
	}

	.visual-diagram .node-removed rect {
		fill: var(--color-bad-soft);
		stroke: var(--color-bad);
		stroke-dasharray: 5 4;
	}

	.visual-diagram .node-removed .removed-name {
		text-decoration: line-through;
	}

	.visual-diagram text {
		fill: var(--color-ink);
		font-family: var(--font-body);
		font-size: 11px;
	}

	.visual-diagram .kind {
		fill: var(--color-muted);
		font-family: var(--font-mono);
		font-size: 7px;
		letter-spacing: 0.04em;
	}

	.diagram-note {
		margin-top: 0.5rem;
		color: var(--color-muted);
		font-family: var(--font-mono);
		font-size: 0.6rem;
		text-align: center;
	}

	.visual-discussion {
		display: flex;
		flex-direction: column;
		border: 1px solid var(--color-line);
		border-radius: var(--radius-m);
		background: var(--color-surface);
		overflow: hidden;
	}

	.chat-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.5rem 0.7rem;
		border-bottom: 1px solid var(--color-line);
		font-family: var(--font-display);
		font-size: var(--text-xs);
		font-weight: 600;
	}

	.chat-topics {
		color: var(--color-muted);
		font-family: var(--font-mono);
		font-size: 0.6rem;
		font-weight: 400;
	}

	.chat-body {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		padding: 0.6rem;
	}

	.bubble {
		max-width: 92%;
		padding: 0.45rem 0.55rem;
		border-radius: var(--radius-s);
		font-size: var(--text-xs);
		line-height: 1.45;
	}

	.bubble-dev {
		align-self: flex-end;
		background: var(--color-primary-soft);
	}

	.bubble-agent {
		align-self: flex-start;
		background: var(--color-surface-soft);
	}

	.bubble-meta {
		display: block;
		margin-top: 0.2rem;
		color: var(--color-muted);
		font-family: var(--font-mono);
		font-size: 0.55rem;
	}

	.bubble code {
		padding: 0 0.2em;
		border-radius: 3px;
		background: var(--color-surface);
		color: var(--color-primary);
		font-size: 0.85em;
	}

	.chat-composer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		margin: 0 0.6rem 0.6rem;
		padding: 0.4rem 0.6rem;
		border: 1px solid var(--color-line);
		border-radius: var(--radius-s);
		color: var(--color-muted);
		font-size: var(--text-xs);
	}

	.chat-send {
		display: inline-grid;
		place-items: center;
		width: 1.4rem;
		height: 1.4rem;
		border-radius: 50%;
		background: var(--color-primary);
		color: var(--color-primary-ink);
		font-size: 0.7rem;
	}

	.visual-dive {
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
		padding: 0.7rem;
		border: 1px solid var(--color-line);
		border-radius: var(--radius-m);
		background: var(--color-surface);
	}

	.dive-eyebrow {
		color: var(--color-primary);
		font-family: var(--font-mono);
		font-size: 0.6rem;
		letter-spacing: 0.04em;
	}

	.dive-chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem;
		margin: 0.35rem 0 0;
		padding: 0;
		list-style: none;
	}

	.dive-chips li {
		padding: 0.15rem 0.4rem;
		border: 1px solid var(--color-line);
		border-radius: 999px;
		color: var(--color-muted);
		font-size: 0.6rem;
	}

	.dive-block {
		padding-top: 0.5rem;
		border-top: 1px solid var(--color-line);
	}

	.dive-block-title {
		margin-bottom: 0.35rem;
		color: var(--color-muted);
		font-family: var(--font-mono);
		font-size: 0.6rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.metric + .metric {
		margin-top: 0.45rem;
	}

	.metric-row {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.5rem;
		font-size: var(--text-xs);
	}

	.metric-values {
		color: var(--color-muted);
		font-family: var(--font-mono);
		font-size: 0.62rem;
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
		gap: 0.15rem;
		margin-top: 0.25rem;
	}

	.bar {
		display: block;
		width: var(--bar);
		height: 0.3rem;
		border-radius: 999px;
		background: var(--color-line-strong);
	}

	.bar-after {
		background: var(--color-good);
	}

	.bar-worse {
		background: var(--color-bad);
	}

	.visual-local {
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
	}

	.terminal {
		padding: 0.7rem;
		border-radius: var(--radius-m);
		background: var(--color-code-surface);
		color: var(--color-code-ink);
		font-family: var(--font-mono);
		font-size: 0.65rem;
		line-height: 1.7;
	}

	.terminal p {
		overflow-wrap: anywhere;
	}

	.terminal-prompt {
		color: var(--color-code-muted);
	}

	.terminal-ok {
		color: var(--color-code-good);
	}

	.terminal-dim {
		color: var(--color-code-muted);
	}

	.local-facts {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.local-facts li {
		padding: 0.15rem 0.45rem;
		border: 1px solid var(--color-line);
		border-radius: 999px;
		color: var(--color-muted);
		font-family: var(--font-mono);
		font-size: 0.6rem;
	}
</style>
