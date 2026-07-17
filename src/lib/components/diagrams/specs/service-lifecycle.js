import { Download, FileKey, RotateCw, Activity, ArrowUpCircle, Trash2 } from '@lucide/svelte';
import { CY, VI, PINK, node, edge } from '../kit.js';

const COPY = {
	fr: {
		install: ['service install', null],
		env: ['remplir dctl.env', 'secrets 0600'],
		restart: ['service restart', null],
		status: ['service status', null],
		update: ['service update', 'redémarrage hors-bande'],
		uninstall: ['service uninstall', 'garde config/secrets'],
		newcode: 'nouveau code',
		remove: 'retirer',
		caption: 'gérer le service systemd · agrandir pour explorer'
	},
	en: {
		install: ['service install', null],
		env: ['fill dctl.env', '0600 secrets'],
		restart: ['service restart', null],
		status: ['service status', null],
		update: ['service update', 'out-of-band restart'],
		uninstall: ['service uninstall', 'keeps config/secrets'],
		newcode: 'new code',
		remove: 'remove',
		caption: 'managing the systemd service · expand to explore'
	}
};

export default function serviceLifecycle(lang) {
	const t = COPY[lang] ?? COPY.fr;
	const nodes = [
		node('install', 200, 0, { kind: 'start', icon: Download, c: CY, title: t.install[0] }),
		node('env', 200, 120, { icon: FileKey, c: VI, title: t.env[0], sub: t.env[1] }),
		node('restart', 200, 250, { icon: RotateCw, c: CY, title: t.restart[0] }),
		node('status', 200, 380, { kind: 'state', icon: Activity, c: PINK, title: t.status[0] }),
		node('update', 470, 380, { icon: ArrowUpCircle, c: VI, title: t.update[0], sub: t.update[1] }),
		node('uninstall', 200, 520, {
			kind: 'terminal',
			icon: Trash2,
			c: PINK,
			title: t.uninstall[0],
			sub: t.uninstall[1]
		})
	];
	const edges = [
		edge('i-e', 'install', 'env', '', CY),
		edge('e-r', 'env', 'restart', '', VI),
		edge('r-s', 'restart', 'status', '', CY),
		edge('s-u', 'status', 'update', t.newcode, VI, { dashed: true }),
		edge('u-s', 'update', 'status', '', VI),
		edge('s-x', 'status', 'uninstall', t.remove, PINK, { dashed: true })
	];
	return { nodes, edges, height: 640, caption: t.caption };
}
