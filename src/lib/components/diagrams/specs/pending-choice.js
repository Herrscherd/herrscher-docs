import { HelpCircle, ListTree, MousePointerClick, Syringe, Type } from '@lucide/svelte';
import { CY, VI, PINK, node, edge } from '../kit.js';

const COPY = {
	fr: {
		pc: ['backend expose', 'PendingChoice'],
		q: ['gateway a', 'MenuRouter ?'],
		menu: ['select menu', 'clé sur la session'],
		pick: ['hub route le clic', 'vers le FIFO (Pick)'],
		inj: ['bridge injecte le choix', 'InjectChoice · hors-bande'],
		txt: ['prompt texte brut', 'dégradation'],
		yes: 'oui',
		no: 'non',
		caption: 'menu interactif ou texte · agrandir pour explorer'
	},
	en: {
		pc: ['backend exposes', 'PendingChoice'],
		q: ['gateway has', 'MenuRouter?'],
		menu: ['select menu', 'keyed to the session'],
		pick: ['hub routes the click', 'to the FIFO (Pick)'],
		inj: ['bridge injects the choice', 'InjectChoice · out-of-band'],
		txt: ['plain-text prompt', 'degradation'],
		yes: 'yes',
		no: 'no',
		caption: 'interactive menu or text · expand to explore'
	}
};

export default function pendingChoice(lang) {
	const t = COPY[lang] ?? COPY.fr;
	const nodes = [
		node('pc', 190, 0, { icon: ListTree, c: CY, title: t.pc[0], sub: t.pc[1] }),
		node('q', 200, 120, { kind: 'state', icon: HelpCircle, c: VI, title: t.q[0], sub: t.q[1] }),
		node('menu', 0, 270, { icon: ListTree, c: CY, title: t.menu[0], sub: t.menu[1] }),
		node('pick', 0, 390, { icon: MousePointerClick, c: CY, title: t.pick[0], sub: t.pick[1] }),
		node('inj', 0, 510, { icon: Syringe, c: PINK, title: t.inj[0], sub: t.inj[1] }),
		node('txt', 440, 270, { kind: 'terminal', icon: Type, c: PINK, title: t.txt[0], sub: t.txt[1] })
	];
	const edges = [
		edge('pc-q', 'pc', 'q', '', CY),
		edge('q-m', 'q', 'menu', t.yes, CY),
		edge('m-p', 'menu', 'pick', '', CY),
		edge('p-i', 'pick', 'inj', '', PINK),
		edge('q-t', 'q', 'txt', t.no, PINK, { dashed: true })
	];
	return { nodes, edges, height: 640, caption: t.caption };
}
