import {
	Terminal,
	PlugZap,
	HelpCircle,
	MessageCircle,
	MousePointerClick,
	Radio,
	CheckCircle2,
	LogOut
} from '@lucide/svelte';
import { CY, VI, PINK, node, edge } from '../kit.js';

const COPY = {
	fr: {
		p: ['herrscher bridge', '-c CHANNEL --hub-socket …'],
		dial: ['Dial', 'la socket de contrôle du hub'],
		wait: ['lit la prochaine frame', 'du hub'],
		resp: ['backend.Respond', 'prompt, onEvent'],
		inj: ['backend.InjectChoice', 'value'],
		ev: ['onEvent', 'émet chunk / status sur la socket'],
		done: ['reply{Done:true}', null],
		exit: ['exit', 'le superviseur redémarre + reconnecte'],
		input: 'input',
		pick: 'pick',
		loop: 'boucle',
		closed: 'socket fermée',
		caption: 'herrscher bridge — le runner pur · agrandir pour explorer'
	},
	en: {
		p: ['herrscher bridge', '-c CHANNEL --hub-socket …'],
		dial: ['Dial', 'the hub control socket'],
		wait: ['read next frame', 'from the hub'],
		resp: ['backend.Respond', 'prompt, onEvent'],
		inj: ['backend.InjectChoice', 'value'],
		ev: ['onEvent', 'emit chunk / status over the socket'],
		done: ['reply{Done:true}', null],
		exit: ['exit', 'supervisor restarts + reconnects'],
		input: 'input',
		pick: 'pick',
		loop: 'loop',
		closed: 'socket closed',
		caption: 'herrscher bridge — the pure runner · expand to explore'
	}
};

export default function runBridge(lang) {
	const t = COPY[lang] ?? COPY.fr;
	const nodes = [
		node('p', 200, 0, { kind: 'start', icon: Terminal, c: CY, title: t.p[0], sub: t.p[1] }),
		node('dial', 210, 110, { icon: PlugZap, c: CY, title: t.dial[0], sub: t.dial[1] }),
		node('wait', 210, 235, {
			kind: 'state',
			icon: HelpCircle,
			c: VI,
			title: t.wait[0],
			sub: t.wait[1]
		}),
		node('resp', 0, 375, { icon: MessageCircle, c: CY, title: t.resp[0], sub: t.resp[1] }),
		node('inj', 440, 375, { icon: MousePointerClick, c: PINK, title: t.inj[0], sub: t.inj[1] }),
		node('ev', 0, 500, { icon: Radio, c: CY, title: t.ev[0], sub: t.ev[1] }),
		node('done', 210, 625, { icon: CheckCircle2, c: VI, title: t.done[0] }),
		node('exit', 500, 235, {
			kind: 'terminal',
			icon: LogOut,
			c: PINK,
			title: t.exit[0],
			sub: t.exit[1]
		})
	];
	const edges = [
		edge('p-d', 'p', 'dial', '', CY, { dashed: true }),
		edge('d-w', 'dial', 'wait', '', CY),
		edge('w-r', 'wait', 'resp', t.input, CY),
		edge('w-i', 'wait', 'inj', t.pick, PINK),
		edge('r-e', 'resp', 'ev', '', CY),
		edge('e-do', 'ev', 'done', '', CY),
		edge('i-do', 'inj', 'done', '', PINK),
		edge('do-w', 'done', 'wait', t.loop, VI, { dashed: true }),
		edge('w-x', 'wait', 'exit', t.closed, PINK, { dashed: true })
	];
	return { nodes, edges, height: 640, caption: t.caption };
}
