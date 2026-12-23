<script lang="ts">
	import Icon from '#lib/components/global/Icon.svelte';
	import { i18n } from '#lib/i18n';
	import GuideSection from './GuideSection.svelte';
</script>

<GuideSection id="context-picker">
	{#if i18n.locale === 'es'}
		<div class="guide-prose">
			<p>
				Muchas preguntas tratan sobre una sola cosa de la página: una puntuación, un nodo del diagrama, un
				riesgo. En lugar de describirla, usa el botón junto a <strong>Send</strong> en el
				<a href="#discussion-panel">panel de conversación</a> (el icono de “seleccionar un elemento” del
				inspector) y señálala, igual que con el selector de elementos del navegador.
			</p>

			<h3>Señalar en la página</h3>
			<ul>
				<li>
					<strong>Pasa el puntero</strong>: el elemento que está debajo se resalta con sus cajas de
					margen, borde, relleno y contenido, y una etiqueta indica su tag, su tamaño y su lugar en la
					página.
				</li>
				<li>
					<strong>Los clics no hacen lo habitual</strong> mientras señalas: no se selecciona ninguna
					opción, no se abre ningún enlace y el diagrama no se desplaza. El scroll sigue funcionando y el
					resaltado sigue lo que está bajo el puntero.
				</li>
				<li>
					<strong>Agrégalo</strong> con un clic o con <kbd>Enter</kbd>. Arrastra sobre un texto para
					agregar solo ese texto. <kbd>Esc</kbd>, el botón de puntero otra vez o un clic en el panel
					terminan sin agregar nada.
				</li>
			</ul>
			<dl class="guide-terms">
				<div>
					<dt><kbd>←</kbd></dt>
					<dd>Elemento padre</dd>
				</div>
				<div>
					<dt><kbd>→</kbd></dt>
					<dd>Hijo: baja por el mismo camino por el que subiste</dd>
				</div>
				<div>
					<dt><kbd>↑</kbd> <kbd>↓</kbd></dt>
					<dd>Elemento anterior y siguiente</dd>
				</div>
				<div>
					<dt><kbd>Enter</kbd></dt>
					<dd>Agrega el elemento resaltado</dd>
				</div>
				<div>
					<dt><kbd>Esc</kbd></dt>
					<dd>Deja de señalar sin agregar nada</dd>
				</div>
			</dl>

			<h3>Preguntas sugeridas</h3>
			<p>
				Cuando eliges algo, una clave corta como <code>Reference: #3</code> aparece enseguida al comienzo
				de tu mensaje. Una nota sobre el formulario indica que el agente está escribiendo las dos preguntas
				que más probablemente harías. Cuando llegan, normalmente a los pocos segundos, aparecen como
				botones bajo <strong>Suggested questions about #3</strong>:
			</p>
			<ul>
				<li>
					<strong>Una pregunta sugerida</strong> pasa al cuadro de mensaje, debajo de la referencia. No se
					envía nada hasta que presionas <strong>Send</strong>, así que puedes editarla antes o agregar
					también la otra.
				</li>
				<li>
					<strong>−</strong> contrae las sugerencias y <strong>+</strong> vuelve a mostrarlas. O
					simplemente escribe tu propia pregunta debajo de la referencia.
				</li>
				<li><strong>×</strong> descarta la nota mientras el agente todavía las escribe.</li>
			</ul>
			<p>
				Las sugerencias vienen del agente por el mismo ciclo que todo lo demás, así que funcionan en
				cualquier cliente: lo elegido le llega como una pregunta
				(<code>POST /api/decisions/&lt;id&gt;/question-suggestions</code>) y responde con
				<code>suggestedQuestions</code> en <code>continue_decision</code>, antes que nada y sin investigar.
				No cuentan para el límite de 12 preguntas; hay un límite aparte de 20 selecciones por decisión. Si
				el agente está ocupado respondiendo otra cosa, la nota lo indica y las sugerencias llegan después.
				Si no está esperando en la vista, la nota te pide escribirle en la terminal.
			</p>
			<div class="guide-note">
				<Icon name="info" size={18} />
				<span>
					Solo importa la última selección: una nueva reemplaza a la anterior, y la respuesta a la
					anterior se descarta.
				</span>
			</div>

			<h3>Referencias</h3>
			<p>
				El mensaje solo contiene la clave, así que se mantiene corto. Aquello a lo que apunta viaja con él:
				dónde está, en las propias palabras de la página, y luego qué muestra:
			</p>
			<figure class="pick-example">
				<div class="pick-example-body">
					<p>#3 [Comparison › row “Ergonomía del estado derivado” › column “Migrar a jotai”] “5”</p>
					<p>
						#4 [State architecture › tab “Seguir con zustand y dividir los stores” › node “cartStore
						(store) [removed]”]
					</p>
					<p>
						#5 [Deep dive “Migrar a jotai” › Pipeline › CI por cambio › row “Tiempo de CI estimado por
						cambio” › column “Today → with this option”] “11 min 14 min”
					</p>
				</div>
				<figcaption>
					Tres referencias: una celda de la comparación, un nodo del diagrama y una fila de una tabla de
					un análisis a fondo.
				</figcaption>
			</figure>
			<p>
				El lugar se construye con lo que el agente escribió y puede reconocer: la opción del análisis a
				fondo, los títulos de la sección y del bloque, una tarjeta de opción y sus encabezados
				(<em>Pros</em>, <em>Cons</em>), la pestaña seleccionada, los encabezados de fila y columna de una
				tabla, el nombre de un nodo del diagrama. El texto se corta a los 300 caracteres. Puedes agregar
				varias, y borrar una línea <code>Reference: #N</code> deja fuera esa referencia. Pasa el puntero
				sobre una para resaltar a qué apunta en la página.
			</p>
			<p>
				Una referencia también sirve para pedir cambios: señala una tabla y pide otro criterio para
				ampliarla. Mira <a href="#components-on-demand">Componentes a pedido</a>.
			</p>

			<h3>Límites</h3>
			<dl class="guide-terms">
				<div>
					<dt>Selecciones por decisión</dt>
					<dd>20 solicitudes de sugerencias</dd>
				</div>
				<div>
					<dt>Texto citado</dt>
					<dd>300 caracteres; después se corta</dd>
				</div>
				<div>
					<dt>Referencias por mensaje</dt>
					<dd>10</dd>
				</div>
			</dl>
		</div>
	{:else}
		<div class="guide-prose">
			<p>
				A question is often about one thing on the page: a score, a diagram node, a risk. Instead of
				describing it, use the button next to <strong>Send</strong> in the
				<a href="#discussion-panel">Discussion panel</a> (the inspector’s “select an element” icon) and
				point at it, the way the browser’s element picker works.
			</p>

			<h3>Pointing at the page</h3>
			<ul>
				<li>
					<strong>Hover</strong> — the element under the pointer is highlighted with its margin,
					border, padding and content boxes, and a label gives its tag, size and place on the page.
				</li>
				<li>
					<strong>Clicks don’t do their usual job</strong> while you point: no option gets selected,
					no link opens, the diagram doesn’t pan. Scrolling still works, and the highlight follows
					what is under the pointer.
				</li>
				<li>
					<strong>Add it</strong> with a click or <kbd>Enter</kbd>. Drag over text to add just that text
					instead. <kbd>Esc</kbd>, the pointer button again or a click back in the panel stops without
					adding anything.
				</li>
			</ul>
			<dl class="guide-terms">
				<div>
					<dt><kbd>←</kbd></dt>
					<dd>Parent element</dd>
				</div>
				<div>
					<dt><kbd>→</kbd></dt>
					<dd>Child: back down the path you came up</dd>
				</div>
				<div>
					<dt><kbd>↑</kbd> <kbd>↓</kbd></dt>
					<dd>Previous and next element</dd>
				</div>
				<div>
					<dt><kbd>Enter</kbd></dt>
					<dd>Add the highlighted element</dd>
				</div>
				<div>
					<dt><kbd>Esc</kbd></dt>
					<dd>Stop pointing without adding anything</dd>
				</div>
			</dl>

			<h3>Suggested questions</h3>
			<p>
				When you pick something, a short key such as <code>Reference: #3</code> goes at the top of your
				message right away. A note above the form says the agent is writing the two questions you’d most
				likely ask about it. When they arrive, usually a few seconds later, they appear as chips under
				<strong>Suggested questions about #3</strong>:
			</p>
			<ul>
				<li>
					<strong>A suggested question</strong> goes into the message box, below the reference. Nothing
					is sent until you press <strong>Send</strong>, so you can edit it first, or add the other one
					too.
				</li>
				<li>
					<strong>−</strong> collapses the suggestions and <strong>+</strong> shows them again. Or just
					write your own question under the reference.
				</li>
				<li><strong>×</strong> dismisses the note while the agent is still writing them.</li>
			</ul>
			<p>
				The suggestions come from the agent through the same loop as everything else, so they work
				in any client: the pick reaches it like a question
				(<code>POST /api/decisions/&lt;id&gt;/question-suggestions</code>), and it answers with
				<code>suggestedQuestions</code> in <code>continue_decision</code>, first and without
				research. They don’t count against the 12-question limit; there is a separate limit of 20
				picks per decision. If the agent is busy answering something else, the note says so and the
				suggestions follow. If it isn’t waiting on the view, the note says to write to it in the terminal.
			</p>
			<div class="guide-note">
				<Icon name="info" size={18} />
				<span>
					Only the latest pick matters: a newer one replaces it, and an answer to the old one is
					dropped.
				</span>
			</div>

			<h3>References</h3>
			<p>
				The message only holds the key, so it stays short. What the key points at travels with it: where
				the thing is in the page’s own words, then what it shows:
			</p>
			<figure class="pick-example">
				<div class="pick-example-body">
					<p>#3 [Comparison › row “Derived state ergonomics” › column “Migrate to jotai”] “5”</p>
					<p>
						#4 [State architecture › tab “Stay on zustand, split stores” › node “cartStore (store)
						[removed]”]
					</p>
					<p>
						#5 [Deep dive “Migrate to jotai” › Pipeline › CI per change › row “CI time per change
						estimate” › column “Today → with this option”] “11 min 14 min”
					</p>
				</div>
				<figcaption>
					Three references: a comparison cell, a diagram node and a deep-dive table row.
				</figcaption>
			</figure>
			<p>
				The place is built from what the agent wrote and can match: the deep dive’s option, the
				section and block titles, an option card and its headings (<em>Pros</em>, <em>Cons</em>), the
				selected tab, a table’s row and column headers, a diagram node’s name. The text is cut at 300
				characters. You can add several, and deleting a <code>Reference: #N</code> line leaves that
				reference out. Hover one to highlight what it points at on the page.
			</p>
			<p>
				A reference also works for requesting changes: point at a table and ask for another criterion to
				extend it. See <a href="#components-on-demand">Components on demand</a>.
			</p>

			<h3>Limits</h3>
			<dl class="guide-terms">
				<div>
					<dt>Picks per decision</dt>
					<dd>20 suggestions requested</dd>
				</div>
				<div>
					<dt>Quoted text</dt>
					<dd>300 characters, then cut</dd>
				</div>
				<div>
					<dt>References per message</dt>
					<dd>10</dd>
				</div>
			</dl>
		</div>
	{/if}
</GuideSection>

<style>
	.pick-example {
		max-width: 48rem;
		margin: 0;
		border: 1px solid var(--color-line);
		border-radius: var(--radius-m);
		background: var(--color-surface-soft);
		overflow: hidden;
	}

	.pick-example-body {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
		padding: var(--space-s) var(--space-m);
		overflow-x: auto;
	}

	.pick-example-body p {
		color: var(--color-ink);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		line-height: 1.6;
		white-space: nowrap;
	}

	.pick-example figcaption {
		padding: 0.5rem var(--space-m);
		border-top: 1px solid var(--color-line);
		color: var(--color-muted);
		font-size: var(--text-xs);
	}
</style>
