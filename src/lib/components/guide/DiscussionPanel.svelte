<script lang="ts">
	import { i18n } from '#lib/i18n';
	import GuideSection from './GuideSection.svelte';
</script>

<GuideSection id="discussion-panel">
	{#if i18n.locale === 'es'}
		<div class="guide-prose">
			<p>
				El botón <strong>Discussion</strong> está en la esquina inferior derecha. Abre un panel de alto
				completo a la derecha de la página de decisión y de cada análisis a fondo. En pantallas anchas, la
				página se desplaza a la izquierda para que leas las opciones junto a la conversación. El botón
				muestra un contador con las respuestas que no has leído, que se borra en todas las páginas y
				pestañas cuando las ves. <kbd>Esc</kbd> o el botón de cerrar ocultan el panel, y
				<kbd>Ctrl</kbd>+<kbd>Enter</kbd> (o <kbd>Cmd</kbd>+<kbd>Enter</kbd>) envía.
			</p>
			<p>
				Para preguntar por algo específico (una puntuación, un nodo del diagrama, un párrafo), usa el
				botón de puntero junto a <strong>Send</strong>. Inicia el
				<a href="#context-picker">selector de contexto</a>, y el agente sugiere dos preguntas sobre lo que
				elegiste.
			</p>

			<h3 id="components-on-demand">Componentes a pedido</h3>
			<p>
				La página no se limita a lo que el agente generó al principio. Si quieres ver un gráfico, un
				diagrama o una tabla que no está, pídelo en el panel, por ejemplo: <em>“Muestra el tamaño del
				bundle de cada opción en un gráfico”</em>. El agente lo agrega al final de la página desde la que
				preguntaste, sea la de decisión o un análisis a fondo, con la etiqueta <strong>New</strong>.
			</p>
			<p>
				También puedes ampliar un componente que ya existe. Por ejemplo, para agregar un criterio a una
				tabla comparativa:
			</p>
			<ol>
				<li>
					Señala la tabla con el <a href="#context-picker">selector de contexto</a>. Su referencia
					aparece en tu mensaje.
				</li>
				<li>
					Pide lo que falta: <em>“Evalúa también cómo afecta cada opción a nuestras pruebas”</em>.
				</li>
				<li>El agente evalúa el criterio nuevo para cada opción y lo agrega a esa misma tabla.</li>
			</ol>

			<h3 id="discussion-topics">Los temas son pestañas</h3>
			<p>
				Cada tema es su propio hilo. <strong>+ New topic</strong> crea uno y ofrece preguntas de ejemplo
				basadas en tus opciones; en un análisis a fondo, tratan sobre esa opción.
			</p>
			<p>
				<strong>El título del tema es opcional.</strong> Si escribes uno, se conserva tal cual. Si lo dejas
				vacío, reasonBoard lo toma de la primera frase de tu pregunta y lo marca como
				<em>auto-named</em>; después, el agente puede darle un título breve y específico en su respuesta.
			</p>

			<h3>Una sola conversación en todas las páginas</h3>
			<p>
				Los temas y mensajes viven en el servidor, por decisión, así que la página de decisión y cada
				pestaña de análisis a fondo muestran la misma conversación: pregunta en un análisis a fondo y lee
				la respuesta en la página de decisión, o al revés.
			</p>
			<p>
				Lo que pertenece a tu navegador también te sigue de una pestaña a otra, guardado por decisión en
				<code>localStorage</code>: si el panel está abierto, en qué tema estabas, qué respuestas leíste y
				los borradores sin enviar de cada tema. Un borrador aparece en vivo en las otras pestañas, un
				mensaje enviado se borra en todas, y el texto que escribes en una pestaña nunca lo sobrescribe
				otra. Al enviar o cancelar, las demás pestañas de la decisión se actualizan enseguida en lugar de
				esperar a su próxima consulta.
			</p>

			<h3>La cola y las respuestas del agente</h3>
			<p>
				Mientras el agente investiga tu pregunta, el hilo muestra <em>Agent is looking into it…</em>, y la
				respuesta aparece en ese mismo hilo. El agente también puede revisar la decisión durante la
				conversación: las tarjetas modificadas reciben la etiqueta <strong>New</strong> o
				<strong>Updated</strong> y el hilo anota qué cambió. La solicitud original se conserva como
				registro.
			</p>
			<p>
				Si preguntas mientras el agente sigue con una respuesta anterior, el mensaje muestra
				<strong>Queued…</strong>. Se entrega en el siguiente <code>continue_decision</code> del agente, que
				devuelve de inmediato las preguntas en cola; varios mensajes en cola de un mismo hilo llegan
				juntos. Cuando la decisión se cierra, la conversación se puede seguir leyendo en todas las páginas
				y los borradores se descartan.
			</p>

			<h3>Cancelar un mensaje</h3>
			<p>Puedes cancelar cualquier mensaje que todavía no tenga respuesta:</p>
			<ul>
				<li>
					<strong>En cola</strong> (el agente no lo ha recibido): se elimina, recuperas la pregunta y su
					texto vuelve al cuadro de mensaje para que lo edites. Un tema que queda vacío desaparece.
				</li>
				<li>
					<strong>Entregado</strong> (el agente lo está investigando): se marca como <em>cancelled</em>.
					No se puede interrumpir al agente, así que su respuesta se descarta cuando llega y se le indica
					que no la repita.
				</li>
				<li><strong>Respondido</strong>: no se puede cancelar.</li>
			</ul>

			<h3>Límites</h3>
			<dl class="guide-terms">
				<div>
					<dt>Preguntas por decisión</dt>
					<dd>12; recuperas una al cancelar un mensaje en cola</dd>
				</div>
				<div>
					<dt>Temas por decisión</dt>
					<dd>8</dd>
				</div>
				<div>
					<dt>Longitud de la pregunta</dt>
					<dd>2.000 caracteres</dd>
				</div>
				<div>
					<dt>Título del tema</dt>
					<dd>80 caracteres si lo escribes tú, 60 si lo escribe el agente</dd>
				</div>
				<div>
					<dt>Longitud de la respuesta</dt>
					<dd>4.000 caracteres</dd>
				</div>
				<div>
					<dt>Opciones después de las revisiones</dt>
					<dd>6</dd>
				</div>
			</dl>
		</div>
	{:else}
		<div class="guide-prose">
			<p>
				The <strong>Discussion</strong> button sits in the bottom-right corner. It opens a full-height
				panel on the right of the decision page and every deep-dive page. On wide screens the page
				shifts left so you can read the options next to the conversation. The button shows a badge with
				the answers you haven’t read yet, cleared on every page and tab once you’ve seen them.
				<kbd>Esc</kbd> or the close button hides the panel, and <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (or
				<kbd>Cmd</kbd>+<kbd>Enter</kbd>) sends.
			</p>
			<p>
				To ask about something specific — a score, a diagram node, a paragraph — use the pointer
				button next to <strong>Send</strong>. It starts the
				<a href="#context-picker">context picker</a>, and the agent suggests two questions about
				what you picked.
			</p>

			<h3 id="components-on-demand">Components on demand</h3>
			<p>
				The page isn’t limited to what the agent generated at the start. If you want to see a chart, a
				diagram or a table that isn’t there, ask for it in the panel, for example: <em>“Show the bundle
				size of each option as a chart”</em>. The agent adds it to the end of the page you asked from,
				the decision page or a deep dive, with a <strong>New</strong> tag.
			</p>
			<p>
				You can also extend a component that already exists. For example, to add a criterion to a
				comparison table:
			</p>
			<ol>
				<li>
					Point at the table with the <a href="#context-picker">context picker</a>. Its reference goes
					into your message.
				</li>
				<li>Ask for what is missing: <em>“Also assess how each option affects our tests”</em>.</li>
				<li>The agent assesses the new criterion for every option and adds it to that same table.</li>
			</ol>

			<h3 id="discussion-topics">Topics are tabs</h3>
			<p>
				Each topic is its own thread. <strong>+ New topic</strong> starts one and offers example
				questions built from your options; on a deep-dive page, they are about that option.
			</p>
			<p>
				<strong>The topic title is optional.</strong> Give one and it is kept as-is. Leave it empty and
				reasonBoard names it from the first sentence of your question and marks it <em>auto-named</em>; the
				agent may then give it a short, specific title in its answer.
			</p>

			<h3>One conversation on every page</h3>
			<p>
				Topics and messages live on the server per decision, so the decision page and every deep-dive
				tab show the same conversation: ask on a deep dive and read the answer on the decision page, or
				the other way round.
			</p>
			<p>
				What belongs to your browser follows you from tab to tab too, kept per decision in
				<code>localStorage</code>: whether the panel is open, which topic you were on, which answers
				you’ve read, and unsent drafts per topic. A draft appears live in the other tabs, a sent
				message clears everywhere, and text you’re typing in one tab is never overwritten by another.
				Sending or cancelling refreshes the decision’s other tabs at once instead of at their next poll.
			</p>

			<h3>Queueing and the agent’s answers</h3>
			<p>
				While the agent researches your question the thread shows <em>Agent is looking into it…</em>,
				and its answer appears in the same thread. The agent can also revise the decision during the
				discussion: changed cards get a <strong>New</strong> or <strong>Updated</strong> tag and the
				thread notes what changed. The original request is kept for the record.
			</p>
			<p>
				If you ask while the agent is still working on an earlier answer, the message shows
				<strong>Queued…</strong>. It is delivered on the agent’s next <code>continue_decision</code>,
				which then returns the queued questions straight away; several queued messages in one thread
				arrive together. When the decision closes, the conversation stays readable on every page and
				drafts are dropped.
			</p>

			<h3>Cancelling a message</h3>
			<p>Every message that hasn’t been answered yet can be cancelled:</p>
			<ul>
				<li>
					<strong>Queued</strong> (the agent hasn’t received it): it is removed, the question is
					refunded, and its text goes back into the composer to edit. A topic left empty disappears.
				</li>
				<li>
					<strong>Delivered</strong> (the agent is researching it): it is marked <em>cancelled</em>.
					The agent can’t be interrupted, so its answer is discarded when it arrives and the agent is
					told not to repeat it.
				</li>
				<li><strong>Answered</strong>: it can’t be cancelled.</li>
			</ul>

			<h3>Limits</h3>
			<dl class="guide-terms">
				<div>
					<dt>Questions per decision</dt>
					<dd>12, refunded when a queued message is cancelled</dd>
				</div>
				<div>
					<dt>Topics per decision</dt>
					<dd>8</dd>
				</div>
				<div>
					<dt>Question length</dt>
					<dd>2,000 characters</dd>
				</div>
				<div>
					<dt>Topic title</dt>
					<dd>80 characters from you, 60 from the agent</dd>
				</div>
				<div>
					<dt>Answer length</dt>
					<dd>4,000 characters</dd>
				</div>
				<div>
					<dt>Options after revisions</dt>
					<dd>6</dd>
				</div>
			</dl>
		</div>
	{/if}
</GuideSection>
