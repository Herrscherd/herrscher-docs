// Shared palette + factories for Svelte Flow diagrams (Honkai DA).
// Colors are CSS vars so nodes stay theme-aware in dark + light.
export const CY = 'var(--cy-400)';
export const VI = 'var(--vi-400)';
export const PINK = 'var(--pink-400)';

// A styled node. `kind` picks a visual variant handled by FlowNode.svelte:
// default | host | contract | step | state | start | terminal
export function node(id, x, y, data) {
	return {
		id,
		type: 'herrscher',
		position: { x, y },
		data,
		draggable: false,
		selectable: false
	};
}

// Lay out a linear chain of numbered steps. `steps` is an array of
// { title, sub?, c? }. Returns { nodes, edges } wired head-to-tail.
// dir 'lr' (default) lays horizontally, 'tb' vertically.
export function chain(steps, opts = {}) {
	const dir = opts.dir ?? 'lr';
	const gap = opts.gap ?? (dir === 'lr' ? 250 : 150);
	const x0 = opts.x ?? 0;
	const y0 = opts.y ?? 0;
	const color = opts.color ?? CY;
	const nodes = steps.map((s, i) =>
		node(`s${i}`, dir === 'lr' ? x0 + i * gap : x0, dir === 'lr' ? y0 : y0 + i * gap, {
			badge: i + 1,
			c: s.c ?? color,
			title: s.title,
			sub: s.sub
		})
	);
	const edges = steps
		.slice(1)
		.map((s, i) =>
			edge(`e${i}`, `s${i}`, `s${i + 1}`, s.label ?? '', s.c ?? color, { dashed: s.dashed })
		);
	return { nodes, edges };
}

// A styled edge. `color` tints the stroke + arrowhead; `dashed` animates it.
export function edge(id, source, target, label, color, opts = {}) {
	return {
		id,
		source,
		target,
		label,
		type: opts.type ?? 'default',
		animated: opts.dashed ?? false,
		sourceHandle: opts.sourceHandle,
		targetHandle: opts.targetHandle,
		markerEnd: { type: 'arrowclosed', color, width: 16, height: 16 },
		style: `stroke:${color};stroke-width:${opts.width ?? 1.6}`,
		labelStyle: `fill:var(--text-soft);font-family:var(--font-label);font-size:11px;letter-spacing:0.04em`,
		labelBgStyle: `fill:var(--surface)`,
		labelBgPadding: [6, 3],
		labelBgBorderRadius: 6
	};
}
