<script lang="ts">
	import CopyButton from './CopyButton.svelte';

	let { code, label = 'Terminal' }: { code: string; label?: string } = $props();
</script>

<div class="codeblock">
	<div class="codeblock-head">
		<span class="codeblock-label">{label}</span>
		<CopyButton {code} />
	</div>
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<pre tabindex="0"><code>{code}</code></pre>
</div>
