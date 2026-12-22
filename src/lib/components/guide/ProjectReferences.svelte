<script lang="ts">
	import { i18n } from '#lib/i18n';
	import GuideSection from './GuideSection.svelte';
</script>

<GuideSection id="project-references">
	{#if i18n.locale === 'es'}
		<div class="guide-cards">
			<article class="guide-card">
				<h3>Archivos</h3>
				<p>
					<code>app/stores/auth.ts</code> o <code>auth.ts:42</code> se abren en tu editor, en la línea
					indicada si la hay. Una ruta parcial funciona cuando coincide con un solo archivo del proyecto.
				</p>
			</article>
			<article class="guide-card">
				<h3>Funciones y tipos</h3>
				<p>
					<code>ensureReady()</code> o <code>RequireUid</code> se abren donde están
					<strong>definidos</strong>. reasonBoard busca la definición en los archivos fuente del proyecto.
				</p>
			</article>
			<article class="guide-card">
				<h3>Carpetas</h3>
				<p>
					<code>app/stores/</code> copia su ruta al portapapeles al hacer clic. Abrir una carpeta en un
					editor iniciaría una ventana nueva de espacio de trabajo.
				</p>
			</article>
		</div>

		<div class="guide-prose refs-prose">
			<p>
				Las referencias enlazadas aparecen en el color de acento y subrayadas. Los métodos de librerías,
				las rutas web y todo lo que reasonBoard no encuentra en el proyecto quedan como texto normal, así
				que un enlace siempre lleva a un destino real. Solo se enlazan los archivos que existen en el
				árbol del proyecto: la página nunca crea un enlace al editor a partir de texto del agente que
				apunte fuera de tu proyecto.
			</p>
			<p>
				La primera vez que abres una, el navegador pregunta si quieres abrir tu editor. Marca la opción de
				<strong>permitir siempre</strong> para que no vuelva a preguntar. Para cambiar de editor, usa el
				selector <strong>Linked editor</strong> de la <a href="#top-bar">barra superior</a>; la elección
				llega a todas las pestañas abiertas de reasonBoard.
			</p>
		</div>
	{:else}
		<div class="guide-cards">
			<article class="guide-card">
				<h3>Files</h3>
				<p>
					<code>app/stores/auth.ts</code> or <code>auth.ts:42</code> open in your editor, at the line
					when one is given. A partial path works when it matches exactly one file in the project.
				</p>
			</article>
			<article class="guide-card">
				<h3>Functions and types</h3>
				<p>
					<code>ensureReady()</code> or <code>RequireUid</code> open where they are
					<strong>defined</strong>. reasonBoard looks the definition up in the project’s source files.
				</p>
			</article>
			<article class="guide-card">
				<h3>Folders</h3>
				<p>
					<code>app/stores/</code> copies its path to the clipboard when clicked. Opening a folder in
					an editor would start a new workspace window instead.
				</p>
			</article>
		</div>

		<div class="guide-prose refs-prose">
			<p>
				Linked references appear in the accent colour with an underline. Library methods, routes and
				anything reasonBoard cannot find in the project stay plain text, so a link always means a real
				target. Only files that exist in the project tree become links — the page never builds an
				editor link from agent text outside your project.
			</p>
			<p>
				The first time you open one, your browser asks whether to open your editor. Tick
				<strong>always allow</strong> to skip that prompt afterwards. To change the editor, use the
				<strong>Linked editor</strong> picker in the <a href="#top-bar">top bar</a>; the choice reaches every
				open reasonBoard tab.
			</p>
		</div>
	{/if}
</GuideSection>

<style>
	.refs-prose {
		margin-top: var(--space-m);
	}
</style>
