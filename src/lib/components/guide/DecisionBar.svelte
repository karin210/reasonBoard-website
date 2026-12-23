<script lang="ts">
	import { demoDecisions } from '#lib/data/demo';
	import { i18n } from '#lib/i18n';
	import GuideSection from './GuideSection.svelte';

	const sample = $derived(demoDecisions[i18n.locale].options[0]);
</script>

<!-- The product's own interface is in English, so its labels stay as they are. -->
{#snippet barSample()}
	<div class="bar-sample-body" aria-hidden="true">
		<span class="bar-sample-record"><span class="bar-sample-switch"></span>Record decision</span>
		<div class="bar-sample-choice">
			<span>Why? (optional)</span>
			<span class="bar-sample-input">{i18n.locale === 'es' ? 'Sin dependencias nuevas' : 'No new dependencies'}</span>
		</div>
		<div class="bar-sample-choice">
			<span>Your choice</span>
			<strong>{sample.name}</strong>
		</div>
		<div class="bar-sample-actions">
			<span class="bar-sample-btn is-stop">Stop task</span>
			<span class="bar-sample-btn is-primary">Submit decision</span>
		</div>
	</div>
{/snippet}

<GuideSection id="decision-bar">
	{#if i18n.locale === 'es'}
		<div class="guide-prose">
			<p>
				La barra de decisión está fija en la parte inferior de todas las páginas de la decisión, incluidos
				los análisis a fondo. Las pestañas de la decisión comparten la elección y la razón, así que puedes
				elegir en una página y confirmar en otra.
			</p>

			<h3>Qué hay en la barra</h3>
			<figure class="bar-sample">
				{@render barSample()}
				<figcaption>
					Una barra de decisión ilustrativa, con la decisión de ejemplo de la demo.
				</figcaption>
			</figure>
			<dl class="guide-terms">
				<div id="record-decision">
					<dt>Record decision</dt>
					<dd>
						Activado por defecto: el agente escribe un <a href="#decision-record">registro de la
						decisión</a>. Si lo desactivas, no se escribe para esta decisión y el cuadro
						<strong>Why?</strong> se oculta; si lo activas de nuevo, vuelve con lo que habías escrito.
					</dd>
				</div>
				<div id="decision-why">
					<dt>Why? (optional)</dt>
					<dd>
						Tu razón, tan breve como quieras (hasta 2000 caracteres). Le llega al agente con tu elección
						para que la desarrolle en el registro.
					</dd>
				</div>
				<div id="your-choice">
					<dt>Your choice</dt>
					<dd>
						La opción que seleccionaste en una tarjeta; también puedes elegirla de la lista aquí. Hasta
						entonces dice <em>Select an option</em>.
					</dd>
				</div>
				<div id="confirm-decision">
					<dt>Submit decision</dt>
					<dd>Registra tu elección. Está deshabilitado hasta que se selecciona una opción.</dd>
				</div>
				<div id="stop-task">
					<dt>Stop task</dt>
					<dd>
						Le indica al agente que deje de trabajar en toda la tarea, no solo en esta decisión: no hace
						los cambios, no reintenta y termina su turno. Requiere dos clics. El primero cambia el texto
						del botón a <strong>Click again to stop</strong>; si cambias de idea, vuelve solo a su estado
						normal después de 4 segundos.
					</dd>
				</div>
			</dl>
			<p>
				Si ninguna opción te sirve, díselo al agente en su chat: después de que lo confirmes, cierra la
				vista sin registrar una elección. Para abandonar el trabajo por completo, usa
				<a href="#stop-task">Stop task</a>.
			</p>
			<p>
				Puedes confirmar en cualquier momento, incluso mientras el agente investiga o está ausente. Su
				siguiente <code>continue_decision</code> o <code>wait_decision</code> devuelve
				<code>decided</code> de inmediato. Las respuestas de esa llamada se registran igualmente, pero sus
				revisiones se ignoran con una advertencia, porque la decisión ya está cerrada.
			</p>

			<h3 id="decision-record">El registro de la decisión</h3>
			<p>
				Cuando eliges, en la vista o en el chat, se le indica al agente que documente la decisión (un ADR)
				en tu proyecto de inmediato:
			</p>
			<ul>
				<li>
					<strong>Dónde</strong>: donde tu proyecto ya guarda sus registros, con sus nombres, su
					numeración y su plantilla. Si no hay una convención, en un archivo Markdown en la carpeta de
					documentación, normalmente <code>docs/</code>, que crea si no existe.
				</li>
				<li>
					<strong>Por qué</strong>: desarrolla lo que escribiste en <strong>Why?</strong> para tu
					proyecto, sin citarte. Si lo dejaste vacío, explica la elección a partir de la comparación.
				</li>
				<li>
					<strong>Lo demás, en breve</strong>: los otros criterios que más pesaron, lo que se cede con
					esta opción y por qué no las demás.
				</li>
				<li>
					<strong>Si revisas una decisión</strong> más adelante, el agente escribe un registro nuevo,
					marca el anterior como reemplazado y los enlaza, salvo que tu proyecto lo haga de otra forma.
				</li>
			</ul>
			<p>
				Si terminas sin elegir, no se registra nada. Si decides en el chat y no quieres un registro, díselo
				ahí: <strong>Record decision</strong> solo cuenta cuando envías la decisión desde la vista. El
				archivo lo escribe el agente, con sus permisos de siempre; reasonBoard no escribe en tu proyecto.
			</p>

			<h3 id="before-building">Antes de construir</h3>
			<p>
				Enviar una decisión no inicia el trabajo. Si la opción que elegiste es distinta de lo que tu proyecto
				tiene hoy, el agente dice qué cambiaría primero y pregunta en su chat si empieza. Si elegiste dejar
				todo como está, no hay nada que construir y no pregunta. Es una indicación para el agente, no un
				bloqueo: los permisos de tu agente siguen aplicándose.
			</p>

			<h3>Responder en el chat</h3>
			<p>
				La vista no es el único lugar para responder. El agente sigue esperando estés donde estés; para
				hablarle en su chat, presiona <kbd>Esc</kbd> ahí. Eso detiene la espera, no la decisión, y el
				<a href="#top-bar">indicador de estado</a> dice
				<strong>Agent paused · not watching this page</strong>. Después, en el chat:
			</p>
			<ul>
				<li>
					<strong>Una elección</strong> se confirma primero (“¿Cierro la vista de decisión y sigo con
					jotai?”) y luego se registra con <code>close_decision</code>.
				</li>
				<li>
					<strong>“continue”</strong> lleva al agente de vuelta a la vista, donde retoma enseguida todo lo
					que hayas marcado o preguntado mientras tanto.
				</li>
				<li>
					<strong>Cualquier otra cosa</strong> se responde en el chat, con una línea final que indica que
					la vista está en pausa.
				</li>
			</ul>
			<p>
				Si la vista no recibe tu foco en sus primeros 30 segundos, el agente también deja de esperar y te
				da el enlace.
			</p>

			<h3>Después del cierre</h3>
			<p>
				Cuando confirmas, la barra se convierte en la respuesta, justo donde hiciste clic:
				<strong>Decision sent: opción</strong>. Si el agente no estaba esperando en la página, dice
				<strong>Decision saved: opción</strong> y te pide decir “continue” en tu terminal. En ambos casos
				puedes cerrar la pestaña y seguir en tu terminal, donde el agente pregunta antes de cambiar tu
				proyecto. <strong>Stop task</strong> termina igual, con <strong>Task stopped</strong> en la barra. Los controles se deshabilitan y la conversación
				se puede seguir leyendo. Los demás cierres muestran un aviso arriba:
			</p>
			<ul>
				<li>
					<strong>Decided in the terminal: opción</strong> o <strong>Dismissed in the terminal</strong>:
					respondiste en el chat; la tarjeta también muestra qué opción fue.
				</li>
				<li>
					<strong>The agent stopped waiting</strong>: solo con <code>REASONBOARD_TIMEOUT_MS</code>, cuando
					se agotó el tiempo antes de que eligieras.
				</li>
				<li>
					<strong>No longer available</strong>: la decisión caducó.
				</li>
				<li>
					<strong>reasonBoard has stopped</strong>: terminó la sesión del agente que abrió la página. La
					página lo nota en unos segundos; da tu respuesta en el chat del agente.
				</li>
			</ul>
			<p>
				Solo cuenta el primer resultado: si ya hiciste clic en la vista, una elección posterior en el chat
				no cambia nada, y se le informa al agente.
			</p>
		</div>
	{:else}
		<div class="guide-prose">
			<p>
				The decision bar is pinned at the bottom of every page of the decision, deep dives included. The
				choice and the reason are shared by the decision’s tabs, so you can pick on one page and confirm
				on another.
			</p>

			<h3>What is on the bar</h3>
			<figure class="bar-sample">
				{@render barSample()}
				<figcaption>An illustrative decision bar, using the example decision from the demo.</figcaption>
			</figure>
			<dl class="guide-terms">
				<div id="record-decision">
					<dt>Record decision</dt>
					<dd>
						On by default: the agent writes a <a href="#decision-record">decision record</a>. Turn it off
						and none is written for this decision, and the <strong>Why?</strong> box folds away; turn it
						back on and what you wrote returns.
					</dd>
				</div>
				<div id="decision-why">
					<dt>Why? (optional)</dt>
					<dd>
						Your reason, as short as you like (up to 2,000 characters). It goes to the agent with your
						choice, to develop in the record.
					</dd>
				</div>
				<div id="your-choice">
					<dt>Your choice</dt>
					<dd>
						The option you selected on a card, or pick one from the list here. Until then it says
						<em>Select an option</em>.
					</dd>
				</div>
				<div id="confirm-decision">
					<dt>Submit decision</dt>
					<dd>Records your choice. It stays disabled until an option is selected.</dd>
				</div>
				<div id="stop-task">
					<dt>Stop task</dt>
					<dd>
						Tells the agent to stop working on the whole task, not just this decision: it doesn’t make the
						changes, doesn’t retry and ends its turn. It takes two clicks. The first changes the button’s
						label to <strong>Click again to stop</strong>, and it resets by itself after 4 seconds if you
						change your mind.
					</dd>
				</div>
			</dl>
			<p>
				If none of the options fit, tell the agent so in its chat: once you confirm, it closes the view
				without recording a choice. To drop the work altogether, use
				<a href="#stop-task">Stop task</a>.
			</p>
			<p>
				You can confirm at any time, even while the agent is researching or away. Its next
				<code>continue_decision</code> or <code>wait_decision</code> then returns
				<code>decided</code> immediately. Any answers in that call are still recorded, but its
				revisions are ignored with a warning, because the decision is already closed.
			</p>

			<h3 id="decision-record">The decision record</h3>
			<p>
				Once you choose, in the view or in the chat, the agent is told to document the decision (an ADR)
				in your project right away:
			</p>
			<ul>
				<li>
					<strong>Where</strong> — wherever your project already keeps its records, with their naming,
					numbering and template. If there is no convention, a Markdown file in the documentation folder,
					usually <code>docs/</code>, which it creates if needed.
				</li>
				<li>
					<strong>Why</strong> — it develops what you wrote in <strong>Why?</strong> for your project,
					without quoting you. If you left it empty, it explains the choice from the comparison.
				</li>
				<li>
					<strong>The rest, in short</strong> — the other criteria that weighed most, the trade-offs you
					accepted, and why not the other options.
				</li>
				<li>
					<strong>If you revisit a decision</strong> later, the agent writes a new record, marks the old
					one as superseded and links them, unless your project does it another way.
				</li>
			</ul>
			<p>
				If you end without choosing, nothing is recorded. If you decide in the chat and don’t want a
				record, say so there: <strong>Record decision</strong> only counts when you submit from the view.
				The agent writes the file, with its usual permissions; reasonBoard doesn’t write in your project.
			</p>

			<h3 id="before-building">Before building</h3>
			<p>
				Submitting a decision doesn’t start the work. If the option you chose is different from what your
				project has today, the agent says what it would change first and asks in its chat whether to
				start. If you chose to keep things as they are, there is nothing to build, so it doesn’t ask. This
				is an instruction to the agent, not a lock: your agent’s own permissions still apply.
			</p>

			<h3>Answering in the chat</h3>
			<p>
				The view is not the only place to answer. The agent keeps waiting wherever you are; to talk to
				it in its chat, press <kbd>Esc</kbd> there. That stops the wait, not the decision, and the
				<a href="#top-bar">status pill</a> says <strong>Agent paused · not watching this page</strong>.
				Then, in the chat:
			</p>
			<ul>
				<li>
					<strong>A choice</strong> is confirmed first (“Close the decision view and go with jotai?”)
					and then recorded with <code>close_decision</code>.
				</li>
				<li>
					<strong>“continue”</strong> takes the agent back to the view, where it picks up at once
					anything you clicked or asked meanwhile.
				</li>
				<li>
					<strong>Anything else</strong> is answered in the chat, ending with a line saying the view
					is paused.
				</li>
			</ul>
			<p>
				If the view never gets your focus in its first 30 seconds, the agent also stops waiting and
				gives you the link.
			</p>

			<h3>After it closes</h3>
			<p>
				When you confirm, the bar turns into the answer, right where you clicked:
				<strong>Decision sent: option</strong>. If the agent wasn’t waiting on the page, it says
				<strong>Decision saved: option</strong> and to say “continue” in your terminal. Either way, you
				can close the tab and carry on in your terminal, where the agent asks before changing your
				project. <strong>Stop task</strong> ends the same way, with <strong>Task stopped</strong> in the
				bar. The controls are disabled and the discussion
				stays readable. Other endings show a banner at the top:
			</p>
			<ul>
				<li>
					<strong>Decided in the terminal: option</strong> or <strong>Dismissed in the
					terminal</strong> — you answered in the chat instead; the card also shows which option it
					was.
				</li>
				<li>
					<strong>The agent stopped waiting</strong> — only with <code>REASONBOARD_TIMEOUT_MS</code>,
					when it timed out before a choice was made.
				</li>
				<li>
					<strong>No longer available</strong> — the decision expired.
				</li>
				<li>
					<strong>reasonBoard has stopped</strong> — the agent session that opened the page ended. The
					page notices within a few seconds; give your answer in the agent’s chat.
				</li>
			</ul>
			<p>
				Only the first outcome counts: if you already clicked in the view, a later choice in the chat
				changes nothing and the agent is told so.
			</p>
		</div>
	{/if}
</GuideSection>

<style>
	.bar-sample {
		max-width: 48rem;
		margin: 0;
		padding: var(--space-s);
		border: 1px solid var(--color-line);
		border-radius: var(--radius-l);
		background: var(--color-surface);
	}

	.bar-sample-body {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-s);
		padding: var(--space-s);
		border: 1px solid var(--color-line);
		border-radius: var(--radius-m);
		background: var(--color-surface-soft);
	}

	.bar-sample-choice {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
		min-width: 0;
	}

	.bar-sample-choice span {
		color: var(--color-muted);
		font-size: var(--text-xs);
		font-weight: 600;
	}

	.bar-sample-choice strong {
		color: var(--color-ink);
		font-size: var(--text-s);
	}

	.bar-sample-choice .bar-sample-input {
		padding: 0.3rem 0.5rem;
		border: 1px solid var(--color-line-strong);
		border-radius: var(--radius-s);
		background: var(--color-surface);
		color: var(--color-ink);
		font-weight: 400;
	}

	.bar-sample-record {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		color: var(--color-ink);
		font-size: var(--text-xs);
		font-weight: 600;
	}

	.bar-sample-switch {
		position: relative;
		width: 1.7rem;
		height: 1rem;
		border-radius: 1rem;
		background: var(--color-primary);
	}

	.bar-sample-switch::after {
		content: '';
		position: absolute;
		top: 0.15rem;
		right: 0.15rem;
		width: 0.7rem;
		height: 0.7rem;
		border-radius: 50%;
		background: var(--color-surface);
	}

	.bar-sample-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin-left: auto;
	}

	.bar-sample-btn {
		padding: 0.4rem 0.7rem;
		border: 1px solid var(--color-line);
		border-radius: var(--radius-s);
		background: var(--color-surface);
		color: var(--color-ink);
		font-size: var(--text-xs);
		font-weight: 600;
	}

	.bar-sample-btn.is-stop {
		border-color: var(--color-bad);
		background: var(--color-bad-soft);
		color: var(--color-bad);
	}

	.bar-sample-btn.is-primary {
		border-color: var(--color-primary);
		background: var(--color-primary);
		color: var(--color-primary-ink);
	}

	.bar-sample figcaption {
		margin-top: var(--space-s);
		color: var(--color-muted);
		font-size: var(--text-xs);
	}
</style>
