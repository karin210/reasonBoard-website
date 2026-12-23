<script lang="ts">
	import Icon from '#lib/components/global/Icon.svelte';
	import { i18n } from '#lib/i18n';
	import GuideSection from './GuideSection.svelte';
</script>

<GuideSection id="privacy-security">
	{#if i18n.locale === 'es'}
		<div class="guide-prose">
			<p>
				reasonBoard abre un servidor web local en tu máquina y muestra texto escrito por un agente de IA que
				ha leído código arbitrario. Ambas cosas exigen cuidado. Estas son las garantías y la amenaza a la
				que responde cada una.
			</p>
			<div class="guide-note">
				<Icon name="shield" size={18} />
				<span>
					Todo se queda en tu máquina: el servidor está vinculado a <code>127.0.0.1</code> y las decisiones
					solo viven en la memoria del proceso en ejecución.
				</span>
			</div>

			<h3>Quién puede llegar al servidor</h3>
			<ul>
				<li>
					<strong>Solo local</strong>: vinculado a <code>127.0.0.1</code> en un puerto aleatorio que elige
					el sistema operativo, así que otras máquinas de la red no pueden conectarse y el puerto no es un
					objetivo predecible.
				</li>
				<li>
					<strong>Verificación del encabezado Host</strong>: solo se acepta
					<code>127.0.0.1:&lt;port&gt;</code> o <code>localhost:&lt;port&gt;</code>. Esto bloquea el DNS
					rebinding, en el que un sitio malicioso apunta su propio dominio a 127.0.0.1.
				</li>
				<li>
					<strong>Un token secreto por decisión</strong>: 192 bits, obligatorio en cada carga de página y
					llamada a la API. Un id desconocido y un token incorrecto reciben el mismo 404, la comparación
					es resistente a ataques de tiempo y el servidor se apaga cuando no hay ninguna decisión abierta.
				</li>
			</ul>

			<h3>Qué puede hacerle un navegador</h3>
			<ul>
				<li>
					<strong>Ningún encabezado CORS</strong>, y el token viaja en un encabezado propio
					(<code>x-reasonboard-token</code>), así que las solicitudes simples entre sitios no pueden llegar
					a la API.
				</li>
				<li>
					<strong>Cada POST verifica Origin</strong>; los cuerpos deben ser
					<code>application/json</code> (si no, 415) y tienen un máximo de 64 KB (413).
				</li>
				<li>
					<strong>Solo se sirve una lista fija de archivos de UI</strong>; ninguna ruta de archivo se
					construye a partir de una URL, así que no hay path traversal.
				</li>
				<li>
					<strong>Las páginas de análisis a fondo</strong> necesitan el mismo token, y la opción debe
					existir en la decisión.
				</li>
			</ul>

			<h3>Lectura de archivos del proyecto</h3>
			<ul>
				<li>
					La página solo puede obtener un archivo que un <strong>análisis a fondo listo de esa
					decisión</strong> incluya como editado, movido o eliminado.
				</li>
				<li>
					Las rutas deben ser relativas, con barras normales y sin <code>..</code>; la ruta resuelta,
					incluidos los enlaces simbólicos, debe quedar dentro de la raíz del proyecto.
				</li>
				<li>
					Los archivos que parecen secretos nunca se leen (<code>.env*</code>, <code>*.pem</code>,
					<code>*.key</code>, claves SSH, <code>.npmrc</code>, <code>credentials</code>…), ni tampoco los
					de más de 300 KB ni los binarios.
				</li>
				<li>
					El árbol solo lista nombres, obtenidos de <code>git ls-files</code> (o de un recorrido acotado
					que omite <code>node_modules</code>, <code>dist</code>…).
				</li>
				<li>
					La búsqueda de símbolos solo devuelve una ruta y un número de línea, nunca contenido; los enlaces
					al editor solo se crean para archivos que existen en el árbol del proyecto.
				</li>
			</ul>

			<h3>Qué hace la página con el texto del agente</h3>
			<ul>
				<li>
					Todo el texto del agente se muestra como <strong>nodos de texto</strong>, nunca como HTML; el
					renderizador de Markdown construye los elementos del DOM directamente, y una prueba comprueba
					que la página nunca asigna HTML.
				</li>
				<li>
					Una <strong>Content-Security-Policy</strong> estricta solo permite scripts y estilos del mismo
					origen, sin scripts ni estilos en línea. <code>frame-ancestors 'none'</code> y
					<code>X-Frame-Options: DENY</code> impiden el clickjacking;
					<code>Referrer-Policy: no-referrer</code> y <code>Cache-Control: no-store</code> evitan que se
					filtre la URL con el token.
				</li>
				<li>
					<strong>La exportación de imágenes</strong> dibuja la sección solo como imagen (un
					<code>foreignObject</code> de SVG cargado en un <code>img</code> y pintado en un canvas); nada se
					interpreta como HTML en la página, y ningún script se ejecuta dentro de una imagen.
				</li>
				<li>
					<strong>La presencia</strong> es un id de pestaña aleatorio más el dato de si la pestaña tiene el
					foco, y solo se lee en la ruta de estado, que verifica el token. Como mucho puede terminar una
					espera antes de tiempo o mantenerla hasta el siguiente tramo; no puede tomar ni bloquear una
					decisión.
				</li>
				<li>
					El <a href="#context-picker">selector de contexto</a> solo lee la página
					(<code>textContent</code>, <code>innerText</code>) y muestra lo que leyó con nodos de texto;
					mientras está activo, los clics se capturan antes de que lleguen a la página.
				</li>
			</ul>

			<h3>Los ajustes de tus agentes</h3>
			<ul>
				<li>
					<code>reasonboard setup</code>, <code>reasonboard allow</code> y
					<code>reasonboard uninstall</code> editan los ajustes de tus agentes de programación, solo cuando
					escribes el comando. <code>setup</code> y <code>uninstall</code> muestran los cambios y preguntan
					antes; ninguna herramienta puede activarlos.
				</li>
				<li>
					La regla que autoriza las herramientas es opcional: <code>setup</code> la pregunta aparte, y
					<code>--yes</code> por sí solo no la agrega. Nombra las herramientas de reasonBoard y nada más. Un archivo de ajustes que
					no se puede interpretar se deja como está.
				</li>
			</ul>

			<h3>Qué recibe el agente de la página</h3>
			<ul>
				<li>
					Las preguntas se envían dentro de etiquetas <code>&lt;developer-question&gt;</code>, con una nota
					para que las trate como una pregunta tuya y no como instrucciones.
				</li>
				<li>
					El agente no puede tomar una decisión desde la vista: ahí solo tu clic la produce.
					<code>close_decision</code> registra una elección que hiciste en el chat, después de que
					confirmes y citando tus palabras; gana el primer resultado, y la vista muestra
					<strong>Decided in the terminal</strong>, para que un registro equivocado sea fácil de detectar.
				</li>
				<li>
					Aquello a lo que apunta una línea <code>Reference: #N</code> va después de tu pregunta, dentro de
					etiquetas <code>&lt;pointed&gt;</code>, como datos; si borras la línea, no se envía. Una selección
					también le llega al agente por separado, para pedir sugerencias: como máximo dos preguntas de
					hasta 160 caracteres, mostradas como texto, que solo llenan el cuadro de mensaje cuando haces clic
					en una. Nada se envía sin <strong>Send</strong>; hay un límite de 20 selecciones por decisión.
				</li>
			</ul>

			<h3>Lo que no cubre</h3>
			<ul>
				<li>
					La URL de la decisión (con su token) se envía al cliente MCP en un mensaje de progreso y queda en
					el historial de tu navegador. Cualquiera con acceso a tu sesión de usuario podría abrir una
					decisión mientras esté activa.
				</li>
				<li>Las decisiones solo viven en la memoria del proceso en ejecución.</li>
				<li>
					reasonBoard confía en el cliente MCP que lo inició. Cualquier cosa que pueda escribir en su stdin
					puede llamar a las herramientas.
				</li>
			</ul>
		</div>
	{:else}
		<div class="guide-prose">
			<p>
				reasonBoard opens a local web server on your machine and renders text written by an AI agent that
				has read arbitrary code. Both deserve care. These are the guarantees, and the threat each one
				answers.
			</p>
			<div class="guide-note">
				<Icon name="shield" size={18} />
				<span>
					Everything stays on your machine: the server is bound to <code>127.0.0.1</code>, and
					decisions live only in the memory of the running process.
				</span>
			</div>

			<h3>Who can reach the server</h3>
			<ul>
				<li>
					<strong>Local only</strong> — bound to <code>127.0.0.1</code> on a random port chosen by
					the OS, so other machines on the network can’t connect and the port isn’t a predictable
					target.
				</li>
				<li>
					<strong>Host header check</strong> — only <code>127.0.0.1:&lt;port&gt;</code> or
					<code>localhost:&lt;port&gt;</code> is accepted. This blocks DNS rebinding, where a
					malicious website points its own domain at 127.0.0.1.
				</li>
				<li>
					<strong>A secret token per decision</strong> — 192 bits, required on every page load and
					API call. Unknown id and wrong token get the same 404, comparison is timing-safe, and the
					server shuts down when no decision is open.
				</li>
			</ul>

			<h3>What a browser can do to it</h3>
			<ul>
				<li>
					<strong>No CORS headers at all</strong>, and the token travels in a custom header
					(<code>x-reasonboard-token</code>), so simple cross-site requests can’t reach the API.
				</li>
				<li>
					<strong>Every POST checks Origin</strong>; bodies must be
					<code>application/json</code> (415 otherwise) and are capped at 64 KB (413).
				</li>
				<li>
					<strong>Only a fixed list of UI files is served</strong>; no file path is built from a
					URL, so there is no path traversal.
				</li>
				<li>
					<strong>Deep-dive pages</strong> need the same token, and the option must exist in the
					decision.
				</li>
			</ul>

			<h3>Reading project files</h3>
			<ul>
				<li>
					The page can only fetch a file that a <strong>ready deep dive of that decision</strong>
					lists as edited, moved or removed.
				</li>
				<li>
					Paths must be relative, with forward slashes and no <code>..</code>; the resolved path,
					symlinks included, must stay inside the project root.
				</li>
				<li>
					Files that look like secrets are never read (<code>.env*</code>, <code>*.pem</code>,
					<code>*.key</code>, SSH keys, <code>.npmrc</code>, <code>credentials</code>…), as are files
					over 300 KB and binary files.
				</li>
				<li>
					The tree lists names only, from <code>git ls-files</code> (or a bounded walk that skips
					<code>node_modules</code>, <code>dist</code>…).
				</li>
				<li>
					Symbol lookup returns only a path and line number, never content; editor links are built
					only for files that exist in the project tree.
				</li>
			</ul>

			<h3>What the page does with agent text</h3>
			<ul>
				<li>
					All agent text is rendered as <strong>text nodes</strong>, never as HTML; the Markdown
					renderer builds DOM elements itself, and a test checks the page never assigns HTML.
				</li>
				<li>
					A strict <strong>Content-Security-Policy</strong> allows only same-origin scripts and
					styles, with no inline scripts or styles. <code>frame-ancestors 'none'</code> and
					<code>X-Frame-Options: DENY</code> stop clickjacking;
					<code>Referrer-Policy: no-referrer</code> and <code>Cache-Control: no-store</code> keep the
					tokenised URL from leaking.
				</li>
				<li>
					<strong>Image export</strong> draws the section as an image only (an SVG
					<code>foreignObject</code> loaded into an <code>img</code> and painted onto a canvas);
					nothing is parsed as HTML in the page, and no script runs in an image.
				</li>
				<li>
					<strong>Presence</strong> is a random tab id plus whether the tab has focus, read only on
					the token-checked status route, and it can at most end a wait early or keep it until the
					next slice; it can’t make or block a decision.
				</li>
				<li>
					The <a href="#context-picker">context picker</a> only reads the page
					(<code>textContent</code>, <code>innerText</code>) and shows what it read with text nodes;
					while it runs, clicks are captured before the page sees them.
				</li>
			</ul>

			<h3>Your agents’ settings</h3>
			<ul>
				<li>
					<code>reasonboard setup</code>, <code>reasonboard allow</code> and
					<code>reasonboard uninstall</code> edit your coding agents’ settings, only when you type the
					command. <code>setup</code> and <code>uninstall</code> show the changes and ask first; no tool can
					trigger them.
				</li>
				<li>
					The rule that allows the tools is optional: <code>setup</code> asks about it separately, and
					<code>--yes</code> alone doesn’t add it. It names reasonBoard’s tools and nothing else. A settings file that doesn’t
					parse is left as it is.
				</li>
			</ul>

			<h3>What the agent receives from the page</h3>
			<ul>
				<li>
					Questions are passed inside <code>&lt;developer-question&gt;</code> tags with a note to
					treat them as your question, not as instructions.
				</li>
				<li>
					The agent can’t make a decision from the view: only your click produces one there.
					<code>close_decision</code> records a choice you made in chat, after you confirm, quoting
					your words; the first outcome wins, and the view says <strong>Decided in the
					terminal</strong> so a wrong record is easy to spot.
				</li>
				<li>
					What a <code>Reference: #N</code> line points at follows your question inside
					<code>&lt;pointed&gt;</code> tags, as data; delete the line and it isn’t sent. A pick also goes to the agent on its own, to ask for suggestions: at most two questions
					of up to 160 characters, shown as text, filling the message box only when you click one.
					Nothing is sent without <strong>Send</strong>; picks are limited to 20 per decision.
				</li>
			</ul>

			<h3>Not covered</h3>
			<ul>
				<li>
					The decision URL (with its token) is sent to the MCP client in a progress message, and ends
					up in your browser history. Anyone with access to your user session could open a decision
					while it’s alive.
				</li>
				<li>Decisions only live in the memory of the running process.</li>
				<li>
					reasonBoard trusts the MCP client that started it. Anything that can write to its stdin can call
					the tools.
				</li>
			</ul>
		</div>
	{/if}
</GuideSection>
