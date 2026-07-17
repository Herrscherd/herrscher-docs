import { Boxes, MessageSquare, Database, Network, BrainCircuit, Radar } from '@lucide/svelte';
import { CY, VI, PINK, node, edge } from '../kit.js';

const COPY = {
	fr: {
		host: ['herrscher host', null],
		gw: ['Gateway', 'in-process (défaut)'],
		nats: ['NATS', 'discovery'],
		mem: ['memory', 'out-of-process'],
		orch: ['orchestrator', 'HERRSCHER_REMOTE'],
		be: ['backend', 'out-of-process'],
		calls: 'calls',
		discover: 'discover',
		resolve: 'resolve',
		grpc: 'gRPC calls',
		caption: 'in-process ⇄ remote — le futur transport · agrandir pour explorer'
	},
	en: {
		host: ['herrscher host', null],
		gw: ['Gateway', 'in-process (default)'],
		nats: ['NATS', 'discovery'],
		mem: ['memory', 'out-of-process'],
		orch: ['orchestrator', 'HERRSCHER_REMOTE'],
		be: ['backend', 'out-of-process'],
		calls: 'calls',
		discover: 'discover',
		resolve: 'resolve',
		grpc: 'gRPC calls',
		caption: 'in-process ⇄ remote — the future transport · expand to explore'
	}
};

export default function transport(lang) {
	const t = COPY[lang] ?? COPY.fr;
	const nodes = [
		node('host', 320, 0, { kind: 'host', icon: Boxes, c: CY, title: t.host[0] }),
		node('gw', 40, 160, { icon: MessageSquare, c: CY, title: t.gw[0], sub: t.gw[1] }),
		node('nats', 340, 160, {
			kind: 'state',
			icon: Radar,
			c: PINK,
			title: t.nats[0],
			sub: t.nats[1]
		}),
		node('mem', 160, 340, { icon: Database, c: VI, title: t.mem[0], sub: t.mem[1] }),
		node('orch', 400, 340, { icon: Network, c: VI, title: t.orch[0], sub: t.orch[1] }),
		node('be', 640, 340, { icon: BrainCircuit, c: VI, title: t.be[0], sub: t.be[1] })
	];
	const edges = [
		edge('h-gw', 'host', 'gw', t.calls, CY),
		edge('h-n', 'host', 'nats', t.discover, PINK, { dashed: true }),
		edge('n-m', 'nats', 'mem', t.resolve, PINK, { dashed: true }),
		edge('h-m', 'host', 'mem', t.grpc, VI),
		edge('h-o', 'host', 'orch', t.grpc, VI),
		edge('h-be', 'host', 'be', t.grpc, VI)
	];
	return { nodes, edges, height: 480, caption: t.caption };
}
