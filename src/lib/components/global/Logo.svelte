<script lang="ts">
	let { size = 32 }: { size?: number } = $props();
	const uid = $props.id();
</script>

<svg width={size} height={size} viewBox="38 38 436 436" aria-hidden="true" focusable="false" class="logo">
	<mask id="{uid}-holes" maskUnits="userSpaceOnUse" x="38" y="38" width="436" height="436">
		<path fill="#fff" d="M38 38h436v436H38z" />
		<circle cx="112" cy="256" r="11" /><circle cx="256" cy="113" r="11" /><circle cx="399" cy="203" r="11" /><circle cx="327" cy="256" r="11" /><circle cx="399" cy="327" r="11" /><circle cx="256" cy="399" r="11" /><circle cx="256" cy="184" r="11" /><circle cx="399" cy="113" r="11" /><circle cx="256" cy="327" r="11" /><circle cx="399" cy="399" r="11" />
	</mask>
	<g fill="none" stroke-width="13.5" stroke-linejoin="round" mask="url(#{uid}-holes)">
		<g class="logo-ink">
			<rect x="46.5" y="46.5" width="419" height="419" rx="29" />
			<path d="M112 256H160M256 113H212Q184 113 184 141V232Q184 256 160 256M256 399H212Q184 399 184 371V280Q184 256 160 256M160 256H168Q180 256 189 247L256 184M256 184L327 256M345 257L399 203M256 327L327 256M310 327H399" />
			<circle cx="112" cy="256" r="17.5" /><circle cx="256" cy="113" r="17.5" /><circle cx="399" cy="203" r="17.5" /><circle cx="327" cy="256" r="17.5" /><circle cx="399" cy="327" r="17.5" /><circle cx="256" cy="399" r="17.5" />
		</g>
		<g class="logo-path">
			<path d="M256 184H316Q331 184 342 173L399 113M256 327H318Q332 327 343 338L399 399" />
			<circle cx="256" cy="184" r="17.5" /><circle cx="399" cy="113" r="17.5" /><circle cx="256" cy="327" r="17.5" /><circle cx="399" cy="399" r="17.5" />
		</g>
	</g>
</svg>

<style>
	.logo {
		flex: none;
	}

	.logo-ink {
		stroke: var(--color-frame);
	}

	.logo-path {
		stroke: var(--color-primary);
	}
</style>
