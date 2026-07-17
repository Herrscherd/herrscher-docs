import { CY, VI, PINK, chain } from '../kit.js';

const COPY = {
	fr: {
		steps: [
			['/session create name:hello', 'Humain → Discord', PINK],
			['interaction', 'Discord → Gateway', CY],
			['traduit en argv neutre', '["session","create","--name","hello"]', CY],
			['Dispatch(argv)', 'Gateway → SessionControl', VI],
			['SessionInfo / erreur', 'SessionControl → Gateway', VI],
			['rend la réponse', 'Gateway → Discord', PINK]
		],
		caption: 'un slash command traversé · agrandir pour explorer'
	},
	en: {
		steps: [
			['/session create name:hello', 'Human → Discord', PINK],
			['interaction', 'Discord → Gateway', CY],
			['translate to neutral argv', '["session","create","--name","hello"]', CY],
			['Dispatch(argv)', 'Gateway → SessionControl', VI],
			['SessionInfo / error', 'SessionControl → Gateway', VI],
			['render the reply', 'Gateway → Discord', PINK]
		],
		caption: 'a slash command traced · expand to explore'
	}
};

export default function gatewayDispatch(lang) {
	const t = COPY[lang] ?? COPY.fr;
	const { nodes, edges } = chain(
		t.steps.map(([title, sub, c]) => ({ title, sub, c })),
		{ dir: 'tb', gap: 122 }
	);
	return { nodes, edges, height: 640, caption: t.caption };
}
