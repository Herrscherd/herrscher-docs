<script>
	import { SPECS } from './specs/index.js';

	let { name, lang = 'fr' } = $props();
	const spec = $derived(SPECS[name] ? SPECS[name](lang) : null);

	// Load the flow renderer (and @xyflow/svelte) via a dynamic import so the
	// heavy graph library stays out of the shared chunk and is only fetched on
	// pages that actually draw a diagram.
	const FlowDiagram = import('./FlowDiagram.svelte').then((m) => m.default);
</script>

{#if spec}
	{#await FlowDiagram then Flow}
		<Flow {...spec} />
	{/await}
{:else}
	<p class="dgm-missing">Diagramme « {name} » introuvable.</p>
{/if}

<style>
	.dgm-missing {
		font-family: var(--font-mono);
		color: var(--pink-400);
		border: 1px dashed color-mix(in srgb, var(--pink-400) 50%, var(--border));
		border-radius: var(--radius);
		padding: 1rem;
	}
</style>
