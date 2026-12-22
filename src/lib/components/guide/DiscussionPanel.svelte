<script lang="ts">
	import GuideSection from './GuideSection.svelte';
</script>

<GuideSection id="discussion-panel">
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
			what you picked. You can also ask for another chart, diagram or table: it is added to the page
			you asked from.
		</p>

		<h3>Topics are tabs</h3>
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
</GuideSection>
