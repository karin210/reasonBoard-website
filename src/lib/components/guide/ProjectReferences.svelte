<script lang="ts">
	import GuideSection from './GuideSection.svelte';
</script>

<GuideSection id="project-references">
	<div class="guide-cards">
		<article class="guide-card">
			<h3>Files</h3>
			<p>
				<code>app/stores/auth.ts</code> or <code>auth.ts:42</code> open in your editor, at the line
				when one is given. A partial path works when it matches exactly one file in the project.
			</p>
		</article>
		<article class="guide-card">
			<h3>Functions and types</h3>
			<p>
				<code>ensureReady()</code> or <code>RequireUid</code> open where they are
				<strong>defined</strong>. reasonBoard looks the definition up in the project’s source files.
			</p>
		</article>
		<article class="guide-card">
			<h3>Folders</h3>
			<p>
				<code>app/stores/</code> copies its path to the clipboard when clicked. Opening a folder in
				an editor would start a new workspace window instead.
			</p>
		</article>
	</div>

	<div class="guide-prose refs-prose">
		<p>
			Linked references appear in the accent colour with an underline. Library methods, routes and
			anything reasonBoard cannot find in the project stay plain text, so a link always means a real
			target. Only files that exist in the project tree become links — the page never builds an
			editor link from agent text outside your project.
		</p>
		<p>
			The first time you open one, your browser asks whether to open your editor. Tick
			<strong>always allow</strong> to skip that prompt afterwards. To change the editor, use the
			<strong>Linked editor</strong> picker in the <a href="#top-bar">top bar</a>; the choice reaches every
			open reasonBoard tab.
		</p>
	</div>
</GuideSection>

<style>
	.refs-prose {
		margin-top: var(--space-m);
	}
</style>
