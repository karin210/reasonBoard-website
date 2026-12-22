<script lang="ts">
	import Icon from '#lib/components/global/Icon.svelte';
	import GuideSection from './GuideSection.svelte';
</script>

<GuideSection id="privacy-security">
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
				<code>reasonboard setup</code> and <code>reasonboard allow</code> edit your coding agents’
				settings, only when you type the command. <code>setup</code> shows the changes and asks first;
				no tool can trigger it.
			</li>
			<li>
				The rule they add names reasonBoard’s tools and nothing else. A settings file that doesn’t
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
</GuideSection>
