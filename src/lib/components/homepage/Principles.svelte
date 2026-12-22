<script lang="ts">
	import { principles } from '#lib/data/principles';
</script>

<section id="principles" class="principles">
	<div class="container">
		<div class="principles-head">
			<p class="eyebrow">Three rules</p>
			<h2>The page has one job: let you decide.</h2>
		</div>

		<ol class="principle-list">
			{#each principles as item, index}
				<li>
					<span class="principle-num">{String(index + 1).padStart(2, '0')}</span>
					<h3>{item.title}</h3>
					<p>{item.body}</p>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	.principles {
		padding-block: var(--space-2xl);
		background: var(--color-band-bg);
		color: var(--color-band-ink);
	}

	.principles .eyebrow {
		color: var(--color-band-accent);
	}

	.principles-head h2 {
		max-width: 20ch;
		font-size: var(--text-3xl);
		color: var(--color-band-ink);
	}

	.principle-list {
		display: grid;
		gap: var(--space-m);
		margin: var(--space-xl) 0 0;
		padding: 0;
		list-style: none;
	}

	.principle-list li {
		padding-top: var(--space-s);
		border-top: 1px solid var(--color-band-line);
	}

	.principle-num {
		color: var(--color-band-accent);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
	}

	.principle-list h3 {
		margin-top: var(--space-xs);
		font-size: var(--text-l);
		color: var(--color-band-ink);
	}

	.principle-list p {
		margin-top: 0.4rem;
		color: var(--color-band-muted);
		font-size: var(--text-s);
	}

	@media (min-width: 56rem) {
		.principle-list {
			grid-template-columns: repeat(3, 1fr);
		}
	}
</style>
