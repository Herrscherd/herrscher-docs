import { CY, VI, PINK, chain } from '../kit.js';

const COPY = {
	fr: {
		steps: [
			['Respond(Prompt, onEvent)', 'Bridge → Backend', CY],
			['stream le prompt', 'Backend → Modèle', VI],
			['loop : tool calls · texte · coût', 'Modèle → Backend → onEvent', PINK],
			['réponse finale (+ coût total)', 'Modèle → Backend', VI],
			['chaîne de sortie', 'Backend → Bridge', CY],
			['reply{Done:true, Cost}', 'Bridge', CY]
		],
		caption: 'le backend streame un tour · agrandir pour explorer'
	},
	en: {
		steps: [
			['Respond(Prompt, onEvent)', 'Bridge → Backend', CY],
			['stream the prompt', 'Backend → Model', VI],
			['loop: tool calls · text · cost', 'Model → Backend → onEvent', PINK],
			['final answer (+ total cost)', 'Model → Backend', VI],
			['output string', 'Backend → Bridge', CY],
			['reply{Done:true, Cost}', 'Bridge', CY]
		],
		caption: 'the backend streams a turn · expand to explore'
	}
};

export default function backendStream(lang) {
	const t = COPY[lang] ?? COPY.fr;
	const { nodes, edges } = chain(
		t.steps.map(([title, sub, c]) => ({ title, sub, c })),
		{ dir: 'tb', gap: 122 }
	);
	return { nodes, edges, height: 640, caption: t.caption };
}
