<script lang="ts">
	import Icon from '#lib/components/global/Icon.svelte';
	import SectionHead from '#lib/components/global/SectionHead.svelte';
	import { steps } from '#lib/data/how-it-works';
</script>

<section id="how-it-works" class="section">
	<div class="container">
		<SectionHead
			index="01"
			eyebrow="The loop"
			title="From a trade-off in chat to a click in your browser."
			lede="reasonBoard does not decide for you, and it does not write another report. It puts the options where you can compare them, then returns one answer to the agent."
		/>

		<ol class="steps">
			{#each steps as step}
				<li class="step">
					<span class="step-number">{step.number}</span>
					<p class="step-tag">{step.tag}</p>
					<h3>{step.title}</h3>
					<p class="step-body">{step.body}</p>
				</li>
			{/each}
		</ol>

		<div class="loop-note">
			<Icon name="bolt" size={20} />
			<p>
				The agent waits while you read, so the decision comes back as a tool result —
				not as another message you have to type.
			</p>
		</div>
	</div>
</section>

<style>
	.steps {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
		gap: var(--space-m);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.step {
		position: relative;
		padding: var(--space-m);
		border: 1px solid var(--color-line);
		border-radius: var(--radius-l);
		background: var(--color-surface);
		box-shadow: var(--shadow-sm);
	}

	.step-number {
		display: inline-grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		margin-bottom: var(--space-s);
		border-radius: 50%;
		background: var(--color-primary-soft);
		color: var(--color-primary);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 700;
	}

	.step-tag {
		margin-bottom: 0.35rem;
		color: var(--color-primary);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		letter-spacing: 0.02em;
		overflow-wrap: anywhere;
	}

	.step h3 {
		font-size: var(--text-l);
	}

	.step-body {
		margin-top: 0.4rem;
		color: var(--color-muted);
		font-size: var(--text-s);
	}

	.loop-note {
		display: flex;
		align-items: flex-start;
		gap: 0.6rem;
		margin-top: var(--space-l);
		padding: var(--space-s) var(--space-m);
		border-left: 3px solid var(--color-primary);
		border-radius: 0 var(--radius-s) var(--radius-s) 0;
		background: var(--color-primary-soft);
		color: var(--color-ink);
		font-size: var(--text-s);
	}

	.loop-note :global(svg) {
		flex: none;
		margin-top: 0.15rem;
		color: var(--color-primary);
	}
</style>
