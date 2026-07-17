import { User, MessageSquare, Boxes, BrainCircuit, CornerUpLeft } from '@lucide/svelte';
import { CY, VI, PINK, node, edge } from '../kit.js';

const COPY = {
	fr: {
		u: ['Humain', null],
		ch: ['Canal', 'Discord / terminal'],
		route: ['Herrscher', 'le routeur'],
		m: ['Modèle', 'Claude, …'],
		speaks: 'parle',
		which: 'quelle session ?',
		fwd: 'transmet le prompt',
		back: 'la réponse remonte la même chaîne',
		caption: 'un tour, de bout en bout · agrandir pour explorer'
	},
	en: {
		u: ['Human', null],
		ch: ['Channel', 'Discord / terminal'],
		route: ['Herrscher', 'the router'],
		m: ['Model', 'Claude, …'],
		speaks: 'speaks',
		which: 'which session?',
		fwd: 'forwards the prompt',
		back: 'the answer travels back up the same chain',
		caption: 'one turn, end to end · expand to explore'
	}
};

export default function mentalLoop(lang) {
	const t = COPY[lang] ?? COPY.fr;
	const nodes = [
		node('u', 200, 0, { icon: User, c: PINK, title: t.u[0], sub: t.u[1] }),
		node('ch', 200, 130, { icon: MessageSquare, c: CY, title: t.ch[0], sub: t.ch[1] }),
		node('route', 200, 270, {
			kind: 'host',
			icon: Boxes,
			c: CY,
			title: t.route[0],
			sub: t.route[1]
		}),
		node('m', 200, 410, { icon: BrainCircuit, c: VI, title: t.m[0], sub: t.m[1] }),
		node('ret', 180, 550, { kind: 'terminal', icon: CornerUpLeft, c: PINK, title: t.back })
	];
	const edges = [
		edge('u-ch', 'u', 'ch', t.speaks, PINK),
		edge('ch-r', 'ch', 'route', t.which, CY),
		edge('r-m', 'route', 'm', t.fwd, VI),
		edge('m-ret', 'm', 'ret', '', PINK, { dashed: true })
	];
	return { nodes, edges, height: 700, caption: t.caption };
}
