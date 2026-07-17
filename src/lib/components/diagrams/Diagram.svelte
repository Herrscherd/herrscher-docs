<script>
	import FlowDiagram from './FlowDiagram.svelte';
	import { SPECS } from './specs/index.js';

	let { name, lang = 'fr' } = $props();
	const build = SPECS[name];
	const spec = build ? build(lang) : null;
</script>

{#if spec}
	<FlowDiagram {...spec} />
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
