<script lang="ts">
	import { principles } from '#lib/data/principles';
	import { i18n } from '#lib/i18n';
</script>

<section id="principles" class="principles">
	<div class="container">
		<div class="principles-head">
			<h2>{i18n.messages.principles.title}</h2>
		</div>

		<ol class="principle-list">
			{#each principles[i18n.locale] as item (item.title)}
				<li>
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
