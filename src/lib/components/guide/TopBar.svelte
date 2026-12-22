<script lang="ts">
	import { i18n } from '#lib/i18n';
	import GuideSection from './GuideSection.svelte';
</script>

<GuideSection id="top-bar">
	{#if i18n.locale === 'es'}
		<div class="guide-prose">
			<h3 id="status-pill">El indicador de estado</h3>
			<p>Muestra la conexión del agente con la página, con un punto de color:</p>
			<ul>
				<li>
					<strong>Agent connected · waiting for you</strong> (verde): el agente espera tu decisión. Si
					hay un tiempo límite definido con <code>REASONBOARD_TIMEOUT_MS</code>, aparece una cuenta
					regresiva.
				</li>
				<li>
					<strong>Agent connected · answering…</strong> o <strong>working…</strong> (gris): está ocupado
					con algo de la página.
				</li>
				<li>
					<strong>Agent paused · not watching this page</strong> (ámbar): presionaste
					<kbd>Esc</kbd> o le escribiste en su chat, o la página no recibió tu foco en sus primeros 30
					segundos. Lo que hagas aquí se conserva hasta que digas “continue” en tu terminal.
				</li>
				<li>
					<strong>Agent not responding · check its terminal</strong> (ámbar): debería haber llamado de
					nuevo y no lo hizo. Puede que su cliente esté pidiendo tu aprobación; mira
					<a href="#configuration">cómo autorizar las herramientas una sola vez</a>.
				</li>
				<li>
					<strong>Decided · you can close this tab</strong> (o <strong>Stopped</strong>,
					<strong>Closed</strong>): la decisión está cerrada.
				</li>
			</ul>

			<h3 id="linked-editor">Linked editor: elige tu editor</h3>
			<p>
				<strong>Linked editor</strong> define en qué editor se abren las
				<a href="#project-references">referencias del proyecto</a> de la página: Zed, VS Code, Cursor,
				Windsurf, VSCodium o un IDE de JetBrains. La elección se aplica a todas las pestañas abiertas de
				reasonBoard.
			</p>
			<p>
				El selector solo aparece cuando la página tiene algo que se puede abrir, y se muestra en cuanto
				llega: un archivo que lista un análisis a fondo o una respuesta que menciona una ruta. reasonBoard
				detecta el editor cuando Claude Code se ejecuta en su terminal;
				<code>REASONBOARD_EDITOR</code> tiene prioridad sobre la detección, y el selector tiene prioridad
				sobre <code>REASONBOARD_EDITOR</code> hasta que se reinicie el servidor MCP.
			</p>

			<h3 id="stop-task">Stop task: termina la tarea completa</h3>
			<p>
				<strong>Stop task</strong> le indica al agente que deje de trabajar en toda la tarea, no solo en
				esta decisión. Requiere dos clics: el primero pone el botón en rojo y cambia su texto a
				<strong>Click again to stop</strong>; si cambias de idea, vuelve solo a su estado normal después
				de 4 segundos.
			</p>
			<p>
				Cuando confirmas, la llamada en espera del agente devuelve <code>stopped</code>: no hacer los
				cambios, no reintentar, terminar el turno. La página muestra un aviso que explica lo que pasó y los
				controles de decisión desaparecen. La conversación se puede seguir leyendo.
			</p>
		</div>
	{:else}
		<div class="guide-prose">
			<h3 id="status-pill">The status pill</h3>
			<p>The pill shows the agent’s connection to the page, with a coloured dot:</p>
			<ul>
				<li>
					<strong>Agent connected · waiting for you</strong> (green): the agent is waiting on your
					decision. If a timeout is set with <code>REASONBOARD_TIMEOUT_MS</code>, a countdown follows.
				</li>
				<li>
					<strong>Agent connected · answering…</strong> or <strong>working…</strong> (grey): it is busy
					with something from the page.
				</li>
				<li>
					<strong>Agent paused · not watching this page</strong> (amber): you pressed
					<kbd>Esc</kbd> or wrote to it in its chat, or the page didn’t get your focus in its first 30
					seconds. What you do here is kept until you say “continue” in your terminal.
				</li>
				<li>
					<strong>Agent not responding · check its terminal</strong> (amber): it should have called
					again and didn’t. Its client may be asking for your approval; see
					<a href="#configuration">how to allow the tools once</a>.
				</li>
				<li>
					<strong>Decided · you can close this tab</strong> (or <strong>Stopped</strong>,
					<strong>Closed</strong>): the decision is closed.
				</li>
			</ul>

			<h3 id="linked-editor">Linked editor: choose your editor</h3>
			<p>
				<strong>Linked editor</strong> picks the editor that the page’s
				<a href="#project-references">project references</a> open in: Zed, VS Code, Cursor, Windsurf,
				VSCodium or a JetBrains IDE. The choice applies to every open reasonBoard tab.
			</p>
			<p>
				The picker only appears when the page has something that can be opened, and shows up as soon
				as one arrives — a file a deep dive lists, an answer that mentions a path. reasonBoard detects the
				editor when Claude Code runs in its terminal; <code>REASONBOARD_EDITOR</code> overrides detection, and
				the picker overrides <code>REASONBOARD_EDITOR</code> until the MCP server restarts.
			</p>

			<h3 id="stop-task">Stop task: end the whole task</h3>
			<p>
				<strong>Stop task</strong> tells the agent to stop working on the whole task, not just this
				decision. It takes two clicks: the first turns the button red and changes its label to
				<strong>Click again to stop</strong>, and it resets by itself after 4 seconds if you change your
				mind.
			</p>
			<p>
				Once you confirm, the agent’s waiting call returns <code>stopped</code>: do not make the changes,
				do not retry, end the turn. The page shows a banner explaining what happened and the decision
				controls disappear. The discussion stays readable.
			</p>
		</div>
	{/if}
</GuideSection>
