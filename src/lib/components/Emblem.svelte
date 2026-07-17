<script>
	// The Herrscher crest — flat, symmetric: halo + fanned wings + diamond
	// crystal core with a Void eye. Scales cleanly from favicon to hero.
	export let size = 120;
	export let wings = true;
	$: h = wings ? size * 0.6 : size;
	$: vb = wings ? '0 0 120 72' : '32 6 56 56';
</script>

<svg class="emblem" width={size} height={h} viewBox={vb} fill="none" aria-hidden="true">
	<circle cx="60" cy="30" r="21" stroke="#cfe8ff" stroke-width="1" opacity="0.45" />
	{#if wings}
		<g stroke="#5fe8ff" stroke-width="1.5" stroke-linecap="round" opacity="0.9">
			<path d="M52 30 C40 26 30 27 18 22" />
			<path d="M52 34 C41 32 32 34 21 32" />
			<path d="M52 38 C42 38 34 41 25 43" />
		</g>
		<g stroke="#b18bff" stroke-width="1.5" stroke-linecap="round" opacity="0.9">
			<path d="M68 30 C80 26 90 27 102 22" />
			<path d="M68 34 C79 32 88 34 99 32" />
			<path d="M68 38 C78 38 86 41 95 43" />
		</g>
	{/if}
	<path
		d="M60 10 L74 30 L60 50 L46 30 Z"
		fill="url(#emb-core)"
		stroke="#eafaff"
		stroke-width="1.5"
	/>
	<path d="M60 10 L60 50 M46 30 L74 30" stroke="#eafaff" stroke-width="0.8" opacity="0.5" />
	<ellipse cx="60" cy="30" rx="4.5" ry="7" fill="#0a0620" />
	<ellipse cx="60" cy="30" rx="4.5" ry="7" stroke="#8fefff" stroke-width="1.2" />
	<circle cx="60" cy="30" r="2" fill="#fff" />
	<path d="M60 3 L60 8 M57 5 L63 5" stroke="#fff" stroke-width="1.2" stroke-linecap="round" />
	<defs>
		<linearGradient id="emb-core" x1="46" y1="10" x2="74" y2="50" gradientUnits="userSpaceOnUse">
			<stop stop-color="#8fefff" />
			<stop offset="1" stop-color="#b18bff" />
		</linearGradient>
	</defs>
</svg>

<style>
	.emblem {
		filter: drop-shadow(0 0 16px rgba(150, 180, 255, 0.5));
		display: block;
	}
</style>
