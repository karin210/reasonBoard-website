<script lang="ts">
	import { tick } from 'svelte';
	import Logo from '#lib/components/global/Logo.svelte';
	import { demoDecision } from '#lib/data/demo';
	import { fitPercent, levelTone, reversibilityTone } from '#lib/utils/decision';

	let selected = $state<string | null>(null);
	let decided = $state<string | null>(null);
	let demoEl: HTMLDivElement | undefined = $state();
	let resultEl: HTMLDivElement | undefined = $state();

	const recommendedOption = $derived(
		demoDecision.options.find((option) => option.id === demoDecision.recommendation.optionId)
	);
	const selectedOption = $derived(
		demoDecision.options.find((option) => option.id === selected) ?? null
	);
	const decidedOption = $derived(
		demoDecision.options.find((option) => option.id === decided) ?? null
	);

	async function confirm() {
		if (!selected) return;
		decided = selected;
		await tick();
		resultEl?.focus();
	}

	async function reset() {
		decided = null;
		selected = null;
		await tick();
		demoEl?.querySelector<HTMLInputElement>('input[name="demo-option"]')?.focus();
	}
</script>

<section class="demo-window" aria-label="Interactive demo of the reasonBoard decision page">
	<div class="demo-chrome" aria-hidden="true">
		<span class="demo-dots"><span></span><span></span><span></span></span>
		<span class="demo-url">127.0.0.1/d/7f3a…</span>
		<span class="demo-local">local</span>
	</div>

	<div class="demo-topbar">
		<span class="demo-brand"><Logo size={18} /> reasonBoard</span>
		<span class="demo-status"><span class="demo-status-dot"></span>Agent waiting for you</span>
	</div>

	<div class="demo-body" bind:this={demoEl}>
		<div class="demo-intro">
			<p class="eyebrow">Decision needed</p>
			<h2 class="demo-title">{demoDecision.title}</h2>
			<p class="demo-context">{demoDecision.context}</p>
		</div>

		<aside class="demo-rec" aria-label="Agent recommendation">
			<p class="demo-rec-label">Agent recommends</p>
			<p class="demo-rec-choice">{recommendedOption?.name ?? ''}</p>
			<p class="demo-rec-why">{demoDecision.recommendation.rationale}</p>
		</aside>

		<fieldset class="demo-options" disabled={decided !== null}>
			<legend class="visually-hidden">Choose an option</legend>
			{#each demoDecision.options as option (option.id)}
				<label class="demo-card {selected === option.id ? 'is-selected' : ''}">
					<input type="radio" name="demo-option" value={option.id} bind:group={selected} />
					<span class="demo-card-head">
						<span class="demo-card-name">{option.name}</span>
						{#if option.id === demoDecision.recommendation.optionId}
							<span class="tag">Recommended</span>
						{/if}
					</span>
					<span class="demo-card-summary">{option.summary}</span>
					<span class="demo-badges">
						<span class="badge badge-{levelTone(option.effort)}">Effort {option.effort}</span>
						<span class="badge badge-{levelTone(option.risk)}">Risk {option.risk}</span>
						<span class="badge badge-{reversibilityTone(option.reversibility)}">
							Reversible {option.reversibility}
						</span>
					</span>
					<span class="demo-fit">
						<span>Weighted fit</span>
						<strong>{fitPercent(option, demoDecision.criteria)}%</strong>
					</span>
				</label>
			{/each}
		</fieldset>

		<div class="demo-bar">
			{#if decidedOption}
				<div class="demo-result" bind:this={resultEl} tabindex="-1" role="status">
					<div class="demo-result-head">
						<span class="demo-result-title">Decision sent to the agent</span>
						<button class="demo-reset" type="button" onclick={reset}>Try again</button>
					</div>
					<pre><code>status: decided
option: {decidedOption.id}</code></pre>
					<p class="demo-result-note">
						The agent receives this as the tool result and continues in the same turn.
					</p>
				</div>
			{:else}
				<p class="demo-choice">
					<span>Your choice</span>
					<output aria-live="polite">{selectedOption?.name ?? 'Select an option'}</output>
				</p>
				<button
					class="btn btn-primary demo-confirm"
					type="button"
					disabled={!selected}
					onclick={confirm}
				>
					Confirm decision
				</button>
			{/if}
		</div>
	</div>
</section>

<style>
	.demo-window {
		border: 1px solid var(--color-line-strong);
		border-radius: var(--radius-l);
		background: var(--color-surface);
		box-shadow: var(--shadow-lg);
		overflow: hidden;
	}

	.demo-chrome {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.55rem 0.8rem;
		border-bottom: 1px solid var(--color-line);
		background: var(--color-surface-soft);
	}

	.demo-dots {
		display: flex;
		gap: 0.28rem;
	}

	.demo-dots span {
		width: 0.5rem;
		height: 0.5rem;
		border-radius: 50%;
		background: var(--color-line-strong);
	}

	.demo-url {
		flex: 1;
		min-width: 0;
		padding: 0.2rem 0.55rem;
		border: 1px solid var(--color-line);
		border-radius: 999px;
		background: var(--color-surface);
		color: var(--color-muted);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		text-align: center;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.demo-local {
		padding: 0.12rem 0.4rem;
		border: 1px solid color-mix(in srgb, var(--color-tertiary) 35%, transparent);
		border-radius: 999px;
		color: var(--color-tertiary);
		font-family: var(--font-mono);
		font-size: 0.62rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.demo-topbar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-s);
		padding: 0.6rem 0.9rem;
		border-bottom: 1px solid var(--color-line);
	}

	.demo-brand {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		font-family: var(--font-display);
		font-size: 0.95rem;
		font-weight: 700;
		letter-spacing: -0.02em;
	}

	.demo-status {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.2rem 0.55rem;
		border: 1px solid var(--color-line);
		border-radius: 999px;
		color: var(--color-muted);
		font-size: var(--text-xs);
		white-space: nowrap;
	}

	.demo-status-dot {
		width: 0.45rem;
		height: 0.45rem;
		border-radius: 50%;
		background: var(--color-good);
		box-shadow: 0 0 0 3px var(--color-good-soft);
		animation: demo-pulse 2.8s ease-in-out infinite;
	}

	@keyframes demo-pulse {
		0%,
		100% {
			box-shadow: 0 0 0 3px var(--color-good-soft);
		}

		50% {
			box-shadow: 0 0 0 5px color-mix(in srgb, var(--color-good) 18%, transparent);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.demo-status-dot {
			animation: none;
		}
	}

	.demo-body {
		padding: var(--space-m);
		container-type: inline-size;
		container-name: demo;
	}

	.demo-body .eyebrow {
		margin-bottom: 0.35rem;
		font-size: 0.62rem;
	}

	.demo-title {
		font-size: clamp(1rem, 0.95rem + 0.5cqi, 1.2rem);
		line-height: 1.25;
	}

	.demo-context {
		margin-top: 0.35rem;
		color: var(--color-muted);
		font-size: var(--text-xs);
	}

	.demo-rec {
		margin-top: var(--space-s);
		padding: 0.6rem 0.75rem;
		border: 1px solid color-mix(in srgb, var(--color-primary) 30%, transparent);
		border-radius: var(--radius-s);
		background: var(--color-primary-soft);
	}

	.demo-rec-label {
		color: var(--color-primary);
		font-family: var(--font-mono);
		font-size: 0.6rem;
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.demo-rec-choice {
		margin-top: 0.1rem;
		font-family: var(--font-display);
		font-size: 0.9rem;
		font-weight: 600;
	}

	.demo-rec-why {
		margin-top: 0.2rem;
		color: var(--color-muted);
		font-size: var(--text-xs);
		line-height: 1.45;
	}

	.demo-options {
		display: grid;
		gap: var(--space-xs);
		margin: var(--space-s) 0 0;
		padding: 0;
		border: 0;
		min-width: 0;
	}

	.demo-card {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		padding: 0.75rem;
		border: 1.5px solid var(--color-line);
		border-radius: var(--radius-m);
		background: var(--color-surface);
		cursor: pointer;
		transition:
			border-color 150ms ease,
			box-shadow 150ms ease,
			background-color 150ms ease;
	}

	.demo-card:hover {
		border-color: var(--color-line-strong);
	}

	.demo-card:has(input:focus-visible) {
		outline: 2px solid var(--color-primary);
		outline-offset: 2px;
	}

	.demo-card.is-selected {
		border-color: var(--color-primary);
		box-shadow: 0 0 0 3px var(--color-primary-soft);
	}

	.demo-card:has(input:disabled) {
		cursor: default;
	}

	.demo-card input {
		position: absolute;
		width: 1px;
		height: 1px;
		opacity: 0;
	}

	.demo-card-head {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 0.4rem;
	}

	.demo-card-name {
		font-family: var(--font-display);
		font-size: 0.88rem;
		font-weight: 600;
		line-height: 1.25;
	}

	.demo-card .tag {
		padding: 0.16em 0.45em;
		font-size: 0.62rem;
	}

	.demo-card-summary {
		color: var(--color-muted);
		font-size: var(--text-xs);
		line-height: 1.45;
	}

	.demo-badges {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem;
	}

	.demo-badges .badge {
		padding: 0.14em 0.45em;
		font-size: 0.66rem;
	}

	.demo-fit {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.5rem;
		margin-top: auto;
		padding-top: 0.35rem;
		border-top: 1px dashed var(--color-line);
		color: var(--color-muted);
		font-size: var(--text-xs);
	}

	.demo-fit strong {
		color: var(--color-ink);
		font-family: var(--font-display);
		font-size: 0.95rem;
	}

	.demo-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-s);
		margin-top: var(--space-s);
		padding-top: var(--space-s);
		border-top: 1px solid var(--color-line);
	}

	.demo-choice {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
		min-width: 0;
	}

	.demo-choice span {
		color: var(--color-muted);
		font-family: var(--font-mono);
		font-size: 0.6rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.demo-choice output {
		font-size: var(--text-s);
		font-weight: 600;
	}

	.demo-confirm {
		min-height: 2.4rem;
		padding: 0.5rem 0.9rem;
		font-size: var(--text-xs);
	}

	.demo-result {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		width: 100%;
	}

	.demo-result:focus {
		outline: 2px solid var(--color-primary);
		outline-offset: 3px;
		border-radius: var(--radius-s);
	}

	.demo-result-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-s);
	}

	.demo-result-title {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		color: var(--color-good);
		font-size: var(--text-s);
		font-weight: 700;
	}

	.demo-result-title::before {
		content: '';
		width: 0.5rem;
		height: 0.5rem;
		border-radius: 50%;
		background: var(--color-good);
	}

	.demo-result pre {
		margin: 0;
		padding: 0.5rem 0.6rem;
		border-radius: var(--radius-s);
		background: var(--color-code-surface);
		color: var(--color-code-ink);
		font-size: 0.68rem;
		line-height: 1.5;
		overflow-x: auto;
	}

	.demo-result-note {
		color: var(--color-muted);
		font-size: var(--text-xs);
	}

	.demo-reset {
		padding: 0.2rem;
		border: 0;
		background: none;
		color: var(--color-primary);
		font-size: var(--text-xs);
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 2px;
		cursor: pointer;
	}

	@container demo (min-width: 30rem) {
		.demo-options {
			grid-template-columns: 1fr 1fr;
		}
	}
</style>
