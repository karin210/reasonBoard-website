<script lang="ts">
	import GuideSection from './GuideSection.svelte';
</script>

<GuideSection id="top-bar">
	<div class="guide-prose">
		<h3>The status pill</h3>
		<p>The pill shows the agent’s connection to the page, with a coloured dot:</p>
		<ul>
			<li>
				<strong>Agent connected · waiting for you</strong> (green): the agent is waiting on your
				decision. If a timeout is set with <code>REASONBOARD_TIMEOUT_MS</code>, a countdown follows.
			</li>
			<li>
				<strong>Agent connected · answering…</strong> or <strong>working…</strong> (blue): it is busy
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

		<h3>Linked editor: choose your editor</h3>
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

		<h3>Stop task: end the whole task</h3>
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
</GuideSection>
