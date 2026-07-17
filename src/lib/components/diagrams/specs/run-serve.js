import {
	Play,
	Settings,
	HeartPulse,
	Link2,
	Radio,
	Send,
	ListChecks,
	Rocket,
	Baby
} from '@lucide/svelte';
import { CY, VI, PINK, node, edge } from '../kit.js';

const COPY = {
	fr: {
		start: ['herrscher serve', null],
		init: ['init', 'state.json · allowlist · superviseur · hub'],
		health: ['/health', 'ping (30s) · status embed (60s)'],
		bind: ['bind gateways', 'BindSessionControl(hub)'],
		live: ['sessions live', 'socket de contrôle + RunSession'],
		dispatch: ['hub.Dispatch(argv)', 'sérialisé · réconcilie le live set'],
		cmds: ['commandes', 'session · set · service'],
		sup: ['supervisor.Start', null],
		child: ['spawn enfant', 'herrscher bridge -c … (worktree)'],
		argv: 'argv neutre',
		create: 'session create',
		exits: 'sort → restart backoff+jitter',
		caption: 'herrscher serve — le mode hub · agrandir pour explorer'
	},
	en: {
		start: ['herrscher serve', null],
		init: ['init', 'state.json · allowlist · supervisor · hub'],
		health: ['/health', 'ping (30s) · status embed (60s)'],
		bind: ['bind gateways', 'BindSessionControl(hub)'],
		live: ['sessions live', 'control socket + RunSession'],
		dispatch: ['hub.Dispatch(argv)', 'serialized · reconciles live set'],
		cmds: ['commands', 'session · set · service'],
		sup: ['supervisor.Start', null],
		child: ['spawn child', 'herrscher bridge -c … (worktree)'],
		argv: 'neutral argv',
		create: 'session create',
		exits: 'exits → restart backoff+jitter',
		caption: 'herrscher serve — the hub mode · expand to explore'
	}
};

export default function runServe(lang) {
	const t = COPY[lang] ?? COPY.fr;
	const nodes = [
		node('start', 250, 0, { kind: 'start', icon: Play, c: CY, title: t.start[0] }),
		node('init', 230, 110, {
			kind: 'host',
			icon: Settings,
			c: CY,
			title: t.init[0],
			sub: t.init[1]
		}),
		node('health', -40, 240, { icon: HeartPulse, c: PINK, title: t.health[0], sub: t.health[1] }),
		node('bind', 190, 240, { icon: Link2, c: CY, title: t.bind[0], sub: t.bind[1] }),
		node('live', 420, 240, { icon: Radio, c: VI, title: t.live[0], sub: t.live[1] }),
		node('dispatch', 170, 380, { icon: Send, c: CY, title: t.dispatch[0], sub: t.dispatch[1] }),
		node('cmds', 170, 510, { icon: ListChecks, c: VI, title: t.cmds[0], sub: t.cmds[1] }),
		node('sup', 170, 640, { icon: Rocket, c: PINK, title: t.sup[0] }),
		node('child', 150, 750, { icon: Baby, c: CY, title: t.child[0], sub: t.child[1] })
	];
	const edges = [
		edge('s-i', 'start', 'init', '', CY, { dashed: true }),
		edge('i-h', 'init', 'health', '', PINK),
		edge('i-b', 'init', 'bind', '', CY),
		edge('i-l', 'init', 'live', '', VI),
		edge('b-d', 'bind', 'dispatch', t.argv, CY),
		edge('d-c', 'dispatch', 'cmds', '', CY),
		edge('c-s', 'cmds', 'sup', t.create, PINK),
		edge('s-ch', 'sup', 'child', '', PINK),
		edge('ch-ch', 'child', 'child', t.exits, VI, { dashed: true })
	];
	return { nodes, edges, height: 620, caption: t.caption };
}
