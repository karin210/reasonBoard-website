<script lang="ts">
	import { i18n } from '#lib/i18n';
	import GuideSection from './GuideSection.svelte';
</script>

<GuideSection id="deep-dives">
	{#if i18n.locale === 'es'}
		<div class="guide-prose">
			<p>
				Cada tarjeta de opción tiene un enlace <strong>Dive into →</strong>. Abre esa opción en su propia
				pestaña del navegador, donde el agente desglosa lo que implicaría elegirla en <em>este</em>
				proyecto, sobre todo con gráficos y diagramas.
			</p>

			<h3>Cómo funciona</h3>
			<ol class="guide-steps">
				<li>
					<strong>Dive into</strong> abre la pestaña de la opción, o vuelve a ella. Cada opción tiene una
					sola pestaña con nombre, así que hacer clic otra vez no abre un duplicado.
				</li>
				<li>
					La página le pide el análisis a fondo al agente. La solicitud le llega como una pregunta de la
					conversación: de inmediato si está esperando, o en cola si está ocupado.
				</li>
				<li>
					Mientras el agente lee el código, la página muestra <em>The agent is preparing this deep
					dive</em>. La tarjeta en la página de decisión muestra <em>Preparing deep dive…</em> y luego
					<em>Deep dive ready</em>.
				</li>
				<li>
					El agente envía una entrada <code>deepDives</code> estructurada mediante
					<code>continue_decision</code>, por partes: la primera sección en cuanto está lista y después el
					resto. La página dibuja cada parte a medida que llega.
				</li>
			</ol>
			<p>
				Los análisis a fondo se generan <strong>a pedido</strong>: el agente solo hace el trabajo para las
				opciones que abres. Calcula uno o dos minutos por opción.
			</p>

			<h3>Qué muestra la página</h3>
			<p>
				La página la <strong>compone el agente para esta opción</strong>. Elige los bloques que mejor la
				explican y pone primero lo más importante: la adopción de una librería puede empezar con un grafo
				de dependencias y código; un monorepo, con el árbol del repositorio y el pipeline de CI; un cambio
				de base de datos, con el modelo de datos. Dos opciones de la misma decisión pueden tener páginas
				distintas: quedarse como está puede ser una página corta sobre riesgos, y la migración, una larga
				con archivos, una cronología y un runbook.
			</p>
			<ul>
				<li>
					<strong>El encabezado</strong> es siempre el mismo: la opción, la decisión, el esfuerzo, el
					riesgo y la reversibilidad, el ajuste ponderado y los <strong>beneficios principales</strong>
					como etiquetas.
				</li>
				<li>
					<strong>Las secciones</strong> siguen el orden del agente, con un índice fijo arriba. La primera
					sección encabeza la página. Los bloques que comparten sección se muestran lado a lado en
					pantallas anchas.
				</li>
				<li>
					<strong>Cualquier sección se puede guardar como imagen</strong>: <strong>Copy as image</strong>
					y <strong>Download PNG</strong> están junto a su título, y junto a cada bloque en las secciones
					que tienen varios. Mira <a href="#guide-extra-h">Guarda cualquier sección como imagen</a>.
				</li>
			</ul>

			<h3>Tipos de bloque</h3>
			<p>
				Los bloques se llaman según la forma de lo que muestran, así que el mismo conjunto sirve para
				cualquier área. Una página elige entre 16 tipos:
			</p>
			<dl class="guide-terms">
				<div>
					<dt>Impacto</dt>
					<dd>
						Barras divergentes de −2 (mucho peor) a +2 (mucho mejor) por dimensión, con una línea de
						texto cada una.
					</dd>
				</div>
				<div>
					<dt>Métricas</dt>
					<dd>
						Números de hoy y con esta opción como pares de barras, con la diferencia en verde o rojo.
					</dd>
				</div>
				<div>
					<dt>Gráfico</dt>
					<dd>Barras agrupadas de hasta 3 series.</dd>
				</div>
				<div>
					<dt>Grafo</dt>
					<dd>
						Cajas y flechas, con los nodos y las conexiones agregados, modificados y eliminados
						resaltados.
					</dd>
				</div>
				<div>
					<dt>Árbol</dt>
					<dd>Una jerarquía (repositorio, módulos, recursos) con las entradas que cambian marcadas.</dd>
				</div>
				<div>
					<dt>Secuencia</dt>
					<dd>
						Los participantes como columnas y los mensajes de arriba abajo, con los cambios marcados.
					</dd>
				</div>
				<div>
					<dt>Entidades</dt>
					<dd>Una tarjeta por entidad con sus campos, y las relaciones entre ellas.</dd>
				</div>
				<div>
					<dt>Tabla</dt>
					<dd>Una tabla simple.</dd>
				</div>
				<div>
					<dt>Cronología</dt>
					<dd>
						Las fases de implementación en orden, cada una con una nota opcional. Sin duraciones ni
						fechas.
					</dd>
				</div>
				<div>
					<dt>Riesgos</dt>
					<dd>
						Una matriz de probabilidad × impacto con riesgos numerados, y la lista con sus mitigaciones.
					</dd>
				</div>
				<div>
					<dt>Archivos</dt>
					<dd>
						El árbol del proyecto de hoy junto al que resultaría con esta opción; mira el siguiente
						apartado.
					</dd>
				</div>
				<div>
					<dt>Código</dt>
					<dd>
						Un fragmento ilustrativo, opcionalmente con <em>Today</em> y <em>With this option</em> lado
						a lado.
					</dd>
				</div>
				<div>
					<dt>Wireframes</dt>
					<dd>
						Solo cuando la opción cambia lo que los usuarios ven o hacen: de 1 a 3 pantallas de ejemplo,
						<em>Today</em> → <em>With this option</em>, con los bloques agregados, modificados y
						eliminados marcados.
					</dd>
				</div>
				<div>
					<dt>Pasos</dt>
					<dd>
						Una pestaña por flujo (un recorrido de usuario, un runbook, un proceso de lanzamiento), con
						sus pasos en orden y los cambios marcados.
					</dd>
				</div>
				<div>
					<dt>Áreas</dt>
					<dd>
						Qué partes del código cambian, como barras pequeñas, medianas o grandes con la cantidad de
						archivos.
					</dd>
				</div>
				<div>
					<dt>Texto</dt>
					<dd>Una nota breve, resaltada cuando es una advertencia.</dd>
				</div>
			</dl>

			<h3>El bloque de archivos</h3>
			<p>
				El árbol del proyecto <strong>hoy</strong> y <strong>con esta opción</strong>, lado a lado, con
				hasta <strong>4</strong> de los principales archivos afectados marcados por color: movido, movido y
				editado, nuevo, editado, eliminado, con sus totales. Los proyectos de más de 300 archivos muestran
				solo los que cambian.
			</p>
			<p>
				Haz clic en un archivo resaltado para verlo junto al código de hoy, leído del disco, así que es
				real. <strong>Main changes</strong> (la vista predeterminada) muestra cada cambio con 3 líneas de
				contexto, su etiqueta, sus números de línea reales y las líneas omitidas entre medio.
				<strong>Whole file</strong> muestra el archivo completo, reconstruido aplicando los cambios del
				agente al archivo de hoy; los archivos nuevos muestran su parte principal. Las líneas modificadas
				llevan un tinte suave que puedes desactivar.
			</p>
			<p>
				En los archivos editados, el agente envía solo los rangos de líneas modificados, nunca archivos
				enteros, y la página los coloca en el archivo de hoy leído del disco. Así el agente escribe menos y
				los análisis a fondo llegan antes; las líneas sin cambios son siempre código real, no una
				reescritura del agente; y puedes ver el archivo completo cuando quieras. Si los números de línea
				del agente no encajan con el archivo actual, la página lo indica y muestra los cambios por separado
				en lugar de dibujarlos en el lugar equivocado.
			</p>
			<p>
				Pasa el puntero sobre un archivo del árbol para ver un enlace <strong>↗</strong> que lo abre en tu
				editor. En un panel de código, <strong>↗ Open</strong> abre el archivo de hoy en el cambio que se
				está mostrando. Las referencias del resto de la página funcionan como en la página de decisión;
				mira <a href="#project-references">Referencias del proyecto</a>.
			</p>

			<h3>Preguntar y decidir desde aquí</h3>
			<p>
				El panel <a href="#discussion-panel">Discussion</a> también está en los análisis a fondo, con los
				mismos temas que la página de decisión. El
				<a href="#context-picker">selector de contexto</a> también funciona aquí: una selección en un
				análisis a fondo empieza por la opción, y luego la sección y el bloque. Pide otro gráfico, diagrama
				o tabla y el agente lo agrega al final de la página, con la etiqueta <strong>New</strong>.
			</p>
			<p>
				La <a href="#decision-bar">barra de decisión</a> es la misma que en la página de decisión, así que
				puedes confirmar desde aquí. <strong>Choose this option</strong>, debajo de las etiquetas, elige la
				opción de este análisis a fondo. La elección, tu razón y <strong>Record decision</strong> te siguen
				entre pestañas.
			</p>

			<h3>Ciclo de vida</h3>
			<ul>
				<li>
					Un análisis a fondo se puede seguir leyendo después de que se cierra la decisión. Un aviso dice
					qué pasó y <strong>Choose this option</strong> queda deshabilitado.
				</li>
				<li>
					Si el agente actualiza la opción durante la conversación, después de preparar el análisis a
					fondo, la página advierte que algunos detalles pueden estar desactualizados.
				</li>
				<li>Si termina la sesión del agente, la página lo nota en unos segundos.</li>
			</ul>
		</div>
	{:else}
		<div class="guide-prose">
			<p>
				Every option card has a <strong>Dive into →</strong> link. It opens that option in its own
				browser tab, where the agent breaks down what going with the option would mean for
				<em>this</em> project, mostly as charts and diagrams.
			</p>

			<h3>How it works</h3>
			<ol class="guide-steps">
				<li>
					<strong>Dive into</strong> opens, or brings back, the option’s tab. Each option has one
					named tab, so clicking again doesn’t open a duplicate.
				</li>
				<li>
					The page asks the agent for the deep dive. The request reaches the agent like a question in
					the discussion: immediately if it’s waiting, or queued if it’s busy.
				</li>
				<li>
					While the agent reads the code, the page shows <em>The agent is preparing this deep
					dive</em>. The card on the decision page shows <em>Preparing deep dive…</em>, then
					<em>Deep dive ready</em>.
				</li>
				<li>
					The agent sends a structured <code>deepDives</code> entry through
					<code>continue_decision</code>, in parts: the first section as soon as it’s ready, then the
					rest. The page draws each part as it arrives.
				</li>
			</ol>
			<p>
				Deep dives are generated <strong>on demand</strong>: the agent only does the work for options
				you open. Expect a minute or two per option.
			</p>

			<h3>What the page shows</h3>
			<p>
				The page is <strong>composed by the agent for this option</strong>. It picks the blocks that
				explain the option best and puts the most important first: a library adoption might lead with
				a dependency graph and code; a monorepo with the repository tree and the CI pipeline; a
				database change with the data model. Two options of the same decision can get different
				pages: staying put might be a short page about risks, the migration a long one with files, a
				timeline and a runbook.
			</p>
			<ul>
				<li>
					<strong>The header</strong> is always the same: the option, the decision,
					effort/risk/reversibility, weighted fit and the <strong>main benefits</strong> as chips.
				</li>
				<li>
					<strong>Sections</strong> follow in the agent’s order, with a sticky index at the top. The
					first section leads the page. Blocks that share a section are shown side by side on wide
					screens.
				</li>
				<li>
					<strong>Any section can be saved as an image</strong>: <strong>Copy as image</strong> and
					<strong>Download PNG</strong> sit next to its title, and next to each block of a section
					with several. See <a href="#guide-extra-h">Save any section as an image</a>.
				</li>
			</ul>

			<h3>Block kinds</h3>
			<p>
				Blocks are named after the shape of what they show, so the same set covers any area. A page
				picks from 16 kinds:
			</p>
			<dl class="guide-terms">
				<div>
					<dt>Impact</dt>
					<dd>
						Diverging bars from −2 (much worse) to +2 (much better) per dimension, with one line
						each.
					</dd>
				</div>
				<div>
					<dt>Metrics</dt>
					<dd>Numbers today vs with this option as paired bars, and the change in green or red.</dd>
				</div>
				<div>
					<dt>Chart</dt>
					<dd>Grouped bars for up to 3 series.</dd>
				</div>
				<div>
					<dt>Graph</dt>
					<dd>
						Boxes and arrows, with added, modified and removed nodes and connections highlighted.
					</dd>
				</div>
				<div>
					<dt>Tree</dt>
					<dd>A hierarchy (repository, modules, resources) with changed entries marked.</dd>
				</div>
				<div>
					<dt>Sequence</dt>
					<dd>Participants as columns and messages top to bottom, with changes marked.</dd>
				</div>
				<div>
					<dt>Entities</dt>
					<dd>A card per entity with its fields, and the relations between them.</dd>
				</div>
				<div>
					<dt>Table</dt>
					<dd>A plain table.</dd>
				</div>
				<div>
					<dt>Timeline</dt>
					<dd>
						Implementation phases in order, with an optional note each. No durations or dates.
					</dd>
				</div>
				<div>
					<dt>Risks</dt>
					<dd>A likelihood × impact matrix with numbered risks, and the list with mitigations.</dd>
				</div>
				<div>
					<dt>Files</dt>
					<dd>Today’s project tree next to the one with this option; see the next heading.</dd>
				</div>
				<div>
					<dt>Code</dt>
					<dd>
						An illustrative snippet, optionally <em>Today</em> and <em>With this option</em> side
						by side.
					</dd>
				</div>
				<div>
					<dt>Wireframes</dt>
					<dd>
						Only when the option changes what users see or do: 1–3 example screens,
						<em>Today</em> → <em>With this option</em>, with added, modified and removed blocks
						marked.
					</dd>
				</div>
				<div>
					<dt>Steps</dt>
					<dd>
						One tab per flow (a user journey, a runbook, a release procedure), its steps in order
						with changes marked.
					</dd>
				</div>
				<div>
					<dt>Areas</dt>
					<dd>
						Which parts of the codebase change, as small/medium/large bars with file counts.
					</dd>
				</div>
				<div>
					<dt>Text</dt>
					<dd>A short note, highlighted when it’s a warning.</dd>
				</div>
			</dl>

			<h3>The files block</h3>
			<p>
				The project tree <strong>today</strong> and <strong>with this option</strong>, side by side,
				with up to <strong>4</strong> of the main touched files colour-coded: moved, moved and edited,
				new, edited, removed, with counts. Projects over 300 files show only the files that change.
			</p>
			<p>
				Click a highlighted file to see it next to today’s code, read from disk so it’s real.
				<strong>Main changes</strong> (the default) shows each change with 3 lines of context, its
				label, its real line numbers, and the skipped lines in between. <strong>Whole file</strong>
				shows the complete file, rebuilt by applying the agent’s changes to today’s file; new files
				show their main part. Changed lines get a light tint that you can turn off.
			</p>
			<p>
				For edited files the agent sends only the changed line ranges, never whole files, and the page
				puts them into today’s file read from disk. That is less for the agent to write, so deep
				dives come back sooner; unchanged lines are always real code, not the agent’s rewrite of
				them; and you still get the whole file when you want it. If the agent’s line numbers don’t fit
				the current file, the page says so and shows its changes on their own instead of drawing them
				in the wrong place.
			</p>
			<p>
				Hover a file in the tree for an <strong>↗</strong> link that opens it in your editor. On a
				code pane, <strong>↗ Open</strong> opens today’s file at the change being shown. References
				elsewhere on the page work as on the decision page; see
				<a href="#project-references">Project references</a>.
			</p>

			<h3>Asking about it and deciding from it</h3>
			<p>
				The <a href="#discussion-panel">Discussion</a> panel is on deep-dive pages too, with the same
				topics as the decision page. The <a href="#context-picker">context picker</a> works here as
				well: a pick on a deep dive starts with the option, then the section and block. Ask for another
				chart, diagram or table and the agent adds it to the end of the page, with a
				<strong>New</strong> tag.
			</p>
			<p>
				The <a href="#decision-bar">decision bar</a> is the same as on the decision page, so you can
				confirm from here. <strong>Choose this option</strong>, under the badges, picks the option this
				deep dive is about. The choice, your reason and <strong>Record decision</strong> follow you
				between tabs.
			</p>

			<h3>Lifecycle</h3>
			<ul>
				<li>
					A deep dive stays readable after the decision closes. A banner says what happened and
					<strong>Choose this option</strong> is disabled.
				</li>
				<li>
					If the agent updates the option during the discussion after the deep dive was prepared, the
					page warns that some details may be out of date.
				</li>
				<li>If the agent session ends, the page notices within a few seconds.</li>
			</ul>
		</div>
	{/if}
</GuideSection>
