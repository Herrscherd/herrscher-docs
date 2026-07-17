<script>
	import { onMount } from 'svelte';
	import { SvelteFlow, Background, Controls, MarkerType } from '@xyflow/svelte';
	import '@xyflow/svelte/dist/style.css';
	import FlowNode from './FlowNode.svelte';
	import {
		Boxes,
		MessageSquare,
		BrainCircuit,
		Database,
		Network,
		CircleDot,
		ScrollText
	} from '@lucide/svelte';

	let { lang = 'fr' } = $props();

	const CY = 'var(--cy-400)';
	const VI = 'var(--vi-400)';
	const PINK = 'var(--pink-400)';

	// language-specific copy
	const COPY = {
		fr: {
			host: ['herrscher', 'la seule main()'],
			gw: ['Gateway', 'herrscher-discord-gateway'],
			be: ['Backend', 'herrscher-claude-backend'],
			mem: ['Memory', 'herrscher-obsidian-memory'],
			orch: ['Orchestrator', 'herrscher-orchestrator'],
			core: ['core', 'le domaine agnostique'],
			contracts: ['contracts', 'ports + types neutres'],
			impl: 'implémente',
			consume: 'consomme',
			wire: 'câble',
			build: 'compile-in',
			hint: 'glissez pour naviguer · molette = page'
		},
		en: {
			host: ['herrscher', 'the only main()'],
			gw: ['Gateway', 'herrscher-discord-gateway'],
			be: ['Backend', 'herrscher-claude-backend'],
			mem: ['Memory', 'herrscher-obsidian-memory'],
			orch: ['Orchestrator', 'herrscher-orchestrator'],
			core: ['core', 'the agnostic domain'],
			contracts: ['contracts', 'ports + neutral types'],
			impl: 'implements',
			consume: 'consumes',
			wire: 'wires',
			build: 'compile-in',
			hint: 'drag to pan · wheel scrolls the page'
		}
	};
	const t = COPY[lang] ?? COPY.fr;

	const nodeTypes = { herrscher: FlowNode };

	const nodes = [
		{ id: 'host', type: 'herrscher', position: { x: 340, y: 0 }, data: { kind: 'host', icon: Boxes, c: CY, title: t.host[0], sub: t.host[1] }, draggable: false },
		{ id: 'gw', type: 'herrscher', position: { x: 20, y: 165 }, data: { icon: MessageSquare, c: CY, title: t.gw[0], sub: t.gw[1] }, draggable: false },
		{ id: 'be', type: 'herrscher', position: { x: 250, y: 165 }, data: { icon: BrainCircuit, c: VI, title: t.be[0], sub: t.be[1] }, draggable: false },
		{ id: 'mem', type: 'herrscher', position: { x: 500, y: 120 }, data: { icon: Database, c: CY, title: t.mem[0], sub: t.mem[1] }, draggable: false },
		{ id: 'orch', type: 'herrscher', position: { x: 555, y: 255 }, data: { icon: Network, c: PINK, title: t.orch[0], sub: t.orch[1] }, draggable: false },
		{ id: 'core', type: 'herrscher', position: { x: 730, y: 165 }, data: { icon: CircleDot, c: VI, title: t.core[0], sub: t.core[1] }, draggable: false },
		{ id: 'contracts', type: 'herrscher', position: { x: 330, y: 400 }, data: { kind: 'contract', icon: ScrollText, c: VI, title: t.contracts[0], sub: t.contracts[1] }, draggable: false }
	];

	const edge = (id, source, target, label, color, dashed) => ({
		id,
		source,
		target,
		label,
		type: 'default',
		animated: dashed ?? false,
		markerEnd: { type: MarkerType.ArrowClosed, color, width: 16, height: 16 },
		style: `stroke:${color};stroke-width:1.6`,
		labelStyle: `fill:var(--text-soft);font-family:var(--font-label);font-size:11px;letter-spacing:0.04em`,
		labelBgStyle: `fill:var(--surface)`,
		labelBgPadding: [6, 3],
		labelBgBorderRadius: 6
	});

	const edges = [
		edge('h-gw', 'host', 'gw', t.build, CY, true),
		edge('h-be', 'host', 'be', t.build, VI, true),
		edge('h-core', 'host', 'core', t.wire, VI, true),
		edge('gw-c', 'gw', 'contracts', t.impl, CY),
		edge('be-c', 'be', 'contracts', t.impl, VI),
		edge('mem-c', 'mem', 'contracts', t.impl, CY),
		edge('orch-c', 'orch', 'contracts', t.impl, PINK),
		edge('core-c', 'core', 'contracts', t.consume, VI)
	];

	let mounted = $state(false);
	onMount(() => (mounted = true));
</script>

<figure class="arch-band">
	<div class="arch-stage">
		{#if mounted}
			<SvelteFlow
				{nodes}
				{edges}
				{nodeTypes}
				fitView
				fitViewOptions={{ padding: 0.12 }}
				minZoom={0.5}
				maxZoom={1.6}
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
				<Controls showLock={false} position="bottom-right" />
			</SvelteFlow>
		{:else}
			<div class="arch-skeleton" aria-hidden="true"></div>
		{/if}
	</div>
	<figcaption>{t.hint}</figcaption>
</figure>

<style>
	.arch-band {
		width: calc(100% + 5rem);
		margin: 2.4em -2.5rem;
		padding: clamp(1rem, 3vw, 2rem) clamp(0.5rem, 2vw, 1.6rem) 0.6rem;
		position: relative;
		background:
			radial-gradient(120% 140% at 50% 0%, color-mix(in srgb, var(--cy-400) 9%, transparent), transparent 60%),
			radial-gradient(120% 140% at 50% 100%, color-mix(in srgb, var(--vi-400) 9%, transparent), transparent 60%),
			var(--surface);
		border-block: 1px solid var(--border);
	}
	.arch-band::before,
	.arch-band::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		height: 1px;
		background: var(--brand-gradient);
		opacity: 0.55;
	}
	.arch-band::before {
		top: 0;
	}
	.arch-band::after {
		bottom: 0;
	}
	.arch-stage {
		height: 500px;
		width: 100%;
	}
	.arch-skeleton {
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

	/* Svelte Flow surface — transparent, DA-tuned */
	:global(.arch-stage .svelte-flow) {
		background: transparent;
		--xy-edge-label-background-color-default: var(--surface);
	}
	:global(.arch-stage .svelte-flow__edge-path) {
		filter: drop-shadow(0 0 5px color-mix(in srgb, var(--vi-400) 30%, transparent));
	}
	:global(.arch-stage .svelte-flow__controls) {
		box-shadow: var(--shadow-sm);
	}
	:global(.arch-stage .svelte-flow__controls-button) {
		background: var(--surface-2);
		border-bottom: 1px solid var(--border);
		color: var(--text-soft);
	}
	:global(.arch-stage .svelte-flow__controls-button:hover) {
		background: var(--surface);
	}
	:global(.arch-stage .svelte-flow__controls-button svg) {
		fill: currentColor;
	}
	:global(.arch-stage .svelte-flow__attribution) {
		display: none;
	}

	@media (max-width: 1100px) {
		.arch-band {
			width: auto;
			margin-left: -2.5rem;
			margin-right: calc(50% - 50vw);
		}
	}
	@media (max-width: 900px) {
		.arch-band {
			width: 100vw;
			margin-left: calc(50% - 50vw);
			margin-right: calc(50% - 50vw);
		}
		.arch-stage {
			height: 420px;
		}
	}
</style>
