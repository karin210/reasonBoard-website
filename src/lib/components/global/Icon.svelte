<script lang="ts">
	let { name, size = 20 }: { name: string; size?: number } = $props();
</script>

<svg
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="1.8"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
	focusable="false"
>
	{#if name === 'arrow-right'}
		<path d="M5 12h14M13 6l6 6-6 6" />
	{:else if name === 'arrow-up'}
		<path d="M12 19V5M6 11l6-6 6 6" />
	{:else if name === 'arrow-up-right'}
		<path d="M7 17 17 7M9 7h8v8" />
	{:else if name === 'check'}
		<path d="m5 12 5 5 9-10" />
	{:else if name === 'shield'}
		<path d="M12 3 5 6v5c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" />
		<path d="m9 12 2 2 4-4" />
	{:else if name === 'lock'}
		<rect x="5" y="11" width="14" height="9" rx="2" />
		<path d="M8 11V8a4 4 0 0 1 8 0v3" />
	{:else if name === 'cursor'}
		<path d="m5 3 14 8-6 1.5L10 19 5 3Z" />
	{:else if name === 'copy'}
		<rect x="9" y="9" width="11" height="11" rx="2" />
		<path d="M15 5H6a2 2 0 0 0-2 2v9" />
	{:else if name === 'cards'}
		<rect x="3" y="5" width="7" height="14" rx="1.5" />
		<rect x="14" y="5" width="7" height="14" rx="1.5" />
	{:else if name === 'scale'}
		<path d="M12 4v16M7 20h10M5 8h14M8 8l-3 6a3 3 0 0 0 6 0L8 8Zm8 0-3 6a3 3 0 0 0 6 0l-3-6Z" />
	{:else if name === 'graph'}
		<circle cx="5" cy="6" r="2" />
		<circle cx="19" cy="6" r="2" />
		<circle cx="12" cy="18" r="2" />
		<path d="M7 6h10M6 8l5 8M18 8l-5 8" />
	{:else if name === 'chat'}
		<path d="M21 12a8 8 0 0 1-8 8H6l-3 3V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8Z" />
		<path d="M8 11h8M8 15h5" />
	{:else if name === 'layers'}
		<path d="m12 3 9 5-9 5-9-5 9-5Z" />
		<path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
	{:else if name === 'terminal'}
		<rect x="3" y="4" width="18" height="16" rx="2" />
		<path d="m7 9 3 3-3 3M13 15h4" />
	{:else if name === 'stop'}
		<rect x="6" y="6" width="12" height="12" rx="2" />
	{:else if name === 'spark'}
		<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
	{:else if name === 'bolt'}
		<path d="m13 2-8 12h6l-1 8 9-13h-6l0-7Z" />
	{:else if name === 'menu'}
		<path d="M4 7h16M4 12h16M4 17h16" />
	{:else if name === 'close'}
		<path d="m6 6 12 12M18 6 6 18" />
	{:else if name === 'plus'}
		<path d="M12 5v14M5 12h14" />
	{:else if name === 'info'}
		<circle cx="12" cy="12" r="9" />
		<path d="M12 11v5M12 8h.01" />
	{:else if name === 'pointer'}
		<circle cx="12" cy="12" r="4" />
		<path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
	{:else if name === 'send'}
		<path d="m4 4 16 8-16 8 3-8-3-8Z" />
		<path d="M7 12h13" />
	{:else if name === 'file'}
		<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Z" />
		<path d="M14 3v6h6" />
	{:else if name === 'external'}
		<path d="M14 4h6v6M20 4l-9 9" />
		<path d="M20 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h4" />
	{:else if name === 'question'}
		<circle cx="12" cy="12" r="9" />
		<path d="M9.5 9a2.5 2.5 0 1 1 4 2c-.8.6-1.5 1-1.5 2M12 17h.01" />
	{/if}
</svg>
