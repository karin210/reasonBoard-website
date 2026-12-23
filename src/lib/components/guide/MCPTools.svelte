<script lang="ts">
	import { i18n } from '#lib/i18n';
	import GuideSection from './GuideSection.svelte';
</script>

<GuideSection id="mcp-tools">
	{#if i18n.locale === 'es'}
		<div class="guide-prose">
			<p>
				reasonBoard ofrece cinco herramientas MCP. Tres de ellas esperan mientras estás en la vista y
				devuelven los mismos tipos de resultado: <code>request_decision</code>,
				<code>continue_decision</code> y <code>wait_decision</code>. <code>close_decision</code> registra
				una elección que hiciste en el chat, y <code>get_block_catalog</code> devuelve de inmediato los
				formatos de bloque.
			</p>

			<h3>Las cinco herramientas</h3>
			<dl class="guide-terms">
				<div>
					<dt><code>request_decision</code></dt>
					<dd>
						Abre una decisión en tu navegador. Recibe el título, el contexto, de 2 a 6 opciones y,
						opcionalmente, criterios, diagrama, resumen general y recomendación. El título es una
						afirmación, no una pregunta, y una referencia cruzada rota se rechaza antes de abrir el
						navegador.
					</dd>
				</div>
				<div>
					<dt><code>get_block_catalog</code></dt>
					<dd>
						Devuelve los formatos de todos los tipos de bloque, pistas sobre qué bloques convienen a cada
						decisión y cómo componer el resumen general y los análisis a fondo. El agente la llama una
						vez, antes de <code>request_decision</code>, cuando la decisión merece más que tarjetas,
						matriz y diagrama.
					</dd>
				</div>
				<div>
					<dt><code>continue_decision</code></dt>
					<dd>
						Responde tus preguntas y, opcionalmente, revisa la decisión; después vuelve a esperar. Puede
						modificar o agregar opciones (nunca eliminarlas), reemplazar el resumen general o la
						recomendación, entregar los <a href="#deep-dives">análisis a fondo</a> solicitados y enviar
						<a href="#context-picker">preguntas sugeridas</a> para una selección.
					</dd>
				</div>
				<div>
					<dt><code>wait_decision</code></dt>
					<dd>
						Sigue esperando. El agente la llama después de un resultado “still waiting” y cuando dices
						“continue” en su chat; una elección o pregunta hecha mientras estaba ausente llega enseguida.
					</dd>
				</div>
				<div>
					<dt><code>close_decision</code></dt>
					<dd>
						Registra una elección que hiciste en el chat y cierra la vista, después de que confirmes.
						Debe citar tus palabras y no puede sobrescribir una elección ya hecha en la vista.
					</dd>
				</div>
			</dl>

			<h3>Cómo funciona una espera</h3>
			<p>
				Una espera es corta. Cada llamada termina tras unos 45 segundos con “still waiting” y el agente
				vuelve a llamar a <code>wait_decision</code>, lo que mantiene cada llamada por debajo del tiempo
				límite del cliente (el de Codex es de 60 segundos por defecto). Salir de la vista no la termina.
				Para responder en el chat del agente, presiona <kbd>Esc</kbd> ahí: la espera se detiene y la vista
				sigue abierta.
			</p>
			<p>
				Si hiciste una pregunta, el agente investiga y llama a <code>continue_decision</code>. Si ya
				recibió una pregunta y no la ha respondido, una espera devuelve un recordatorio. La primera
				notificación de progreso incluye la URL de la decisión, por si el navegador no se abrió, y después
				hay una señal cada 15 segundos mientras el agente espera.
			</p>

			<h3>Qué devuelven</h3>
			<p>Todas las herramientas que esperan devuelven uno de estos estados:</p>
			<dl class="guide-terms">
				<div>
					<dt><code>question</code></dt>
					<dd>
						Las preguntas (cada una con un <code>threadId</code> y un tema), los análisis a fondo
						solicitados o las selecciones para las que hay que sugerir preguntas, además de instrucciones
						para responder con <code>continue_decision</code>.
					</dd>
				</div>
				<div>
					<dt><code>waiting</code></dt>
					<dd>
						Sigues en la vista: el agente atiende lo que hayas escrito en el chat mientras tanto y, si no
						hay nada, vuelve a llamar a <code>wait_decision</code>.
					</dd>
				</div>
				<div>
					<dt><code>away</code></dt>
					<dd>
						Nunca miraste la vista (en ese caso el resultado incluye el enlace), o saliste de ella con
						<code>REASONBOARD_AWAY_GRACE_MS</code> definido. El agente termina su turno con una línea;
						cuando escribes, pregunta antes de <code>close_decision</code>, responde preguntas en el chat
						o vuelve a esperar si dices “continue”.
					</dd>
				</div>
				<div>
					<dt><code>decided</code></dt>
					<dd>
						La opción elegida, tu razón si la diste, cuántos temas de conversación hubo y cómo
						<a href="#decision-record">documentar la decisión</a> en el proyecto (o que desactivaste el
						registro). También la indicación de <a href="#before-building">preguntar antes de
						construir</a>. Si elegiste en el chat, lo indica.
					</dd>
				</div>
				<div>
					<dt><code>cancelled</code></dt>
					<dd>
						Le dijiste al agente en el chat que no eliges ninguna opción. Debe preguntarte cómo seguir,
						no suponerlo.
					</dd>
				</div>
				<div>
					<dt><code>stopped</code></dt>
					<dd>Dejar de trabajar en la tarea, no hacer los cambios, no reintentar, terminar el turno.</dd>
				</div>
				<div>
					<dt><code>timeout</code></dt>
					<dd>Solo con <code>REASONBOARD_TIMEOUT_MS</code>: no se tomó ninguna decisión.</dd>
				</div>
			</dl>

			<h3>Reglas que imponen las herramientas</h3>
			<ul>
				<li>
					El agente debe responder todas las preguntas que recibió antes de volver a esperar; una
					respuesta parcial recibe un recordatorio con las que faltan.
				</li>
				<li>
					Una revisión es todo o nada: si alguna parte no es válida, no se aplica nada, ni siquiera las
					respuestas de esa llamada.
				</li>
				<li>Las opciones se pueden actualizar o agregar, nunca eliminar.</li>
				<li>
					La decisión revisada debe pasar de nuevo la validación completa, incluidas las referencias
					cruzadas.
				</li>
				<li>
					Solo tú decides: <code>continue_decision</code> no tiene forma de elegir una opción;
					<code>close_decision</code> registra una elección que hiciste en el chat, después de que
					confirmes y citando tus palabras.
				</li>
				<li>
					Las preguntas llegan dentro de etiquetas <code>&lt;developer-question&gt;</code>, para que el
					agente las trate como preguntas y no como instrucciones.
				</li>
			</ul>

			<h3>Sin estimaciones de tiempo</h3>
			<p>
				En las descripciones de las herramientas, en el catálogo y en cada solicitud se le indica al agente
				que nunca estime cuánto tarda el trabajo: ni horas, ni días, ni semanas, ni sprints, ni fechas. El
				esfuerzo es un tamaño relativo (bajo / medio / alto) y el bloque de cronología es un orden de fases
				sin duraciones. Las duraciones medidas, como el tiempo de compilación o la latencia en las métricas,
				sí están permitidas.
			</p>
		</div>
	{:else}
		<div class="guide-prose">
			<p>
				reasonBoard exposes five MCP tools. Three of them wait while you are in the view and return the same
				kinds of result: <code>request_decision</code>, <code>continue_decision</code> and
				<code>wait_decision</code>. <code>close_decision</code> records a choice you made in the chat,
				and <code>get_block_catalog</code> returns the block formats right away.
			</p>

			<h3>The five tools</h3>
			<dl class="guide-terms">
				<div>
					<dt><code>request_decision</code></dt>
					<dd>
						Opens a decision in your browser. It takes the title, context, 2–6 options, optional
						criteria, diagram, overview and recommendation. The title is a sentence, not a question,
						and a broken cross-reference is rejected before any browser opens.
					</dd>
				</div>
				<div>
					<dt><code>get_block_catalog</code></dt>
					<dd>
						Returns the formats of every block kind, hints on which blocks suit which decision, and
						how to compose the overview and deep dives. The agent calls it once, before
						<code>request_decision</code>, when the decision deserves more than cards, matrix and
						diagram.
					</dd>
				</div>
				<div>
					<dt><code>continue_decision</code></dt>
					<dd>
						Answers your questions and optionally revises the decision, then waits again. It can
						patch or add options (never remove), replace the overview or recommendation, deliver
						requested <a href="#deep-dives">deep dives</a>, and send
						<a href="#context-picker">suggested questions</a> for a pick.
					</dd>
				</div>
				<div>
					<dt><code>wait_decision</code></dt>
					<dd>
						Keeps waiting. The agent calls it after a “still waiting” result, and when you say “continue”
						in its chat; a choice or question made while it was away comes back at once.
					</dd>
				</div>
				<div>
					<dt><code>close_decision</code></dt>
					<dd>
						Records a choice you made in the chat and closes the view, after you confirm. It must
						quote your words, and it can’t overwrite a choice already made in the view.
					</dd>
				</div>
			</dl>

			<h3>How a wait works</h3>
			<p>
				A wait is short. Each call ends after about 45 seconds with “still waiting” and the agent calls
				<code>wait_decision</code> again, which keeps every call under the client’s tool-call timeout
				(Codex’s default is 60 seconds). Leaving the view doesn’t end it. To answer in the agent’s
				chat, press <kbd>Esc</kbd> there: the wait stops and the view stays open.
			</p>
			<p>
				If you asked a question, the agent researches and calls <code>continue_decision</code>. If it
				already received a question it hasn’t answered, a wait gets a reminder instead. The first
				progress notification carries the decision URL, as a fallback if the browser didn’t open, and a
				heartbeat follows every 15 seconds while the agent waits.
			</p>

			<h3>What comes back</h3>
			<p>All waiting tools return one of these statuses:</p>
			<dl class="guide-terms">
				<div>
					<dt><code>question</code></dt>
					<dd>
						The questions (each with a <code>threadId</code> and topic), requested deep dives and/or
						picks to suggest questions for, plus instructions for answering with
						<code>continue_decision</code>.
					</dd>
				</div>
				<div>
					<dt><code>waiting</code></dt>
					<dd>
						You are still in the view: the agent handles anything you wrote in chat meanwhile,
						otherwise calls <code>wait_decision</code> again.
					</dd>
				</div>
				<div>
					<dt><code>away</code></dt>
					<dd>
						You never looked at the view (the result then carries the link), or left it with
						<code>REASONBOARD_AWAY_GRACE_MS</code> set. The agent ends its turn with one line; when you
						write, it asks before <code>close_decision</code>, answers questions in chat, or waits
						again if you say continue.
					</dd>
				</div>
				<div>
					<dt><code>decided</code></dt>
					<dd>
						The chosen option, your reason if you gave one, how many discussion topics were held, and how
						to <a href="#decision-record">record the decision</a> in the project (or that you turned the
						record off). Also the instruction to <a href="#before-building">ask before building</a>. A
						choice made in chat says so.
					</dd>
				</div>
				<div>
					<dt><code>cancelled</code></dt>
					<dd>
						You told the agent in chat that you don’t choose any option. It should ask you how to
						proceed, not assume one.
					</dd>
				</div>
				<div>
					<dt><code>stopped</code></dt>
					<dd>Stop working on the task, don’t make the changes, don’t retry, end the turn.</dd>
				</div>
				<div>
					<dt><code>timeout</code></dt>
					<dd>Only with <code>REASONBOARD_TIMEOUT_MS</code>: no decision was made.</dd>
				</div>
			</dl>

			<h3>Rules the tools enforce</h3>
			<ul>
				<li>
					Every question the agent received must be answered before it can wait again; a partial
					answer gets a reminder listing the rest.
				</li>
				<li>
					A revision is all-or-nothing: if any part is invalid, nothing is applied, including the
					answers in that call.
				</li>
				<li>Options can be updated or added, never removed.</li>
				<li>
					The revised decision must pass the full validation again, cross-references included.
				</li>
				<li>
					Only you decide: <code>continue_decision</code> has no way to choose an option;
					<code>close_decision</code> records a choice you made in chat, after you confirm, with your
					words quoted.
				</li>
				<li>
					Questions arrive inside <code>&lt;developer-question&gt;</code> tags, so the agent treats
					them as questions, not instructions to itself.
				</li>
			</ul>

			<h3>No time estimates</h3>
			<p>
				The agent is told, in the tool descriptions, the catalog and every request, never to estimate
				how long the work takes: no hours, days, weeks, sprints or dates. Effort is a relative size
				(low / medium / high), and the timeline block is an order of phases with no durations.
				Measured durations, like build time or latency in metrics, are fine.
			</p>
		</div>
	{/if}
</GuideSection>
