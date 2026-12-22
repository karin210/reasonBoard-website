<script lang="ts">
	import RichText from '#lib/components/global/RichText.svelte';
	import { useCaseScreenshots, type Screenshot } from '#lib/data/use-case';
	import { i18n } from '#lib/i18n';

	const t = $derived(i18n.messages.howItWorks.useCase);
	const shots = $derived(useCaseScreenshots[i18n.locale]);
</script>

{#snippet screenshot(shot: Screenshot, alt: string)}
	<!-- One link per colour scheme, so the full-size image matches the one on the page. -->
	{#each ['light', 'dark'] as const as scheme (scheme)}
		<a class="shot shot-{scheme}" href={shot[scheme]} target="_blank" title={t.enlarge}>
			<img src={shot[scheme]} {alt} width={shot.width} height={shot.height} loading="lazy" />
		</a>
	{/each}
{/snippet}

<div class="use-case">
	<header class="use-case-head">
		<h3>{t.title}</h3>
		<p>{t.lede}</p>
	</header>

	<div class="use-case-grid">
		<figure class="use-case-terminal">
			<div class="terminal">
				<p class="terminal-title">{t.terminalTitle}</p>
				<div class="terminal-body">
					<p class="terminal-prompt"><span aria-hidden="true">&gt;</span> {t.prompt}</p>
					<p class="terminal-line"><span aria-hidden="true">●</span> {t.research}</p>
					<p class="terminal-detail">{t.researchDetail}</p>
					<p class="terminal-line"><span aria-hidden="true">●</span> {t.opening}</p>
					<p class="terminal-detail">{t.openingDetail}</p>
					<p class="terminal-waiting">{t.waiting}</p>
				</div>
			</div>
			<figcaption><RichText text={t.terminalCaption} /></figcaption>
		</figure>

		<figure class="use-case-view">
			{@render screenshot(shots.view, t.viewAlt)}
			<figcaption><RichText text={t.viewCaption} /></figcaption>
		</figure>

		<figure class="use-case-diagram">
			{@render screenshot(shots.diagram, t.diagramAlt)}
			<figcaption><RichText text={t.diagramCaption} /></figcaption>
		</figure>
	</div>
</div>

<style>
	.use-case {
		margin-top: var(--space-2xl);
	}

	.use-case-head {
		max-width: 44rem;
		margin-bottom: var(--space-l);
	}

	.use-case-head h3 {
		font-size: var(--text-2xl);
	}

	.use-case-head p {
		margin-top: var(--space-2xs);
		color: var(--color-muted);
	}

	.use-case-grid {
		display: grid;
		gap: var(--space-l);
	}

	figure {
		min-width: 0;
		margin: 0;
	}

	figcaption {
		margin-top: var(--space-xs);
		color: var(--color-muted);
		font-size: var(--text-s);
	}

	figcaption :global(strong) {
		color: var(--color-ink);
	}

	.terminal {
		overflow: hidden;
		border: 1.5px solid var(--color-code-line);
		border-radius: var(--radius-l);
		background: var(--color-code-surface);
		color: var(--color-code-ink);
	}

	.terminal-title {
		margin: 0;
		padding: 0.6rem 1rem;
		border-bottom: 1px solid var(--color-code-line);
		color: var(--color-code-muted);
		font-size: var(--text-xs);
	}

	.terminal-body {
		padding: var(--space-s);
		font-family: var(--font-mono);
		font-size: var(--text-s);
		line-height: 1.6;
	}

	.terminal-body p {
		margin: 0;
		overflow-wrap: anywhere;
	}

	.terminal-prompt,
	.terminal-line {
		padding-left: 2ch;
		text-indent: -2ch;
	}

	.terminal-prompt {
		font-weight: 600;
	}

	.terminal-prompt span {
		color: var(--color-primary);
	}

	.terminal-body .terminal-line {
		margin-top: var(--space-s);
	}

	.terminal-line span {
		color: var(--color-code-good);
	}

	.terminal-detail {
		padding-left: 2ch;
		color: var(--color-code-muted);
	}

	.terminal-body .terminal-waiting {
		margin-top: var(--space-s);
		color: var(--color-code-muted);
	}

	.shot {
		overflow: hidden;
		border: 1.5px solid var(--color-frame);
		border-radius: var(--radius-l);
	}

	.shot:hover {
		border-color: var(--color-primary);
	}

	.shot img {
		display: block;
		width: 100%;
		height: auto;
	}

	.shot-light {
		display: block;
	}

	.shot-dark {
		display: none;
	}

	@media (prefers-color-scheme: dark) {
		.shot-light {
			display: none;
		}

		.shot-dark {
			display: block;
		}
	}

	@media (min-width: 60rem) {
		.use-case-grid {
			grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
			grid-template-rows: auto 1fr;
			column-gap: var(--space-xl);
		}

		.use-case-view {
			grid-column: 2;
			grid-row: 1 / span 2;
		}
	}
</style>
