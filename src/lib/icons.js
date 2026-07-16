// Lucide icon map for docs navigation and page topic banners.
// Keeps the DA consistent (Lucide, never emoji). Keyed by language-neutral slug;
// section fallbacks keyed by the slug's first path segment.

import {
	Compass,
	BookOpen,
	Brain,
	Hexagon,
	ScrollText,
	CircleDot,
	Boxes,
	Route,
	SplitSquareHorizontal,
	GitBranch,
	Network,
	Bot,
	Database,
	GraduationCap,
	Antenna,
	Puzzle,
	MessageSquare,
	BrainCircuit,
	Terminal,
	PenTool,
	Blocks,
	Download,
	Rocket,
	SquareTerminal,
	Package,
	Settings,
	Server,
	LayoutGrid,
	PlugZap,
	Variable,
	Tag,
	Keyboard,
	BookMarked
} from '@lucide/svelte';

// Per-section (first path segment) icon + accent color token.
export const sectionMeta = {
	overview: { icon: Compass, jp: '全体', c: 'var(--cy-400)' },
	architecture: { icon: Boxes, jp: '構造', c: 'var(--vi-400)' },
	plugins: { icon: Blocks, jp: '接続', c: 'var(--pink-400)' },
	guide: { icon: Rocket, jp: '案内', c: 'var(--cy-400)' },
	reference: { icon: BookMarked, jp: '索引', c: 'var(--vi-400)' }
};

// Per-page icon (full slug). Falls back to the section icon.
const pageIcons = {
	'overview/introduction': BookOpen,
	'overview/mental-model': Brain,
	'architecture/hexagonal': Hexagon,
	'architecture/contracts': ScrollText,
	'architecture/core': CircleDot,
	'architecture/host': Boxes,
	'architecture/message-flow': Route,
	'architecture/run-modes': SplitSquareHorizontal,
	'architecture/session-lifecycle': GitBranch,
	'architecture/coordination': Network,
	'architecture/durable-agents': Bot,
	'architecture/memory': Database,
	'architecture/learning': GraduationCap,
	'architecture/transport': Antenna,
	'plugins/model': Puzzle,
	'plugins/gateway': MessageSquare,
	'plugins/backend': BrainCircuit,
	'plugins/memory': Database,
	'plugins/orchestrator': Network,
	'plugins/terminal': Terminal,
	'plugins/writing': PenTool,
	'guide/installation': Download,
	'guide/quickstart': Rocket,
	'guide/cli': SquareTerminal,
	'guide/managing-plugins': Package,
	'guide/configuration': Settings,
	'guide/service': Server,
	'guide/layout': LayoutGrid,
	'reference/ports': PlugZap,
	'reference/env': Variable,
	'reference/trailers': Tag,
	'reference/keybindings': Keyboard
};

export function sectionOf(slug) {
	return (slug || '').split('/')[0];
}

export function sectionMetaFor(slug) {
	return sectionMeta[sectionOf(slug)] ?? { icon: Compass, jp: '', c: 'var(--accent)' };
}

export function iconFor(slug) {
	return pageIcons[slug] ?? sectionMetaFor(slug).icon;
}
