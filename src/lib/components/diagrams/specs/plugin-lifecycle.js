import { VI, chain } from '../kit.js';

const COPY = {
	fr: {
		steps: [
			['écrire un plugin', 'implémente un port contracts'],
			['blank import', 'dans plugins.go, entre les marqueurs'],
			['go build -o herrscher .', null],
			['auto-enregistrement', 'via init() → contracts.Default'],
			['le host le découvre', 'au démarrage']
		],
		caption: 'cycle de vie d’un plugin · agrandir pour explorer'
	},
	en: {
		steps: [
			['author a plugin', 'implements a contracts port'],
			['blank import', 'in plugins.go, between the markers'],
			['go build -o herrscher .', null],
			['self-registers', 'via init() → contracts.Default'],
			['host discovers it', 'at startup']
		],
		caption: 'a plugin’s lifecycle · expand to explore'
	}
};

export default function pluginLifecycle(lang) {
	const t = COPY[lang] ?? COPY.fr;
	const { nodes, edges } = chain(
		t.steps.map(([title, sub]) => ({ title, sub })),
		{ color: VI, dir: 'tb', gap: 122 }
	);
	return { nodes, edges, height: 620, caption: t.caption };
}
