<script lang="ts">
	import { demoDecision } from '#lib/data/demo';
	import GuideSection from './GuideSection.svelte';

	const sample = demoDecision.options[0];
</script>

<GuideSection id="decision-bar">
	<div class="guide-prose">
		<p>
			The decision bar is pinned at the bottom of every page of the decision, deep dives included. The
			choice is shared by the decision’s tabs, so you can pick on one page and confirm on another.
		</p>

		<h3>What is on the bar</h3>
		<figure class="bar-sample">
			<div class="bar-sample-body" aria-hidden="true">
				<div class="bar-sample-choice">
					<span>Your choice</span>
					<strong>{sample.name}</strong>
				</div>
				<div class="bar-sample-actions">
					<span class="bar-sample-btn is-primary">Confirm decision</span>
				</div>
			</div>
			<figcaption>An illustrative decision bar, using the example decision from the demo.</figcaption>
		</figure>
		<dl class="guide-terms">
			<div>
				<dt>Your choice</dt>
				<dd>
					The option you selected on a card, or pick one from the list here. Until then it says
					<em>Select an option</em>.
				</dd>
			</div>
			<div>
				<dt>Confirm decision</dt>
				<dd>Records your choice. It stays disabled until an option is selected.</dd>
			</div>
		</dl>
		<p>
			If none of the options fit, tell the agent so in its chat: once you confirm, it closes the view
			without recording a choice. To drop the work altogether, use
			<a href="#top-bar">Stop task</a>.
		</p>
		<p>
			You can confirm at any time, even while the agent is researching or away. Its next
			<code>continue_decision</code> or <code>wait_decision</code> then returns
			<code>decided</code> immediately. Any answers in that call are still recorded, but its
			revisions are ignored with a warning, because the decision is already closed.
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
			can close the tab and carry on in your terminal. The controls are disabled and the discussion
			stays readable. Other endings show a banner at the top:
		</p>
		<ul>
			<li>
				<strong>Task stopped</strong> — the agent was told to stop working on the task and end its
				turn.
			</li>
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
</GuideSection>

<style>
	.bar-sample {
		max-width: 48rem;
		margin: 0;
		padding: var(--space-s);
		border: 1px solid var(--color-line);
		border-radius: var(--radius-l);
		background: var(--color-surface);
		box-shadow: var(--shadow-sm);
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
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 600;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.bar-sample-choice strong {
		color: var(--color-ink);
		font-size: var(--text-s);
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
