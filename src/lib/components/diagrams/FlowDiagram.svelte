<script>
	import { onMount, onDestroy, tick } from 'svelte';
	import { SvelteFlow, Background, Controls } from '@xyflow/svelte';
	import '@xyflow/svelte/dist/style.css';
	import { Maximize2, X } from '@lucide/svelte';
	import FlowNode from './FlowNode.svelte';

	let {
		nodes = [],
		edges = [],
		height = 480,
		caption = '',
		minZoom = 0.4,
		maxZoom = 1.8,
		fitPadding = 0.14
	} = $props();

	const nodeTypes = { herrscher: FlowNode };

	// shallow-clone so the fullscreen instance can pan/zoom without
	// disturbing the inline one (they keep independent viewports)
	const clone = (arr) =>
		arr.map((o) => ({
			...o,
			position: o.position ? { ...o.position } : undefined,
			data: { ...o.data }
		}));

	let mounted = $state(false);
	let open = $state(false);
	let modalEl = $state(null);
	let trigger = null;
	onMount(() => (mounted = true));

	// Never leave the page scroll-locked if the component unmounts while open
	// (e.g. client-side navigation from a link inside the doc).
	onDestroy(() => {
		document.body.style.overflow = '';
	});

	async function expand() {
		trigger = document.activeElement;
		open = true;
		document.body.style.overflow = 'hidden';
		await tick();
		modalEl?.focus();
	}
	function close() {
		open = false;
		document.body.style.overflow = '';
		trigger?.focus?.();
	}
	function onKey(e) {
		if (e.key === 'Escape') close();
	}
</script>

<svelte:window on:keydown={open ? onKey : undefined} />

