<script lang="ts">
	import CodeBlock from '#lib/components/global/CodeBlock.svelte';
	import CopyButton from '#lib/components/global/CopyButton.svelte';
	import Icon from '#lib/components/global/Icon.svelte';
	import SectionHead from '#lib/components/global/SectionHead.svelte';
	import { site } from '#lib/data/site';

	const prompt =
		"I'm not sure whether to keep X or move to Y. Show me the options in reasonBoard.";
</script>

<section id="quick-start" class="section">
	<div class="container">
		<SectionHead
			index="04"
			eyebrow="Quick start"
			title="From install to your first decision."
			lede="Set up your coding agents with one command, then ask for a decision in any project."
		/>

		<div class="quickstart-grid">
			<div class="quickstart-steps">
				<div class="qs-step">
					<span class="qs-num">1</span>
					<div class="qs-body">
						<h3>Check the requirements</h3>
						<p>
							Node.js 20 or later, and a coding agent that supports stdio MCP servers. Your projects can be in any language.
						</p>
					</div>
				</div>

				<div class="qs-step">
					<span class="qs-num">2</span>
					<div class="qs-body">
						<h3>Set up your agents</h3>
						<div class="qs-code">
							<CodeBlock label="In your terminal" code={site.installCommand} />
						</div>
						<p class="qs-note">
							It finds your coding agents, shows what it would change and asks first. Then it
							registers reasonBoard for all your projects and allows its tools, so the agent
							doesn’t ask before every call.
						</p>
					</div>
				</div>

				<div class="qs-step">
					<span class="qs-num">3</span>
					<div class="qs-body">
						<h3>Ask for a decision</h3>
						<div class="prompt-card">
							<div class="prompt-head">
								<span class="prompt-label">Try this prompt</span>
								<CopyButton code={prompt} tone="surface" />
							</div>
							<p>{prompt}</p>
						</div>
						<p class="qs-note">
							Start a new session of your agent first. The view also opens by itself when an answer compares engineering paths.
						</p>
					</div>
				</div>
			</div>

			<aside class="quickstart-aside">
				<div class="aside-card">
					<h3>Good to know</h3>
					<ul>
						<li>
							<strong>See the changes first.</strong> <code>npx reasonboard setup --dry-run</code>
							shows what it would do and stops.
						</li>
						<li>
							<strong>No timeout by default.</strong> The agent waits as long as you need. Set
							<code>REASONBOARD_TIMEOUT_MS</code> to add a limit.
						</li>
						<li>
							<strong>Headless machine?</strong> Set <code>REASONBOARD_NO_OPEN</code>; the decision URL
							arrives in the first progress message.
						</li>
						<li>
							<strong>Check the connection.</strong> In Claude Code, <code>claude mcp list</code> should say
							<code>✔ Connected</code>.
						</li>
					</ul>
				</div>

				<div class="aside-card aside-card-quiet">
					<p class="aside-kicker">Other MCP clients</p>
					<p>
						Setup covers Claude Code, Codex, Cursor, OpenCode, Antigravity CLI, Gemini CLI, Cline CLI
						and Zed. In any other client with stdio support, such as VS Code or Windsurf, register
						<code>npx -y reasonboard</code> as the server command.
					</p>
				</div>

				<div class="aside-card aside-card-quiet">
					<p class="aside-kicker">No cloud, no account</p>
					<p>
						The page is served from <code>127.0.0.1</code>, behind a secret token per decision.
						Nothing is written to disk.
					</p>
					<p class="aside-icon"><Icon name="lock" size={18} /> Local by design</p>
				</div>
			</aside>
		</div>
	</div>
</section>

<style>
	.quickstart-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--space-xl);
		align-items: start;
	}

	.quickstart-steps {
		display: flex;
		flex-direction: column;
		gap: var(--space-l);
		min-width: 0;
	}

	.qs-step {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		gap: var(--space-s);
		min-width: 0;
	}

	.qs-body {
		min-width: 0;
	}

	.qs-num {
		display: inline-grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border: 1px solid var(--color-line-strong);
		border-radius: 50%;
		background: var(--color-surface);
		color: var(--color-primary);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 700;
	}

	.qs-body h3 {
		font-size: var(--text-l);
	}

	.qs-body p {
		margin-top: 0.3rem;
		color: var(--color-muted);
		font-size: var(--text-s);
	}

	.qs-code {
		margin-top: var(--space-s);
		min-width: 0;
	}

	.qs-body .qs-note {
		margin-top: var(--space-xs);
		color: var(--color-muted);
		font-size: var(--text-xs);
	}

	.prompt-card {
		margin-top: var(--space-s);
		padding: var(--space-s);
		border: 1px solid var(--color-line);
		border-radius: var(--radius-m);
		background: var(--color-surface-soft);
	}

	.prompt-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-s);
	}

	.prompt-label {
		color: var(--color-muted);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.prompt-card > p {
		margin-top: var(--space-xs);
		color: var(--color-ink);
		font-size: var(--text-s);
		overflow-wrap: anywhere;
	}

	.quickstart-aside {
		display: flex;
		flex-direction: column;
		gap: var(--space-s);
		min-width: 0;
	}

	.aside-card {
		min-width: 0;
		padding: var(--space-m);
		border: 1px solid var(--color-line);
		border-radius: var(--radius-l);
		background: var(--color-surface);
		box-shadow: var(--shadow-sm);
	}

	.aside-card h3 {
		font-size: var(--text-l);
	}

	.aside-card ul {
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
		margin: var(--space-s) 0 0;
		padding: 0;
		list-style: none;
	}

	.aside-card li {
		padding-top: 0.55rem;
		border-top: 1px solid var(--color-line);
		color: var(--color-muted);
		font-size: var(--text-s);
	}

	.aside-card li:first-child {
		padding-top: 0;
		border-top: 0;
	}

	.aside-card li strong {
		color: var(--color-ink);
	}

	.aside-card-quiet {
		background: var(--color-surface-soft);
		box-shadow: none;
	}

	.aside-card-quiet > p {
		color: var(--color-muted);
		font-size: var(--text-s);
	}

	.aside-kicker {
		margin-bottom: 0.35rem;
		color: var(--color-primary);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.aside-icon {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		margin-top: var(--space-s);
		color: var(--color-ink);
		font-size: var(--text-s);
		font-weight: 600;
	}

	.aside-icon :global(svg) {
		color: var(--color-primary);
	}

	@media (min-width: 60rem) {
		.quickstart-grid {
			grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.65fr);
		}

		.quickstart-aside {
			position: sticky;
			top: calc(var(--header-height) + var(--space-m));
		}
	}
</style>
