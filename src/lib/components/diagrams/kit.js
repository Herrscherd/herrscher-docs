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
