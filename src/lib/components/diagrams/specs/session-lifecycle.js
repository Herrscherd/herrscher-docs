import { Circle, FilePlus2, GitBranch, Hash, Activity, Archive, CircleDot } from '@lucide/svelte';
import { CY, VI, PINK, node, edge } from '../kit.js';

const COPY = {
	fr: {
		start: 'début',
		created: ['Created', null],
		worktree: ['Worktree', 'branch session/x + arbre isolé'],
		channel: ['Channel', 'CreateUnder(home) / ForumPost'],
		running: ['Running', 'le superviseur lance le bridge'],
		closed: ['Closed', null],
		end: 'fin',
		eCreate: '/session create name:x',
		eTree: 'sauf shared:true',
		eChan: 'sous home',
		eRun: 'spawn du bridge',
		eRestart: 'restart backoff+jitter si sortie',
		eClose: '/session close name:x',
		eEnd: 'stop · remove worktree · archive',
		caption: 'cycle de vie d’une session · agrandir pour explorer'
	},
	en: {
		start: 'start',
		created: ['Created', null],
		worktree: ['Worktree', 'branch session/x + isolated tree'],
		channel: ['Channel', 'CreateUnder(home) / ForumPost'],
		running: ['Running', 'supervisor spawns the bridge'],
		closed: ['Closed', null],
		end: 'end',
		eCreate: '/session create name:x',
		eTree: 'unless shared:true',
		eChan: 'under home',
		eRun: 'spawn the bridge',
		eRestart: 'restart backoff+jitter on exit',
		eClose: '/session close name:x',
		eEnd: 'stop · remove worktree · archive',
		caption: 'a session’s lifecycle · expand to explore'
	}
};

export default function sessionLifecycle(lang) {
	const t = COPY[lang] ?? COPY.fr;
	const nodes = [
		node('start', 180, 0, { kind: 'start', icon: Circle, c: CY, title: t.start }),
		node('created', 160, 110, { icon: FilePlus2, c: CY, title: t.created[0] }),
		node('worktree', 160, 240, {
			icon: GitBranch,
			c: VI,
			title: t.worktree[0],
			sub: t.worktree[1]
		}),
		node('channel', 160, 370, { icon: Hash, c: CY, title: t.channel[0], sub: t.channel[1] }),
		node('running', 160, 500, {
			kind: 'state',
			icon: Activity,
			c: PINK,
			title: t.running[0],
			sub: t.running[1]
		}),
		node('closed', 160, 640, { icon: Archive, c: VI, title: t.closed[0] }),
		node('end', 180, 760, { kind: 'terminal', icon: CircleDot, c: PINK, title: t.end })
	];
	const edges = [
		edge('s-c', 'start', 'created', t.eCreate, CY),
		edge('c-w', 'created', 'worktree', t.eTree, VI),
		edge('w-ch', 'worktree', 'channel', t.eChan, CY),
		edge('ch-r', 'channel', 'running', t.eRun, PINK),
		edge('r-r', 'running', 'running', t.eRestart, PINK, { dashed: true }),
		edge('r-cl', 'running', 'closed', t.eClose, VI),
		edge('cl-e', 'closed', 'end', t.eEnd, PINK, { dashed: true })
	];
	return { nodes, edges, height: 700, caption: t.caption };
}
