import { CY, chain } from '../kit.js';

const COPY = {
	fr: {
		steps: [
			'set DISCORD_BOT_TOKEN',
			'herrscher serve',
			'/set home',
			'/session create',
			'parler → tour → modèle → réponse'
		],
		caption: 'du zéro au premier tour · agrandir pour explorer'
	},
	en: {
		steps: [
			'set DISCORD_BOT_TOKEN',
			'herrscher serve',
			'/set home',
			'/session create',
			'talk → turn → model → reply'
		],
		caption: 'zero to first turn · expand to explore'
	}
};

export default function quickstart(lang) {
	const t = COPY[lang] ?? COPY.fr;
	const { nodes, edges } = chain(
		t.steps.map((title) => ({ title })),
		{ color: CY, dir: 'tb', gap: 118 }
	);
	return { nodes, edges, height: 600, caption: t.caption };
}
