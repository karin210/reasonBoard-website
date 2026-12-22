<script lang="ts">
	import Icon from './Icon.svelte';

	let {
		code,
		tone = 'code'
	}: {
		code: string;
		tone?: 'code' | 'surface';
	} = $props();

	let copied = $state(false);
	let failed = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	const label = $derived(failed ? 'Select and copy' : copied ? 'Copied' : 'Copy');

	$effect(() => {
		return () => {
			if (timer) clearTimeout(timer);
		};
	});

	async function copy() {
		try {
			await navigator.clipboard.writeText(code);
			copied = true;
			failed = false;
		} catch {
			copied = false;
			failed = true;
		}

		if (timer) clearTimeout(timer);
		timer = setTimeout(() => {
			copied = false;
			failed = false;
		}, 2000);
	}
</script>

<button
	class="copy-btn copy-btn-{tone}"
	type="button"
	data-copied={copied ? 'true' : 'false'}
	aria-label={copied ? 'Copied to clipboard' : 'Copy to clipboard'}
	onclick={copy}
>
	<Icon name={copied ? 'check' : 'copy'} size={14} />
	<span>{label}</span>
</button>
<span class="visually-hidden" aria-live="polite">
	{copied ? 'Copied to clipboard' : failed ? 'Could not copy. Select the text and copy it manually.' : ''}
</span>
