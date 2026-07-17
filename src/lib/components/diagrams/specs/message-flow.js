import { CY, VI, PINK, chain } from '../kit.js';

const COPY = {
	fr: {
		steps: [
			['tape un message', 'Humain → Canal', PINK],
			['Read(canal, after=lastID)', 'Hub → Gateway', CY],
			['[Message{content, author, …}]', 'Gateway → Hub', CY],
			['enqueue sur le FIFO de session', 'un seul tour actif à la fois', VI],
			['frame d’entrée (socket de contrôle)', 'Hub → Bridge', CY],
			['Respond(Prompt, onEvent)', 'Bridge → Backend', VI],
			['stream le prompt', 'Backend → Modèle', VI],
			['loop : tool calls · onEvent · fan-out', 'Modèle ⇄ Backend ⇄ Hub ⇄ gateways', PINK],
			['réponse finale (+ coût total)', 'Modèle → Backend', VI],
			['reply{Done:true, Cost}', 'Bridge → Hub', CY],
			['affiche la réponse', 'Gateway → Canal', PINK]
		],
		caption: 'le flux d’un message · agrandir pour explorer'
	},
	en: {
		steps: [
			['types a message', 'Human → Channel', PINK],
			['Read(channel, after=lastID)', 'Hub → Gateway', CY],
			['[Message{content, author, …}]', 'Gateway → Hub', CY],
			['enqueue on the session FIFO', 'one active turn at a time', VI],
			['input frame (control socket)', 'Hub → Bridge', CY],
			['Respond(Prompt, onEvent)', 'Bridge → Backend', VI],
			['stream the prompt', 'Backend → Model', VI],
			['loop: tool calls · onEvent · fan-out', 'Model ⇄ Backend ⇄ Hub ⇄ gateways', PINK],
			['final answer (+ total cost)', 'Model → Backend', VI],
			['reply{Done:true, Cost}', 'Bridge → Hub', CY],
			['shows the reply', 'Gateway → Channel', PINK]
		],
		caption: 'the flow of one message · expand to explore'
	}
};

export default function messageFlow(lang) {
	const t = COPY[lang] ?? COPY.fr;
	const { nodes, edges } = chain(
		t.steps.map(([title, sub, c]) => ({ title, sub, c })),
		{ dir: 'tb', gap: 118, x: 0, y: 0 }
	);
	return { nodes, edges, height: 760, caption: t.caption };
}
