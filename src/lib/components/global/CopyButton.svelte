<script lang="ts">
	import { i18n } from '#lib/i18n';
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

	const t = $derived(i18n.messages.copy);
	const label = $derived(failed ? t.failed : copied ? t.copied : t.copy);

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
	aria-label={copied ? t.copiedLabel : t.copyLabel}
	onclick={copy}
>
	<Icon name={copied ? 'check' : 'copy'} size={14} />
	<span>{label}</span>
</button>
<span class="visually-hidden" aria-live="polite">
	{copied ? t.copiedLabel : failed ? t.failedLabel : ''}
</span>
