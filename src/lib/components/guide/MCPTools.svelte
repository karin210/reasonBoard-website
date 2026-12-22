<script lang="ts">
	import GuideSection from './GuideSection.svelte';
</script>

<GuideSection id="mcp-tools">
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
					The chosen option and how many discussion topics were held. A choice made in chat says so,
					with your reasons if you gave any.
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
</GuideSection>
