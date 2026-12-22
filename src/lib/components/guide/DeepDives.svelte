<script lang="ts">
	import GuideSection from './GuideSection.svelte';
</script>

<GuideSection id="deep-dives">
	<div class="guide-prose">
		<p>
			Every option card has a <strong>Dive into →</strong> link. It opens that option in its own
			browser tab, where the agent breaks down what going with the option would mean for
			<em>this</em> project, mostly as charts and diagrams.
		</p>

		<h3>How it works</h3>
		<ol class="guide-steps">
			<li>
				<strong>Dive into</strong> opens, or brings back, the option’s tab. Each option has one
				named tab, so clicking again doesn’t open a duplicate.
			</li>
			<li>
				The page asks the agent for the deep dive. The request reaches the agent like a question in
				the discussion: immediately if it’s waiting, or queued if it’s busy.
			</li>
			<li>
				While the agent reads the code, the page shows <em>The agent is preparing this deep
				dive</em>. The card on the decision page shows <em>Preparing deep dive…</em>, then
				<em>Deep dive ready</em>.
			</li>
			<li>
				The agent sends a structured <code>deepDives</code> entry through
				<code>continue_decision</code>, in parts: the first section as soon as it’s ready, then the
				rest. The page draws each part as it arrives.
			</li>
		</ol>
		<p>
			Deep dives are generated <strong>on demand</strong>: the agent only does the work for options
			you open. Expect a minute or two per option.
		</p>

		<h3>What the page shows</h3>
		<p>
			The page is <strong>composed by the agent for this option</strong>. It picks the blocks that
			explain the option best and puts the most important first: a library adoption might lead with
			a dependency graph and code; a monorepo with the repository tree and the CI pipeline; a
			database change with the data model. Two options of the same decision can get different
			pages: staying put might be a short page about risks, the migration a long one with files, a
			timeline and a runbook.
		</p>
		<ul>
			<li>
				<strong>The header</strong> is always the same: the option, the decision,
				effort/risk/reversibility, weighted fit and the <strong>main benefits</strong> as chips.
			</li>
			<li>
				<strong>Sections</strong> follow in the agent’s order, with a sticky index at the top. The
				first section leads the page. Blocks that share a section are shown side by side on wide
				screens.
			</li>
			<li>
				<strong>Any section can be saved as an image</strong>: <strong>Copy as image</strong> and
				<strong>Download PNG</strong> sit next to its title, and next to each block of a section
				with several. See <a href="#guide-extra-h">Save any section as an image</a>.
			</li>
		</ul>

		<h3>Block kinds</h3>
		<p>
			Blocks are named after the shape of what they show, so the same set covers any area. A page
			picks from 16 kinds:
		</p>
		<dl class="guide-terms">
			<div>
				<dt>Impact</dt>
				<dd>
					Diverging bars from −2 (much worse) to +2 (much better) per dimension, with one line
					each.
				</dd>
			</div>
			<div>
				<dt>Metrics</dt>
				<dd>Numbers today vs with this option as paired bars, and the change in green or red.</dd>
			</div>
			<div>
				<dt>Chart</dt>
				<dd>Grouped bars for up to 3 series.</dd>
			</div>
			<div>
				<dt>Graph</dt>
				<dd>
					Boxes and arrows, with added, modified and removed nodes and connections highlighted.
				</dd>
			</div>
			<div>
				<dt>Tree</dt>
				<dd>A hierarchy (repository, modules, resources) with changed entries marked.</dd>
			</div>
			<div>
				<dt>Sequence</dt>
				<dd>Participants as columns and messages top to bottom, with changes marked.</dd>
			</div>
			<div>
				<dt>Entities</dt>
				<dd>A card per entity with its fields, and the relations between them.</dd>
			</div>
			<div>
				<dt>Table</dt>
				<dd>A plain table.</dd>
			</div>
			<div>
				<dt>Timeline</dt>
				<dd>
					Implementation phases in order, with an optional note each. No durations or dates.
				</dd>
			</div>
			<div>
				<dt>Risks</dt>
				<dd>A likelihood × impact matrix with numbered risks, and the list with mitigations.</dd>
			</div>
			<div>
				<dt>Files</dt>
				<dd>Today’s project tree next to the one with this option; see the next heading.</dd>
			</div>
			<div>
				<dt>Code</dt>
				<dd>
					An illustrative snippet, optionally <em>Today</em> and <em>With this option</em> side
					by side.
				</dd>
			</div>
			<div>
				<dt>Wireframes</dt>
				<dd>
					Only when the option changes what users see or do: 1–3 example screens,
					<em>Today</em> → <em>With this option</em>, with added, modified and removed blocks
					marked.
				</dd>
			</div>
			<div>
				<dt>Steps</dt>
				<dd>
					One tab per flow (a user journey, a runbook, a release procedure), its steps in order
					with changes marked.
				</dd>
			</div>
			<div>
				<dt>Areas</dt>
				<dd>
					Which parts of the codebase change, as small/medium/large bars with file counts.
				</dd>
			</div>
			<div>
				<dt>Text</dt>
				<dd>A short note, highlighted when it’s a warning.</dd>
			</div>
		</dl>

		<h3>The files block</h3>
		<p>
			The project tree <strong>today</strong> and <strong>with this option</strong>, side by side,
			with up to <strong>4</strong> of the main touched files colour-coded: moved, moved and edited,
			new, edited, removed, with counts. Projects over 300 files show only the files that change.
		</p>
		<p>
			Click a highlighted file to see it next to today’s code, read from disk so it’s real.
			<strong>Main changes</strong> (the default) shows each change with 3 lines of context, its
			label, its real line numbers, and the skipped lines in between. <strong>Whole file</strong>
			shows the complete file, rebuilt by applying the agent’s changes to today’s file; new files
			show their main part. Changed lines get a light tint that you can turn off.
		</p>
		<p>
			For edited files the agent sends only the changed line ranges, never whole files, and the page
			puts them into today’s file read from disk. That is less for the agent to write, so deep
			dives come back sooner; unchanged lines are always real code, not the agent’s rewrite of
			them; and you still get the whole file when you want it. If the agent’s line numbers don’t fit
			the current file, the page says so and shows its changes on their own instead of drawing them
			in the wrong place.
		</p>
		<p>
			Hover a file in the tree for an <strong>↗</strong> link that opens it in your editor. On a
			code pane, <strong>↗ Open</strong> opens today’s file at the change being shown. References
			elsewhere on the page work as on the decision page; see
			<a href="#project-references">Project references</a>.
		</p>

		<h3>Asking about it and deciding from it</h3>
		<p>
			The <a href="#discussion-panel">Discussion</a> panel is on deep-dive pages too, with the same
			topics as the decision page. The <a href="#context-picker">context picker</a> works here as
			well: a pick on a deep dive starts with the option, then the section and block. Ask for another
			chart, diagram or table and the agent adds it to the end of the page, with a
			<strong>New</strong> tag.
		</p>
		<p>
			The <a href="#decision-bar">decision bar</a> is the same as on the decision page, so you can
			confirm from here. <strong>Choose this option</strong>, under the badges, picks the option this
			deep dive is about, and the choice follows you between tabs.
		</p>

		<h3>Lifecycle</h3>
		<ul>
			<li>
				A deep dive stays readable after the decision closes. A banner says what happened and
				<strong>Choose this option</strong> is disabled.
			</li>
			<li>
				If the agent updates the option during the discussion after the deep dive was prepared, the
				page warns that some details may be out of date.
			</li>
			<li>If the agent session ends, the page notices within a few seconds.</li>
		</ul>
	</div>
</GuideSection>
