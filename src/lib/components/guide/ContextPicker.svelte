<script lang="ts">
	import Icon from '#lib/components/global/Icon.svelte';
	import GuideSection from './GuideSection.svelte';
</script>

<GuideSection id="context-picker">
	<div class="guide-prose">
		<p>
			A question is often about one thing on the page: a score, a diagram node, a risk. Instead of
			describing it, use the button next to <strong>Send</strong> in the
			<a href="#discussion-panel">Discussion panel</a> (the inspector’s “select an element” icon) and
			point at it, the way the browser’s element picker works.
		</p>

		<h3>Pointing at the page</h3>
		<ul>
			<li>
				<strong>Hover</strong> — the element under the pointer is highlighted with its margin,
				border, padding and content boxes, and a label gives its tag, size and place on the page.
			</li>
			<li>
				<strong>Clicks don’t do their usual job</strong> while you point: no option gets selected,
				no link opens, the diagram doesn’t pan. Scrolling still works, and the highlight follows
				what is under the pointer.
			</li>
			<li>
				<strong>Add it</strong> with a click or <kbd>Enter</kbd>. Drag over text to add just that text
				instead. <kbd>Esc</kbd>, the pointer button again or a click back in the panel stops without
				adding anything.
			</li>
		</ul>
		<dl class="guide-terms">
			<div>
				<dt><kbd>←</kbd></dt>
				<dd>Parent element</dd>
			</div>
			<div>
				<dt><kbd>→</kbd></dt>
				<dd>Child: back down the path you came up</dd>
			</div>
			<div>
				<dt><kbd>↑</kbd> <kbd>↓</kbd></dt>
				<dd>Previous and next element</dd>
			</div>
			<div>
				<dt><kbd>Enter</kbd></dt>
				<dd>Add the highlighted element</dd>
			</div>
			<div>
				<dt><kbd>Esc</kbd></dt>
				<dd>Stop pointing without adding anything</dd>
			</div>
		</dl>

		<h3>Suggested questions</h3>
		<p>
			When you pick something, a short key such as <code>Reference: #3</code> goes at the top of your
			message right away. A note above the form says the agent is writing the two questions you’d most
			likely ask about it. When they arrive, usually a few seconds later, they appear as chips under
			<strong>Suggested questions about #3</strong>:
		</p>
		<ul>
			<li>
				<strong>A suggested question</strong> goes into the message box, below the reference. Nothing
				is sent until you press <strong>Send</strong>, so you can edit it first, or add the other one
				too.
			</li>
			<li>
				<strong>−</strong> collapses the suggestions and <strong>+</strong> shows them again. Or just
				write your own question under the reference.
			</li>
			<li><strong>×</strong> dismisses the note while the agent is still writing them.</li>
		</ul>
		<p>
			The suggestions come from the agent through the same loop as everything else, so they work
			in any client: the pick reaches it like a question
			(<code>POST /api/decisions/&lt;id&gt;/question-suggestions</code>), and it answers with
			<code>suggestedQuestions</code> in <code>continue_decision</code>, first and without
			research. They don’t count against the 12-question limit; there is a separate limit of 20
			picks per decision. If the agent is busy answering something else, the note says so and the
			suggestions follow. If it isn’t waiting on the view, the note says to write to it in the terminal.
		</p>
		<div class="guide-note">
			<Icon name="info" size={18} />
			<span>
				Only the latest pick matters: a newer one replaces it, and an answer to the old one is
				dropped.
			</span>
		</div>

		<h3>References</h3>
		<p>
			The message only holds the key, so it stays short. What the key points at travels with it: where
			the thing is in the page’s own words, then what it shows:
		</p>
		<figure class="pick-example">
			<div class="pick-example-body">
				<p>#3 [Comparison › row “Derived state ergonomics” › column “Migrate to jotai”] “5”</p>
				<p>
					#4 [State architecture › tab “Stay on zustand, split stores” › node “cartStore (store)
					[removed]”]
				</p>
				<p>
					#5 [Deep dive “Migrate to jotai” › Pipeline › CI per change › row “CI time per change
					estimate” › column “Today → with this option”] “11 min 14 min”
				</p>
			</div>
			<figcaption>
				Three references: a comparison cell, a diagram node and a deep-dive table row.
			</figcaption>
		</figure>
		<p>
			The place is built from what the agent wrote and can match: the deep dive’s option, the
			section and block titles, an option card and its headings (<em>Pros</em>, <em>Cons</em>), the
			selected tab, a table’s row and column headers, a diagram node’s name. The text is cut at 300
			characters. You can add several, and deleting a <code>Reference: #N</code> line leaves that
			reference out. Hover one to highlight what it points at on the page.
		</p>

		<h3>Limits</h3>
		<dl class="guide-terms">
			<div>
				<dt>Picks per decision</dt>
				<dd>20 suggestions requested</dd>
			</div>
			<div>
				<dt>Quoted text</dt>
				<dd>300 characters, then cut</dd>
			</div>
			<div>
				<dt>References per message</dt>
				<dd>10</dd>
			</div>
		</dl>
	</div>
</GuideSection>

<style>
	.pick-example {
		max-width: 48rem;
		margin: 0;
		border: 1px solid var(--color-line);
		border-radius: var(--radius-m);
		background: var(--color-surface-soft);
		overflow: hidden;
	}

	.pick-example-body {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
		padding: var(--space-s) var(--space-m);
		overflow-x: auto;
	}

	.pick-example-body p {
		color: var(--color-ink);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		line-height: 1.6;
		white-space: nowrap;
	}

	.pick-example figcaption {
		padding: 0.5rem var(--space-m);
		border-top: 1px solid var(--color-line);
		color: var(--color-muted);
		font-size: var(--text-xs);
	}
</style>
