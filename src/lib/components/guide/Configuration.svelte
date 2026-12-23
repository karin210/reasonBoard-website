<script lang="ts">
	import CodeBlock from '#lib/components/global/CodeBlock.svelte';
	import { site } from '#lib/data/site';
	import { i18n } from '#lib/i18n';
	import GuideSection from './GuideSection.svelte';
</script>

<GuideSection id="configuration">
	{#if i18n.locale === 'es'}
		<div class="guide-prose">
			<p>
				reasonBoard se ejecuta como un servidor MCP local. Necesitas <strong>Node.js 20 o posterior</strong>
				y un cliente MCP compatible con servidores stdio. Tus proyectos pueden estar en cualquier lenguaje:
				Node solo ejecuta el servidor.
			</p>

			<h3>Configura tus agentes</h3>
			<CodeBlock label="En tu terminal" code={site.installCommand} />
			<p>
				No hay nada que clonar ni compilar. Encuentra los agentes de programación de esta máquina, muestra
				lo que cambiaría y hace dos preguntas por separado:
			</p>
			<ol>
				<li><strong>¿Registrar reasonBoard</strong> para todos tus proyectos?</li>
				<li>
					<strong>¿Autorizar sus herramientas?</strong> Es opcional, y muestra la regla exacta y el archivo
					de cada agente. Si dices que no, reasonBoard funciona igual, pero el agente puede preguntarte
					<a href="#allow-tools">antes de cada llamada</a>.
				</li>
			</ol>
			<p>
				Después, inicia una sesión nueva en cada agente. Cubre Claude Code, Codex, Cursor, OpenCode,
				Antigravity CLI, Gemini CLI, Cline CLI y Zed.
			</p>
			<ul>
				<li><code>setup codex zed</code> configura solo los agentes que nombres.</li>
				<li><code>--dry-run</code> muestra los cambios y se detiene.</li>
				<li>
					<code>--yes</code> no pregunta; útil para scripts. Solo registra, salvo que agregues
					<code>--allow</code>.
				</li>
				<li><code>--allow</code> también autoriza las herramientas, sin la segunda pregunta.</li>
				<li>
					<code>--no-allow</code> no las autoriza y omite la segunda pregunta.
				</li>
			</ul>

			<h3>Registro manual</h3>
			<CodeBlock label="Registrar con Claude Code" code={site.registerCommand} />
			<ul>
				<li>
					<code>--scope user</code> hace que reasonBoard esté disponible en todos los proyectos. Omítelo
					para registrarlo solo en el actual.
				</li>
				<li>
					En cualquier otro cliente, como VS Code o Windsurf, usa <code>npx -y reasonboard</code> como
					comando del servidor.
				</li>
				<li>
					En Windows, algunos clientes no pueden iniciar <code>npx</code> directamente. Usa
					<code>cmd</code> como comando y <code>/c</code>, <code>npx</code>, <code>-y</code>,
					<code>reasonboard</code> como argumentos. <code>setup</code> lo hace por ti.
				</li>
			</ul>
			<p>
				Compruébalo con <code>claude mcp list</code> (debería decir <code>✔ Connected</code>).
			</p>

			<h3 id="allow-tools">Autoriza las herramientas una sola vez</h3>
			<p>
				Muchos clientes preguntan antes de cada llamada a una herramienta MCP, y el agente vuelve a llamar a
				<code>wait_decision</code> cada 45 segundos mientras lees. El aviso aparece en el cliente, no en la
				vista, así que el agente parece bloqueado hasta que lo apruebas. <code>setup</code> lo
				ofrece como pregunta opcional; si dijiste que no, o registraste reasonBoard a mano, ejecuta:
			</p>
			<CodeBlock label="En tu terminal" code="npx reasonboard allow" />

			<h3 id="uninstall">Desinstalar</h3>
			<CodeBlock label="En tu terminal" code="npx reasonboard uninstall" />
			<p>
				Muestra lo que va a quitar, pregunta y elimina de cada agente el registro de reasonBoard y las
				reglas que autorizan sus herramientas. Todo lo demás en esos archivos se conserva, igual que los
				registros de decisiones de tus proyectos. Acepta nombres de agentes, <code>--dry-run</code> y
				<code>--yes</code>, como <code>setup</code>. No busca registros dentro de un proyecto, como un
				<code>.mcp.json</code>: esos los quitas tú. Si instalaste el paquete de forma global, ejecuta
				también <code>npm uninstall -g reasonboard</code>.
			</p>

			<h3>Variables de entorno</h3>
			<div class="table-wrap">
				<table class="config-table">
					<thead>
						<tr>
							<th scope="col">Variable</th>
							<th scope="col">Valor por defecto</th>
							<th scope="col">Efecto</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td><code>REASONBOARD_TIMEOUT_MS</code></td>
							<td>sin definir (sin límite)</td>
							<td>
								Deja de esperarte después de esta cantidad de milisegundos (resultado
								<code>timeout</code>). El reloj sigue corriendo entre resultados “still waiting” y “away”,
								y se reinicia después de cada pregunta.
							</td>
						</tr>
						<tr>
							<td><code>REASONBOARD_WAIT_SLICE_MS</code></td>
							<td>45.000 ms</td>
							<td>
								Lo máximo que espera una llamada antes de devolver “still waiting” y que el agente vuelva a
								llamar a <code>wait_decision</code>. Mantenlo por debajo del tiempo límite de llamadas a
								herramientas de tu cliente (Codex: 60 s por defecto).
							</td>
						</tr>
						<tr>
							<td><code>REASONBOARD_AWAY_GRACE_MS</code></td>
							<td>sin definir (desactivado)</td>
							<td>
								Termina la espera (<code>away</code>) cuando llevas este tiempo fuera de la vista, para que
								el chat del agente quede libre sin presionar <kbd>Esc</kbd>. Por defecto, el agente sigue
								esperando.
							</td>
						</tr>
						<tr>
							<td><code>REASONBOARD_OPEN_GRACE_MS</code></td>
							<td>30.000 ms</td>
							<td>
								Antes de que hayas mirado la vista: cuánto dura la primera espera antes de
								<code>away</code>, con el enlace para que el agente te lo pase.
							</td>
						</tr>
						<tr>
							<td><code>REASONBOARD_NO_OPEN</code></td>
							<td>sin definir</td>
							<td>
								No abre el navegador. La URL aparece igualmente en el primer mensaje de progreso. Útil en
								máquinas sin pantalla y en pruebas.
							</td>
						</tr>
						<tr>
							<td><code>REASONBOARD_IDLE_SHUTDOWN_MS</code></td>
							<td>30.000 ms</td>
							<td>
								Cuánto tiempo sigue activo el servidor HTTP después de que se cierra la última decisión
								abierta.
							</td>
						</tr>
						<tr>
							<td><code>REASONBOARD_EDITOR</code></td>
							<td>el detectado; si no, vscode</td>
							<td>
								El editor que abren las referencias: <code>zed</code>, <code>vscode</code>,
								<code>cursor</code>, <code>windsurf</code>, <code>vscodium</code>,
								<code>idea</code>, <code>webstorm</code>, <code>pycharm</code>,
								<code>phpstorm</code>, <code>goland</code>, <code>rider</code>. La detección solo funciona
								cuando Claude Code se ejecuta en la terminal de un editor. El selector
								<a href="#top-bar">Linked editor</a> de la página tiene prioridad hasta que se reinicie el
								servidor MCP.
							</td>
						</tr>
						<tr>
							<td><code>REASONBOARD_UI_LIVE</code></td>
							<td>sin definir</td>
							<td>
								Vuelve a leer los archivos de <code>ui/</code> en cada solicitud en lugar de una vez al
								iniciar. <code>npm run preview</code> la define automáticamente.
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<p>Para pasar una mediante Claude Code:</p>
			<CodeBlock
				label="Ejemplo"
				code={'claude mcp add --scope user reasonboard -e REASONBOARD_TIMEOUT_MS=900000 -- npx -y reasonboard'}
			/>

			<h3>Tiempos</h3>
			<dl class="guide-terms">
				<div>
					<dt>Señal de progreso mientras el agente espera</dt>
					<dd>cada 15 s</dd>
				</div>
				<div>
					<dt>Una espera, como máximo</dt>
					<dd>45 s (configurable)</dd>
				</div>
				<div>
					<dt>Tiempo fuera de la vista antes de que el agente deje de esperar</dt>
					<dd>nunca (configurable)</dd>
				</div>
				<div>
					<dt>Consulta de estado de la página</dt>
					<dd>cada 2 s</dd>
				</div>
				<div>
					<dt>Una decisión abierta sin actividad y sin un agente esperando</dt>
					<dd>se descarta a las 2 h</dd>
				</div>
				<div>
					<dt>Una decisión cerrada</dt>
					<dd>visible durante 10 min</dd>
				</div>
				<div>
					<dt>Apagado del servidor HTTP cuando está inactivo</dt>
					<dd>30 s (configurable)</dd>
				</div>
			</dl>

			<h3>Sin tiempo límite por defecto</h3>
			<p>
				Las conversaciones pueden alargarse, así que una decisión sigue abierta todo lo que necesites. Eso
				no deja bloqueado al agente: cada llamada espera como máximo 45 segundos y luego el agente vuelve a
				llamar por su cuenta. Presionar <kbd>Esc</kbd> mientras el agente espera detiene la espera, no la
				decisión: la vista sigue funcionando y, cuando dices “continue”, el agente retoma lo que pasó ahí.
				Una vista abierta sin actividad y sin un agente esperando se descarta a las 2 horas;
				<strong>Stop task</strong> o <code>REASONBOARD_TIMEOUT_MS</code> la cierran antes.
			</p>
		</div>
	{:else}
		<div class="guide-prose">
			<p>
				reasonBoard runs as a local MCP server. You need <strong>Node.js 20 or later</strong> and an MCP
				client that supports stdio servers. Your projects can be in any language: Node only runs the
				server.
			</p>

			<h3>Set up your agents</h3>
			<CodeBlock label="In your terminal" code={site.installCommand} />
			<p>
				There is nothing to clone or build. It finds the coding agents on this machine, shows what it
				would change and asks two separate questions:
			</p>
			<ol>
				<li><strong>Register reasonBoard</strong> for all your projects?</li>
				<li>
					<strong>Allow its tools?</strong> This one is optional, and shows the exact rule and file for
					each agent. If you say no, reasonBoard works the same, but the agent may ask you
					<a href="#allow-tools">before each call</a>.
				</li>
			</ol>
			<p>
				Start a new session in each agent afterwards. It covers Claude Code, Codex, Cursor, OpenCode,
				Antigravity CLI, Gemini CLI, Cline CLI and Zed.
			</p>
			<ul>
				<li><code>setup codex zed</code> sets up only the agents you name.</li>
				<li><code>--dry-run</code> shows the changes and stops.</li>
				<li>
					<code>--yes</code> doesn’t ask, for scripts. It only registers, unless you add
					<code>--allow</code>.
				</li>
				<li><code>--allow</code> allows the tools too, without the second question.</li>
				<li><code>--no-allow</code> doesn’t allow them, and skips the second question.</li>
			</ul>

			<h3>Register by hand</h3>
			<CodeBlock label="Register with Claude Code" code={site.registerCommand} />
			<ul>
				<li>
					<code>--scope user</code> makes reasonBoard available in every project. Leave it out to register
					it only for the current one.
				</li>
				<li>
					In any other client, such as VS Code or Windsurf, use <code>npx -y reasonboard</code> as the
					server command.
				</li>
				<li>
					On Windows, some clients can’t start <code>npx</code> directly. Use <code>cmd</code> as the
					command and <code>/c</code>, <code>npx</code>, <code>-y</code>, <code>reasonboard</code> as its
					arguments. <code>setup</code> does this for you.
				</li>
			</ul>
			<p>
				Check it with <code>claude mcp list</code> (it should say <code>✔ Connected</code>).
			</p>

			<h3 id="allow-tools">Allow the tools once</h3>
			<p>
				Many clients ask before each MCP tool call, and the agent calls <code>wait_decision</code> again
				every 45 seconds while you read. The prompt appears in the client, not in the view, so the agent
				looks stuck until you approve it. <code>setup</code> offers this as an optional
				question; if you said no, or registered reasonBoard by hand, run:
			</p>
			<CodeBlock label="In your terminal" code="npx reasonboard allow" />

			<h3 id="uninstall">Uninstall</h3>
			<CodeBlock label="In your terminal" code="npx reasonboard uninstall" />
			<p>
				It shows what it will remove, asks, and takes reasonBoard’s registration and the rules that allow
				its tools out of each agent. Everything else in those files stays, and so do the decision records
				in your projects. It takes agent names, <code>--dry-run</code> and <code>--yes</code>, like
				<code>setup</code>. It doesn’t search for registrations inside a project, such as a
				<code>.mcp.json</code>: remove those yourself. If you installed the package globally, also run
				<code>npm uninstall -g reasonboard</code>.
			</p>

			<h3>Environment variables</h3>
			<div class="table-wrap">
				<table class="config-table">
					<thead>
						<tr>
							<th scope="col">Variable</th>
							<th scope="col">Default</th>
							<th scope="col">Effect</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td><code>REASONBOARD_TIMEOUT_MS</code></td>
							<td>unset (no timeout)</td>
							<td>
								Give up waiting for you after this many milliseconds (outcome
								<code>timeout</code>). The clock runs across “still waiting” and “away” results
								and restarts after each question.
							</td>
						</tr>
						<tr>
							<td><code>REASONBOARD_WAIT_SLICE_MS</code></td>
							<td>45,000 ms</td>
							<td>
								The longest one call waits before it returns “still waiting” and the agent calls
								<code>wait_decision</code> again. Keep it under your client’s tool-call timeout
								(Codex: 60 s by default).
							</td>
						</tr>
						<tr>
							<td><code>REASONBOARD_AWAY_GRACE_MS</code></td>
							<td>unset (off)</td>
							<td>
								End the wait (<code>away</code>) once you have been out of the view this long, so the
								agent’s chat is free without <kbd>Esc</kbd>. By default the agent keeps waiting.
							</td>
						</tr>
						<tr>
							<td><code>REASONBOARD_OPEN_GRACE_MS</code></td>
							<td>30,000 ms</td>
							<td>
								Before you have looked at the view at all: how long the first wait lasts before
								<code>away</code>, with the link for the agent to pass on.
							</td>
						</tr>
						<tr>
							<td><code>REASONBOARD_NO_OPEN</code></td>
							<td>unset</td>
							<td>
								Don’t open the browser. The URL still appears in the first progress message.
								Useful on headless machines and in tests.
							</td>
						</tr>
						<tr>
							<td><code>REASONBOARD_IDLE_SHUTDOWN_MS</code></td>
							<td>30,000 ms</td>
							<td>How long the HTTP server stays up after the last open decision settles.</td>
						</tr>
						<tr>
							<td><code>REASONBOARD_EDITOR</code></td>
							<td>detected, else vscode</td>
							<td>
								The editor that clickable references open: <code>zed</code>, <code>vscode</code>,
								<code>cursor</code>, <code>windsurf</code>, <code>vscodium</code>,
								<code>idea</code>, <code>webstorm</code>, <code>pycharm</code>,
								<code>phpstorm</code>, <code>goland</code>, <code>rider</code>. Detection only
								works when Claude Code runs in an editor’s terminal. The page’s
								<a href="#top-bar">Linked editor</a> picker overrides it until the MCP server restarts.
							</td>
						</tr>
						<tr>
							<td><code>REASONBOARD_UI_LIVE</code></td>
							<td>unset</td>
							<td>
								Re-read <code>ui/</code> files on every request instead of once at startup. Set
								automatically by <code>npm run preview</code>.
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<p>To pass one through Claude Code:</p>
			<CodeBlock
				label="Example"
				code={'claude mcp add --scope user reasonboard -e REASONBOARD_TIMEOUT_MS=900000 -- npx -y reasonboard'}
			/>

			<h3>Timings</h3>
			<dl class="guide-terms">
				<div>
					<dt>Progress heartbeat while the agent waits</dt>
					<dd>every 15 s</dd>
				</div>
				<div>
					<dt>One wait, at most</dt>
					<dd>45 s (configurable)</dd>
				</div>
				<div>
					<dt>Out of the view before the agent stops waiting</dt>
					<dd>never (configurable)</dd>
				</div>
				<div>
					<dt>Page status poll</dt>
					<dd>every 2 s</dd>
				</div>
				<div>
					<dt>An open decision with no activity and no waiting agent</dt>
					<dd>dropped after 2 h</dd>
				</div>
				<div>
					<dt>A settled decision</dt>
					<dd>viewable for 10 min</dd>
				</div>
				<div>
					<dt>HTTP server shutdown when idle</dt>
					<dd>30 s (configurable)</dd>
				</div>
			</dl>

			<h3>No timeout by default</h3>
			<p>
				Discussions can take a while, so a decision stays open as long as you need. That doesn’t keep
				the agent stuck: each call waits at most 45 seconds, then the agent calls again by itself.
				<kbd>Esc</kbd> while the agent waits stops the wait, not the decision: the view keeps working, and
				when you say “continue” the agent picks up what happened there. A view left open with no activity and
				no waiting agent is dropped after 2 hours; <strong>Stop task</strong> or <code>REASONBOARD_TIMEOUT_MS</code> close it sooner.
			</p>
		</div>
	{/if}
</GuideSection>

<style>
	.table-wrap {
		max-width: 48rem;
		border: 1px solid var(--color-line);
		border-radius: var(--radius-m);
		overflow-x: auto;
	}

	.config-table {
		width: 100%;
		min-width: 42rem;
		border-collapse: collapse;
		font-size: var(--text-s);
	}

	.config-table th,
	.config-table td {
		padding: 0.55rem 0.7rem;
		border-top: 1px solid var(--color-line);
		text-align: left;
		vertical-align: top;
	}

	.config-table thead th {
		border-top: 0;
		background: var(--color-surface-soft);
		color: var(--color-ink);
		font-size: var(--text-xs);
		font-weight: 600;
	}

	.config-table td {
		color: var(--color-muted);
	}

	.config-table td:first-child {
		color: var(--color-ink);
		white-space: nowrap;
	}

	.config-table code {
		font-size: 0.86em;
	}
</style>
