<script lang="ts">
	import CodeBlock from '#lib/components/global/CodeBlock.svelte';
	import CopyButton from '#lib/components/global/CopyButton.svelte';
	import RichText from '#lib/components/global/RichText.svelte';
	import SectionHead from '#lib/components/global/SectionHead.svelte';
	import { site } from '#lib/data/site';
	import { i18n } from '#lib/i18n';

	const t = $derived(i18n.messages.quickStart);
</script>

<section id="quick-start" class="section">
	<div class="container">
		<SectionHead
			title={t.title} lede={t.lede}
		/>

		<div class="quickstart-grid">
			<div class="quickstart-steps">
				<div class="qs-step">
					<span class="qs-num">1</span>
					<div class="qs-body">
						<h3>{t.requirements.title}</h3>
						<p>
							{t.requirements.body}
						</p>
					</div>
				</div>

				<div class="qs-step">
					<span class="qs-num">2</span>
					<div class="qs-body">
						<h3>{t.setup.title}</h3>
						<div class="qs-code">
							<CodeBlock label={t.setup.codeLabel} code={site.installCommand} />
						</div>
						<p class="qs-note">
							{t.setup.note}
						</p>
					</div>
				</div>

				<div class="qs-step">
					<span class="qs-num">3</span>
					<div class="qs-body">
						<h3>{t.ask.title}</h3>
						<div class="prompt-card">
							<div class="prompt-head">
								<span class="prompt-label">{t.ask.label}</span>
								<CopyButton code={t.ask.prompt} tone="surface" />
							</div>
							<p>{t.ask.prompt}</p>
						</div>
						<p class="qs-note">
							{t.ask.note}
						</p>
					</div>
				</div>
			</div>

			<aside class="quickstart-aside">
				<div class="aside-card">
					<h3>{t.tips.title}</h3>
					<ul>
						{#each t.tips.items as tip}
							<li><RichText text={tip} /></li>
						{/each}
					</ul>
				</div>

				<div class="aside-card aside-card-quiet">
					<h3>{t.agents.title}</h3>
					<p>
						<RichText text={t.agents.body} />
					</p>
				</div>

				<div class="aside-card aside-card-quiet">
					<h3>{t.cloud.title}</h3>
					<p>
						<RichText text={t.cloud.body} />
					</p>
				</div>
			</aside>
		</div>
	</div>
</section>

<style>
	.quickstart-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--space-xl);
		align-items: start;
	}

	.quickstart-steps {
		display: flex;
		flex-direction: column;
		gap: var(--space-l);
		min-width: 0;
	}

	.qs-step {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		gap: var(--space-s);
		min-width: 0;
	}

	.qs-body {
		min-width: 0;
	}

	.qs-num {
		display: inline-grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border: 1.5px solid var(--color-frame);
		border-radius: 50%;
		background: var(--color-surface);
		color: var(--color-ink);
		font-size: var(--text-xs);
		font-weight: 700;
	}

	.qs-body h3 {
		font-size: var(--text-l);
	}

	.qs-body p {
		margin-top: 0.3rem;
		color: var(--color-muted);
		font-size: var(--text-s);
	}

	.qs-code {
		margin-top: var(--space-s);
		min-width: 0;
	}

	.qs-body .qs-note {
		margin-top: var(--space-xs);
		color: var(--color-muted);
		font-size: var(--text-xs);
	}

	.prompt-card {
		margin-top: var(--space-s);
		padding: var(--space-s);
		border: 1px solid var(--color-line);
		border-radius: var(--radius-m);
		background: var(--color-surface-soft);
	}

	.prompt-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-s);
	}

	.prompt-label {
		color: var(--color-muted);
		font-size: var(--text-xs);
	}

	.prompt-card > p {
		margin-top: var(--space-xs);
		color: var(--color-ink);
		font-size: var(--text-s);
		overflow-wrap: anywhere;
	}

	.quickstart-aside {
		display: flex;
		flex-direction: column;
		gap: var(--space-l);
		min-width: 0;
	}

	.aside-card {
		min-width: 0;
		padding-top: var(--space-s);
		border-top: 1.5px solid var(--color-frame);
	}

	.aside-card h3 {
		font-size: var(--text-l);
	}

	.aside-card ul {
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
		margin: var(--space-s) 0 0;
		padding: 0;
		list-style: none;
	}

	.aside-card li {
		padding-top: 0.55rem;
		border-top: 1px solid var(--color-line);
		color: var(--color-muted);
		font-size: var(--text-s);
	}

	.aside-card li:first-child {
		padding-top: 0;
		border-top: 0;
	}

	.aside-card li :global(strong) {
		color: var(--color-ink);
	}

	.aside-card-quiet > p {
		margin-top: 0.4rem;
		color: var(--color-muted);
		font-size: var(--text-s);
	}

	@media (min-width: 60rem) {
		.quickstart-grid {
			grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.65fr);
		}

		.quickstart-aside {
			position: sticky;
			top: calc(var(--header-height) + var(--space-m));
		}
	}
</style>
