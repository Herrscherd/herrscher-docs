import {
	Boxes,
	MessageSquare,
	BrainCircuit,
	Database,
	Network,
	CircleDot,
	ScrollText
} from '@lucide/svelte';
import { CY, VI, PINK, node, edge } from '../kit.js';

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
		caption: 'glissez pour naviguer · agrandir pour explorer'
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
		caption: 'drag to pan · expand to explore'
	}
};

export default function arch(lang) {
	const t = COPY[lang] ?? COPY.fr;
	const nodes = [
		node('host', 340, 0, { kind: 'host', icon: Boxes, c: CY, title: t.host[0], sub: t.host[1] }),
		node('gw', 20, 165, { icon: MessageSquare, c: CY, title: t.gw[0], sub: t.gw[1] }),
		node('be', 250, 165, { icon: BrainCircuit, c: VI, title: t.be[0], sub: t.be[1] }),
		node('mem', 500, 120, { icon: Database, c: CY, title: t.mem[0], sub: t.mem[1] }),
		node('orch', 555, 255, { icon: Network, c: PINK, title: t.orch[0], sub: t.orch[1] }),
		node('core', 730, 165, { icon: CircleDot, c: VI, title: t.core[0], sub: t.core[1] }),
		node('contracts', 330, 400, {
			kind: 'contract',
			icon: ScrollText,
			c: VI,
			title: t.contracts[0],
			sub: t.contracts[1]
		})
	];
	const edges = [
		edge('h-gw', 'host', 'gw', t.build, CY, { dashed: true }),
		edge('h-be', 'host', 'be', t.build, VI, { dashed: true }),
		edge('h-core', 'host', 'core', t.wire, VI, { dashed: true }),
		edge('gw-c', 'gw', 'contracts', t.impl, CY),
		edge('be-c', 'be', 'contracts', t.impl, VI),
		edge('mem-c', 'mem', 'contracts', t.impl, CY),
		edge('orch-c', 'orch', 'contracts', t.impl, PINK),
		edge('core-c', 'core', 'contracts', t.consume, VI)
	];
	return { nodes, edges, height: 520, caption: t.caption };
}