<figure class="dgm-band">
	<div class="dgm-stage" style="height:{height}px">
		{#if mounted}
			<SvelteFlow
				{nodes}
				{edges}
				{nodeTypes}
				fitView
				fitViewOptions={{ padding: fitPadding }}
				{minZoom}
				{maxZoom}
				nodesDraggable={false}
				nodesConnectable={false}
				elementsSelectable={false}
				zoomOnScroll={false}
				zoomOnDoubleClick={false}
				preventScrolling={false}
				panOnDrag={true}
				proOptions={{ hideAttribution: true }}
			>
				<Background gap={26} lineWidth={0.4} bgColor="transparent" patternColor="var(--border)" />
			</SvelteFlow>
			<button class="dgm-expand" onclick={expand} aria-label="Agrandir le schéma" title="Agrandir">
				<Maximize2 size={16} strokeWidth={2} />
			</button>
		{:else}
			<div class="dgm-skeleton" aria-hidden="true"></div>
		{/if}
	</div>
	{#if caption}<figcaption>{caption}</figcaption>{/if}
</figure>

{#if open}
	<div class="dgm-overlay" role="dialog" aria-modal="true" aria-label="Schéma agrandi">
		<button class="dgm-backdrop" aria-label="Fermer" onclick={close}></button>
		<div class="dgm-modal" bind:this={modalEl} tabindex="-1">
			<SvelteFlow
				nodes={clone(nodes)}
				edges={clone(edges)}
				{nodeTypes}
				fitView
				fitViewOptions={{ padding: 0.12 }}
				minZoom={0.2}
				maxZoom={3}
				nodesDraggable={false}
				nodesConnectable={false}
				elementsSelectable={false}
				zoomOnScroll={true}
				zoomOnDoubleClick={true}
				panOnDrag={true}
				proOptions={{ hideAttribution: true }}
			>
				<Background gap={30} lineWidth={0.5} bgColor="transparent" patternColor="var(--border)" />
				<Controls showLock={false} position="bottom-right" />
			</SvelteFlow>
			<button class="dgm-close" onclick={close} aria-label="Fermer">
				<X size={20} strokeWidth={2} />
			</button>
		</div>
	</div>
{/if}

<style>
	.dgm-band {
		width: calc(100% + 5rem);
		margin: 2.4em -2.5rem;
		padding: clamp(1rem, 3vw, 2rem) clamp(0.5rem, 2vw, 1.6rem) 0.6rem;
		position: relative;
		background:
			radial-gradient(
				120% 140% at 50% 0%,
				color-mix(in srgb, var(--cy-400) 9%, transparent),
				transparent 60%
			),
			radial-gradient(
				120% 140% at 50% 100%,
				color-mix(in srgb, var(--vi-400) 9%, transparent),
				transparent 60%
			),
			var(--surface);
		border-block: 1px solid var(--border);
	}
	.dgm-band::before,
	.dgm-band::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		height: 1px;
		background: var(--brand-gradient);
		opacity: 0.55;
	}
	.dgm-band::before {
		top: 0;
	}
	.dgm-band::after {
		bottom: 0;
	}
	.dgm-stage {
		width: 100%;
		position: relative;
	}
	.dgm-skeleton {
		height: 100%;
		border-radius: var(--radius);
		background: linear-gradient(100deg, var(--surface), var(--surface-2), var(--surface));
		background-size: 200% 100%;
		animation: shimmer 1.6s linear infinite;
	}
	@keyframes shimmer {
		to {
			background-position: -200% 0;
		}
	}
	figcaption {
		text-align: center;
		font-family: var(--font-label);
		font-size: 0.68rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--text-muted);
		padding: 0.5rem 0 0.2rem;
	}

	.dgm-expand {
		position: absolute;
		top: 0.6rem;
		right: 0.6rem;
		z-index: 5;
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border-radius: 9px;
		border: 1px solid var(--border);
		background: color-mix(in srgb, var(--surface-2) 80%, transparent);
		backdrop-filter: blur(6px);
		color: var(--text-soft);
		cursor: pointer;
		transition:
			color 0.15s,
			border-color 0.15s,
			box-shadow 0.15s;
	}
	.dgm-expand:hover {
		color: var(--cy-400);
		border-color: color-mix(in srgb, var(--cy-400) 55%, var(--border));
		box-shadow: 0 0 14px color-mix(in srgb, var(--cy-400) 30%, transparent);
	}

	/* fullscreen */
	.dgm-overlay {
		position: fixed;
		inset: 0;
		z-index: 200;
		display: grid;
		place-items: center;
		padding: clamp(0.5rem, 3vw, 2.5rem);
	}
	.dgm-backdrop {
		position: absolute;
		inset: 0;
		border: 0;
		cursor: zoom-out;
		background: color-mix(in srgb, var(--bg, #070512) 82%, transparent);
		backdrop-filter: blur(10px);
	}
	.dgm-modal {
		position: relative;
		width: min(1400px, 96vw);
		height: min(900px, 90vh);
		border-radius: var(--radius);
		border: 1px solid var(--border);
		overflow: hidden;
		background:
			radial-gradient(
				100% 120% at 50% 0%,
				color-mix(in srgb, var(--cy-400) 8%, transparent),
				transparent 55%
			),
			radial-gradient(
				100% 120% at 50% 100%,
				color-mix(in srgb, var(--vi-400) 8%, transparent),
				transparent 55%
			),
			var(--surface);
		box-shadow: 0 40px 120px -30px color-mix(in srgb, var(--vi-400) 55%, transparent);
	}
	.dgm-close {
		position: absolute;
		top: 0.8rem;
		right: 0.8rem;
		z-index: 5;
		display: grid;
		place-items: center;
		width: 2.4rem;
		height: 2.4rem;
		border-radius: 10px;
		border: 1px solid var(--border);
		background: var(--surface-2);
		color: var(--text-soft);
		cursor: pointer;
		transition:
			color 0.15s,
			border-color 0.15s;
	}
	.dgm-close:hover {
		color: var(--pink-400);
		border-color: color-mix(in srgb, var(--pink-400) 55%, var(--border));
	}

	/* Svelte Flow surface — transparent, DA-tuned */
	:global(.dgm-stage .svelte-flow),
	:global(.dgm-modal .svelte-flow) {
		background: transparent;
		--xy-edge-label-background-color-default: var(--surface);
	}
	:global(.dgm-stage .svelte-flow__edge-path),
	:global(.dgm-modal .svelte-flow__edge-path) {
		filter: drop-shadow(0 0 5px color-mix(in srgb, var(--vi-400) 30%, transparent));
	}
	:global(.dgm-modal .svelte-flow__controls) {
		box-shadow: var(--shadow-sm);
	}
	:global(.dgm-modal .svelte-flow__controls-button) {
		background: var(--surface-2);
		border-bottom: 1px solid var(--border);
		color: var(--text-soft);
	}
	:global(.dgm-modal .svelte-flow__controls-button:hover) {
		background: var(--surface);
	}
	:global(.dgm-modal .svelte-flow__controls-button svg) {
		fill: currentColor;
	}

	@media (max-width: 1100px) {
		.dgm-band {
			width: auto;
			margin-left: -2.5rem;
			margin-right: calc(50% - 50vw);
		}
	}
	@media (max-width: 900px) {
		.dgm-band {
			width: 100vw;
			margin-left: calc(50% - 50vw);
			margin-right: calc(50% - 50vw);
		}
	}
</style>
