<script lang="ts">
	import Icon from '#lib/components/global/Icon.svelte';
	import Seo from '#lib/components/global/Seo.svelte';
	import Configuration from '#lib/components/guide/Configuration.svelte';
	import ContextPicker from '#lib/components/guide/ContextPicker.svelte';
	import DecisionBar from '#lib/components/guide/DecisionBar.svelte';
	import DeepDives from '#lib/components/guide/DeepDives.svelte';
	import DiscussionPanel from '#lib/components/guide/DiscussionPanel.svelte';
	import MCPTools from '#lib/components/guide/MCPTools.svelte';
	import OptionCards from '#lib/components/guide/OptionCards.svelte';
	import PrivacySecurity from '#lib/components/guide/PrivacySecurity.svelte';
	import ProjectReferences from '#lib/components/guide/ProjectReferences.svelte';
	import TopBar from '#lib/components/guide/TopBar.svelte';
	import { guideSections } from '#lib/data/guide';
	import { i18n } from '#lib/i18n';

	const t = $derived(i18n.messages.guide);
</script>

<Seo
	title={t.seoTitle} description={t.seoDescription}
/>

<section class="guide-hero">
	<div class="container">
		<h1>{t.title}</h1>
		<p class="lede">
			{t.lede}
		</p>
		<div class="guide-hero-actions">
			<a class="btn btn-primary" href={i18n.href('/#quick-start')}>
				{t.quickStart}
				<Icon name="arrow-right" size={18} />
			</a>
			<a class="btn btn-secondary" href={i18n.href('/#demo')}>{t.demo}</a>
		</div>
	</div>
</section>

<div class="container guide-layout">
	<nav class="guide-toc" aria-label={t.toc}>
		<p class="guide-toc-title">{t.toc}</p>
		<ol>
			{#each guideSections[i18n.locale] as section (section.id)}
				<li>
					<a href={`#${section.id}`}>
						{section.title}
					</a>
				</li>
			{/each}
		</ol>
	</nav>

	<div class="guide-content">
		<TopBar />
		<ProjectReferences />
		<OptionCards />
		<DiscussionPanel />
		<ContextPicker />
		<DeepDives />
		<DecisionBar />
		<MCPTools />
		<Configuration />
		<PrivacySecurity />

		<aside class="guide-extra" aria-labelledby="guide-extra-h">
			{#if i18n.locale === 'es'}
				<h2 id="guide-extra-h">Guarda cualquier sección como imagen</h2>
				<p>
					Pasa el puntero sobre una sección o un bloque y aparecen dos botones junto a su título:
					<strong>Copy as image</strong> pone un PNG en el portapapeles y <strong>Download PNG</strong>
					lo guarda. La imagen se dibuja al doble de la resolución de pantalla, en tu tema claro u oscuro
					actual y con todo el contenido, sin barras de desplazamiento ni controles, y lleva el nombre de
					la sección, por ejemplo <code>comparison.png</code>. Si tu navegador no puede copiar imágenes,
					usa <strong>Download PNG</strong>; las versiones antiguas de Safari descargan un
					<code>.svg</code>.
				</p>
			{:else}
				<h2 id="guide-extra-h">Save any section as an image</h2>
				<p>
					Point at a section or a block and two buttons appear next to its title:
					<strong>Copy as image</strong> puts a PNG on the clipboard and <strong>Download PNG</strong>
					saves it. The image is drawn at twice the screen resolution in your current light or dark
					theme with the whole content, without scrollbars or controls, and is named after the section
					— for example <code>comparison.png</code>. If your browser can’t copy images, use
					<strong>Download PNG</strong>; older Safari downloads an <code>.svg</code> instead.
				</p>
			{/if}
		</aside>
	</div>
</div>

<style>
	.guide-hero {
		padding-block: var(--space-2xl) var(--space-xl);
	}

	.guide-hero h1 {
		max-width: 20ch;
		font-size: var(--text-4xl);
	}

	.guide-hero .lede {
		max-width: 46rem;
	}

	.guide-hero-actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-s);
		margin-top: var(--space-l);
	}

	.guide-layout {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--space-l);
		padding-bottom: var(--space-2xl);
	}

	.guide-toc {
		align-self: start;
		padding: var(--space-s);
		border: 1px solid var(--color-line);
		border-radius: var(--radius-m);
		background: var(--color-surface);
	}

	.guide-toc-title {
		margin-bottom: 0.35rem;
		color: var(--color-muted);
		font-size: var(--text-xs);
		font-weight: 600;
	}

	.guide-toc ol {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.guide-toc a {
		display: block;
		padding: 0.3rem 0.4rem;
		border-radius: var(--radius-xs);
		color: var(--color-muted);
		font-size: var(--text-s);
		line-height: 1.35;
		text-decoration: none;
	}

	.guide-toc a:hover {
		background: var(--color-surface-soft);
		color: var(--color-primary-text);
	}

	.guide-extra {
		margin-top: var(--space-xl);
		padding: var(--space-m);
		border: 1px solid var(--color-line);
		border-radius: var(--radius-l);
		background: var(--color-surface-soft);
	}

	.guide-extra h2 {
		font-size: var(--text-l);
	}

	.guide-extra p {
		margin-top: 0.4rem;
		color: var(--color-muted);
		font-size: var(--text-s);
	}

	.guide-extra p strong {
		color: var(--color-ink);
	}

	@media (min-width: 62rem) {
		.guide-layout {
			grid-template-columns: minmax(0, 15rem) minmax(0, 1fr);
			gap: var(--space-2xl);
		}

		.guide-toc {
			position: sticky;
			top: calc(var(--header-height) + var(--space-m));
			max-height: calc(100svh - var(--header-height) - 2 * var(--space-m));
			overflow-y: auto;
		}
	}
</style>
