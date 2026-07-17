import { CY, chain } from '../kit.js';

const COPY = {
	fr: {
		steps: [
			'implémenter un port contracts',
			"s'enregistrer dans init()",
			'blank import dans plugins.go',
			'go build'
		],
		caption: 'écrire un plugin de bord · agrandir pour explorer'
	},
	en: {
		steps: [
			'implement a contracts port',
			'register in init()',
			'blank import in plugins.go',
			'go build'
		],
		caption: 'author an edge plugin · expand to explore'
	}
};

export default function pluginWriting(lang) {
	const t = COPY[lang] ?? COPY.fr;
	const { nodes, edges } = chain(
		t.steps.map((title) => ({ title })),
		{ color: CY, dir: 'tb', gap: 118 }
	);
	return { nodes, edges, height: 500, caption: t.caption };
}
