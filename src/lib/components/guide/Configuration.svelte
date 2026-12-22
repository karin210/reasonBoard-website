<script lang="ts">
	import CodeBlock from '#lib/components/global/CodeBlock.svelte';
	import { site } from '#lib/data/site';
	import GuideSection from './GuideSection.svelte';
</script>

<GuideSection id="configuration">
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
			would change and asks once. Then, for each one, it registers reasonBoard for all your projects
			and allows its tools. Start a new session in each agent afterwards. It covers Claude Code,
			Codex, Cursor, OpenCode, Antigravity CLI, Gemini CLI, Cline CLI and Zed.
		</p>
		<ul>
			<li><code>setup codex zed</code> sets up only the agents you name.</li>
			<li><code>--dry-run</code> shows the changes and stops.</li>
			<li><code>--yes</code> doesn’t ask, for scripts.</li>
			<li><code>--no-allow</code> only registers: the agents keep asking before each tool.</li>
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
			Check it with <code>claude mcp list</code> (it should say <code>✔ Connected</code>), and remove
			it with <code>claude mcp remove --scope user reasonboard</code>.
		</p>

		<h3>Allow the tools once</h3>
		<p>
			Many clients ask before each MCP tool call, and the agent calls <code>wait_decision</code> again
			every 45 seconds while you read. The prompt appears in the client, not in the view, so the agent
			looks stuck until you approve it. <code>setup</code> takes care of this; if you registered
			reasonBoard by hand, run:
		</p>
		<CodeBlock label="In your terminal" code="npx reasonboard allow" />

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
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 600;
		letter-spacing: 0.05em;
		text-transform: uppercase;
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
