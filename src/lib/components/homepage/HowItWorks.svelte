<script lang="ts">
	import SectionHead from '#lib/components/global/SectionHead.svelte';
	import { steps } from '#lib/data/how-it-works';
	import { i18n } from '#lib/i18n';
	import UseCase from './UseCase.svelte';

	let route: HTMLDivElement | undefined = $state();
	let drawState = $state<'idle' | 'waiting' | 'drawn'>('idle');

	// The chosen route draws itself once, when it first scrolls into view.
	$effect(() => {
		if (!route || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					drawState = 'drawn';
					observer.disconnect();
				} else {
					drawState = 'waiting';
				}
			},
			{ threshold: 0.6 }
		);

		observer.observe(route);
		return () => observer.disconnect();
	});
</script>

<section id="how-it-works" class="section">
	<div class="container">
		<SectionHead
			title={i18n.messages.howItWorks.title} lede={i18n.messages.howItWorks.lede}
		/>

		<div class="route" bind:this={route} data-state={drawState}>
			<svg class="route-map" viewBox="0 0 1000 200" aria-hidden="true" focusable="false">
				<g class="route-lines">
					<path d="M24 100H250" />
					<path d="M274 100H500" />
					<path d="M274 100H352Q362 100 369 107L425 163Q432 170 442 170H500" />
				</g>
				<g class="route-nodes">
					<circle cx="12" cy="100" r="9" />
					<circle cx="512" cy="100" r="9" />
					<circle cx="512" cy="170" r="9" />
				</g>
				<g class="route-chosen">
					<path
						pathLength="1"
						d="M274 100H352Q362 100 369 93L425 37Q432 30 442 30H500M524 30H602Q612 30 619 37L675 93Q682 100 692 100H750M774 100H1000"
					/>
					<circle cx="262" cy="100" r="9" />
					<circle cx="512" cy="30" r="9" />
					<circle cx="762" cy="100" r="9" />
				</g>
			</svg>

			<ol class="steps">
				{#each steps[i18n.locale] as step (step.title)}
					<li>
						<h3>{step.title}</h3>
						<p>{step.body}</p>
					</li>
				{/each}
			</ol>
		</div>

		<UseCase />
	</div>
</section>

<style>
	.route-map {
		display: none;
	}

	.route-lines,
	.route-nodes,
	.route-chosen {
		fill: none;
		stroke-width: 5;
		stroke-linejoin: round;
	}

	.route-lines,
	.route-nodes {
		stroke: var(--color-line-strong);
	}

	.route-chosen {
		stroke: var(--color-primary);
	}

	.steps {
		display: grid;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.steps li {
		position: relative;
		padding: 0 0 var(--space-l) 2.5rem;
	}

	/* Small screens: the same route, drawn as a vertical line with a node per step. */
	.steps li::before {
		content: '';
		position: absolute;
		top: 0.2rem;
		left: 0;
		width: 1.1rem;
		height: 1.1rem;
		border: 4px solid var(--color-line-strong);
		border-radius: 50%;
	}

	.steps li:not(:last-child)::after {
		content: '';
		position: absolute;
		top: 1.3rem;
		bottom: -0.2rem;
		left: calc(0.55rem - 2px);
		width: 4px;
		background: var(--color-line-strong);
	}

	.steps li:nth-child(n + 2)::before {
		border-color: var(--color-primary);
	}

	.steps li:nth-child(n + 2)::after {
		background: var(--color-primary);
	}

	.steps li:last-child {
		padding-bottom: 0;
	}

	.steps h3 {
		font-size: var(--text-l);
	}

	.steps p {
		margin-top: 0.45rem;
		max-width: 46ch;
		color: var(--color-muted);
		font-size: var(--text-s);
	}

	@media (min-width: 60rem) {
		.route-map {
			display: block;
			width: 100%;
			height: auto;
			margin-bottom: var(--space-m);
		}

		.steps {
			grid-template-columns: repeat(4, 1fr);
		}

		.steps li {
			padding: 0 var(--space-m) 0 0;
		}

		.steps li::before,
		.steps li:not(:last-child)::after {
			content: none;
		}

		.route[data-state='waiting'] .route-chosen path {
			stroke-dasharray: 1;
			stroke-dashoffset: 1;
		}

		.route[data-state='drawn'] .route-chosen path {
			stroke-dasharray: 1;
			animation: draw-route 1.4s cubic-bezier(0.3, 0, 0.2, 1) both;
		}
	}

	@keyframes draw-route {
		from {
			stroke-dashoffset: 1;
		}

		to {
			stroke-dashoffset: 0;
		}
	}
</style>
