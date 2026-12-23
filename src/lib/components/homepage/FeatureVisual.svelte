<script lang="ts">
	import type { FeatureVisualKind } from '#lib/data/features';
	import RichText from '#lib/components/global/RichText.svelte';
	import { demoDecisions } from '#lib/data/demo';
	import { i18n } from '#lib/i18n';
	import { bestScore, fitPercent, scoreFor } from '#lib/utils/decision';

	let { kind }: { kind: FeatureVisualKind } = $props();

	const t = $derived(i18n.messages.features.visual);
	const demo = $derived(i18n.messages.demo);
	const dive = $derived(i18n.messages.deepDives);
	const demoDecision = $derived(demoDecisions[i18n.locale]);
	const jotaiOption = $derived(
		demoDecision.options.find((option) => option.id === 'jotai') ?? demoDecision.options[1]
	);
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
				<span class="badge badge-bad">{demo.effort} {demo.levels[jotaiOption.effort]}</span>
				<span class="badge badge-mid">{demo.risk} {demo.levels[jotaiOption.risk]}</span>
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
					<th>{t.criterion}</th>
					<th>{t.stay}</th>
					<th>Jotai</th>
				</tr>
			</thead>
			<tbody>
				{#each demoDecision.criteria as criterion (criterion.id)}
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
					<th scope="row">{demo.fit}</th>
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
				<path class="edge edge-new" d="M112 105 C 155 105 185 101 228 101" marker-end="url(#reasonboard-arrow-new)" />
				<path class="edge edge-new" d="M112 105 C 155 105 175 140 228 155" marker-end="url(#reasonboard-arrow-new)" />
				<path class="edge edge-new" d="M292 150 L 292 124" marker-end="url(#reasonboard-arrow-new)" />
				<path class="edge edge-dropped" d="M112 105 C 155 105 175 32 228 30" marker-end="url(#reasonboard-arrow-dropped)" />
			</g>

			<g class="node node-unchanged" transform="translate(10 80)">
				<rect width="102" height="50" rx="5" />
				<text x="51" y="22" text-anchor="middle" class="name">~40</text>
				<text x="51" y="36" text-anchor="middle" class="kind">{t.components}</text>
			</g>

			<g class="node node-removed" transform="translate(228 8)">
				<rect width="112" height="44" rx="5" />
				<text x="56" y="19" text-anchor="middle" class="name removed-name">cartStore</text>
				<text x="56" y="33" text-anchor="middle" class="kind">{t.removed}</text>
			</g>

			<g class="node node-added" transform="translate(228 78)">
				<rect width="122" height="46" rx="5" />
				<text x="61" y="20" text-anchor="middle" class="name">cart atoms</text>
				<text x="61" y="34" text-anchor="middle" class="kind">{t.added}</text>
			</g>

			<g class="node node-added" transform="translate(228 150)">
				<rect width="122" height="46" rx="5" />
				<text x="61" y="20" text-anchor="middle" class="name">cartTotalsAtom</text>
				<text x="61" y="34" text-anchor="middle" class="kind">{t.derivedAdded}</text>
			</g>
		</svg>
		<p class="diagram-note">{t.diagramNote}</p>
	</div>
{:else if kind === 'discussion'}
	<div class="visual visual-discussion" aria-hidden="true">
		<div class="chat-head">
			<span class="chat-title">{t.discussion}</span>
			<span class="chat-topics">{t.topics}</span>
		</div>
		<div class="chat-body">
			<div class="bubble bubble-dev">
				<p>{t.question}</p>
				<span class="bubble-meta">{t.questionMeta}</span>
			</div>
			<div class="bubble bubble-agent">
				<p>
					<RichText text={t.answer} />
				</p>
				<span class="bubble-meta"><RichText text={t.answerMeta} /></span>
			</div>
		</div>
		<div class="chat-composer">
			<span>{t.ask}</span>
			<span class="chat-send">↑</span>
		</div>
	</div>
{:else if kind === 'deepdive'}
	<div class="visual visual-dive" aria-hidden="true">
		<div class="dive-head">
			<p class="dive-eyebrow">{dive.windowTitle} · {jotaiOption.name}</p>
			<ul class="dive-chips">
				{#each t.chips as chip}
					<li>{chip}</li>
				{/each}
			</ul>
		</div>
		<div class="dive-block">
			<p class="dive-block-title">{dive.metrics}</p>
			<div class="metric">
				<div class="metric-row">
					<span>{dive.churn}</span>
					<span class="metric-values"><s>38</s> → <strong>9</strong></span>
				</div>
				<div class="metric-bars">
					<span class="bar bar-today" style="--bar: 82%"></span>
					<span class="bar bar-after" style="--bar: 19%"></span>
				</div>
			</div>
			<div class="metric">
				<div class="metric-row">
					<span>{dive.bundle}</span>
					<span class="metric-values">12 → <strong class="worse">18 kB</strong></span>
				</div>
				<div class="metric-bars">
					<span class="bar bar-today" style="--bar: 40%"></span>
					<span class="bar bar-worse" style="--bar: 60%"></span>
				</div>
			</div>
		</div>
	</div>
{:else if kind === 'ondemand'}
	<div class="visual visual-ondemand" aria-hidden="true">
		<div class="bubble bubble-dev">
			<code class="pick-key">{t.onDemand.reference}</code>
			<p>{t.onDemand.question}</p>
		</div>
		<div class="picked">
			<span class="picked-key">#1</span>
			<table>
				<thead>
					<tr>
						<th>{t.criterion}</th>
						<th>{t.stay}</th>
						<th>Jotai</th>
					</tr>
				</thead>
				<tbody>
					{#each t.onDemand.rows as [criterion, stay, jotai], index (criterion)}
						<tr class={index === t.onDemand.rows.length - 1 ? 'row-new' : ''}>
							<th scope="row">
								{criterion}
								{#if index === t.onDemand.rows.length - 1}
									<span class="new-tag">{t.onDemand.tag}</span>
								{/if}
							</th>
							<td>{stay}</td>
							<td>{jotai}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>
{:else if kind === 'local'}
	<div class="visual visual-local" aria-hidden="true">
		<div class="terminal">
			<p><span class="terminal-prompt">$</span> claude mcp list</p>
			<p class="terminal-ok"><span>✓</span> reasonboard · {t.connected}</p>
			<p class="terminal-dim">http://127.0.0.1:51234/d/7f3a…</p>
		</div>
		<ul class="local-facts">
			{#each t.localFacts as fact}
				<li>{fact}</li>
			{/each}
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
	}

	.mini-card-head {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: var(--font-body);
	}

	.mini-card-head strong {
		font-size: var(--text-s);
		line-height: 1.25;
	}

	.mini-fit {
		color: var(--color-ink);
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
		font-size: 0.72rem;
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
		font-size: 0.72rem;
		font-weight: 500;
	}

	.visual-matrix thead th:first-child {
		text-align: left;
	}

	.visual-matrix tbody th {
		color: var(--color-ink);
		font-weight: 500;
		text-align: left;
	}

	.visual-matrix .weight {
		display: block;
		margin-top: 0.15rem;
		color: var(--color-muted);
		font-size: 0.72rem;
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
		font-weight: 700;
		box-shadow: inset 0 0 0 1.5px var(--color-frame);
	}

	.visual-matrix .fit-row th,
	.visual-matrix .fit-row td {
		border-bottom: 0;
	}

	.visual-matrix .fit-row th {
		color: var(--color-muted);
		font-size: 0.72rem;
	}

	.visual-matrix .fit-row strong {
		font-family: var(--font-body);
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
		font-size: 9px;
	}

	.diagram-note {
		margin-top: 0.5rem;
		color: var(--color-muted);
		font-size: 0.72rem;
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
		font-family: var(--font-body);
		font-size: var(--text-xs);
		font-weight: 600;
	}

	.chat-topics {
		color: var(--color-muted);
		font-size: 0.72rem;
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
		border: 1px solid var(--color-line-strong);
	}

	.bubble-agent {
		align-self: flex-start;
		background: var(--color-surface-soft);
	}

	.bubble-meta {
		display: block;
		margin-top: 0.2rem;
		color: var(--color-muted);
		font-size: 0.72rem;
	}

	.bubble :global(code) {
		padding: 0 0.2em;
		border-radius: 3px;
		background: var(--color-surface);
		color: var(--color-ink);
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
		color: var(--color-muted);
		font-size: 0.72rem;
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
		border-radius: var(--radius-xs);
		color: var(--color-muted);
		font-size: 0.72rem;
	}

	.dive-block {
		padding-top: 0.5rem;
		border-top: 1px solid var(--color-line);
	}

	.dive-block-title {
		margin-bottom: 0.35rem;
		color: var(--color-muted);
		font-size: 0.72rem;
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
		font-size: 0.72rem;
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
		border-radius: var(--radius-xs);
		background: var(--color-line-strong);
	}

	.bar-after {
		background: var(--color-good);
	}

	.bar-worse {
		background: var(--color-bad);
	}

	.visual-ondemand {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}

	.visual-ondemand .bubble-dev {
		background: var(--color-surface);
	}

	.visual-ondemand .pick-key {
		padding: 0;
		background: none;
		color: var(--color-primary-text);
		font-size: 0.72rem;
	}

	.picked {
		position: relative;
		padding: 0.5rem 0.6rem;
		border: 1.5px dashed var(--color-primary);
		border-radius: var(--radius-m);
		background: var(--color-surface);
	}

	.picked-key {
		position: absolute;
		top: -0.65rem;
		left: 0.6rem;
		padding: 0 0.4rem;
		border-radius: var(--radius-xs);
		background: var(--color-primary);
		color: var(--color-primary-ink);
		font-size: 0.72rem;
		font-weight: 600;
	}

	.picked table {
		width: 100%;
		border-collapse: collapse;
		font-size: var(--text-xs);
		line-height: 1.4;
	}

	.picked th,
	.picked td {
		padding: 0.45rem 0.4rem;
		border-bottom: 1px solid var(--color-line);
		text-align: left;
		vertical-align: top;
	}

	.picked thead th {
		color: var(--color-muted);
		font-size: 0.72rem;
		font-weight: 500;
	}

	.picked tbody th {
		font-weight: 500;
	}

	.picked .row-new th,
	.picked .row-new td {
		border-bottom: 0;
		background: var(--color-surface-soft);
	}

	.new-tag {
		display: inline-block;
		margin-left: 0.25rem;
		padding: 0 0.35rem;
		border: 1px solid var(--color-primary);
		border-radius: var(--radius-xs);
		color: var(--color-primary-text);
		font-size: 0.68rem;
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
		font-size: 0.72rem;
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
		border-radius: var(--radius-xs);
		color: var(--color-muted);
		font-size: 0.72rem;
	}
</style>
