import { FileKey, Server, Baby } from '@lucide/svelte';
import { CY, VI, node, edge } from '../kit.js';

const COPY = {
	fr: {
		env: ['.env / $HERRSCHER_ENV_FILE', 'résolu absolu, ré-exporté'],
		host: ['processus hôte', null],
		br: ['sous-processus bridge', 'cwd = worktree de session'],
		same: 'même chemin absolu',
		caption: 'la config suit le bridge · agrandir pour explorer'
	},
	en: {
		env: ['.env / $HERRSCHER_ENV_FILE', 'resolved absolute, re-exported'],
		host: ['host process', null],
		br: ['bridge subprocess', 'cwd = session worktree'],
		same: 'same absolute path',
		caption: 'config follows the bridge · expand to explore'
	}
};

export default function configFlow(lang) {
	const t = COPY[lang] ?? COPY.fr;
	const nodes = [
		node('env', 180, 0, { icon: FileKey, c: CY, title: t.env[0], sub: t.env[1] }),
		node('host', 180, 150, { kind: 'host', icon: Server, c: CY, title: t.host[0] }),
		node('br', 180, 290, { icon: Baby, c: VI, title: t.br[0], sub: t.br[1] })
	];
	const edges = [
		edge('e-h', 'env', 'host', '', CY),
		edge('h-b', 'host', 'br', t.same, VI, { dashed: true })
	];
	return { nodes, edges, height: 440, caption: t.caption };
}
