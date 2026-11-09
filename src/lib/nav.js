// Single source of truth for the sidebar, breadcrumbs, prev/next and the
// prerender entry list. Slugs are language-neutral; titles are per-language.
// A content file must exist at src/content/<lang>/<slug>.svx for every entry.

export const langs = ['fr', 'en'];

export const ui = {
	fr: {
		tagline: 'Le pont auto-hébergé entre un salon de chat et un agent IA.',
		docs: 'Documentation',
		onThisPage: 'Sur cette page',
		prev: 'Précédent',
		next: 'Suivant',
		search: 'Rechercher',
		getStarted: 'Commencer',
		readDocs: 'Lire la doc',
		theme: 'Thème',
		editedFrom: 'Généré depuis le README de Herrscher'
	},
	en: {
		tagline: 'The self-hosted bridge between a chat channel and an AI agent.',
		docs: 'Documentation',
		onThisPage: 'On this page',
		prev: 'Previous',
		next: 'Next',
		search: 'Search',
		getStarted: 'Get started',
		readDocs: 'Read the docs',
		theme: 'Theme',
		editedFrom: 'Generated from the Herrscher README'
	}
};

/** @type {{fr:string,en:string,items:{slug:string,fr:string,en:string}[]}[]} */
export const sections = [
	{
		fr: 'Vue d’ensemble',
		en: 'Overview',
		items: [
			{ slug: 'overview/introduction', fr: 'Introduction', en: 'Introduction' },
			{ slug: 'overview/mental-model', fr: 'Le modèle mental', en: 'The mental model' }
		]
	},
	{
		fr: 'Architecture',
		en: 'Architecture',
		items: [
			{
				slug: 'architecture/hexagonal',
				fr: 'Architecture hexagonale',
				en: 'Hexagonal architecture'
			},
			{
				slug: 'architecture/contracts',
				fr: 'contracts : l’autorité',
				en: 'contracts: the authority'
			},
			{ slug: 'architecture/core', fr: 'core : le domaine', en: 'core: the domain' },
			{ slug: 'architecture/host', fr: 'host : la composition', en: 'host: the composition root' },
			{ slug: 'architecture/message-flow', fr: 'Le flux d’un message', en: 'How a message flows' },
			{ slug: 'architecture/run-modes', fr: 'Les deux run modes', en: 'The two run modes' },
			{
				slug: 'architecture/session-lifecycle',
				fr: 'Cycle de vie d’une session',
				en: 'Session lifecycle'
			},
			{
				slug: 'architecture/coordination',
				fr: 'Coordination inter-sessions',
				en: 'Inter-session coordination'
			},
			{ slug: 'architecture/durable-agents', fr: 'Agents durables', en: 'Durable agents' },
			{ slug: 'architecture/memory', fr: 'Mémoire & vault', en: 'Memory & vault' },
			{ slug: 'architecture/learning', fr: 'Apprentissage', en: 'Learning' },
			{ slug: 'architecture/proactive', fr: 'Agents proactifs', en: 'Proactive agents' },
			{ slug: 'architecture/transport', fr: 'Transport distribué', en: 'Distributed transport' },
			{ slug: 'architecture/remote', fr: 'Exécution distante', en: 'Remote execution' },
			{ slug: 'architecture/approvals', fr: 'Approbations', en: 'Approvals' },
			{ slug: 'architecture/authorization', fr: 'Autorisation', en: 'Authorization' }
		]
	},
	{
		fr: 'Plugins',
		en: 'Plugins',
		items: [
			{ slug: 'plugins/model', fr: 'Le modèle de plugins', en: 'The plugin model' },
			{ slug: 'plugins/gateway', fr: 'Gateway (Discord)', en: 'Gateway (Discord)' },
			{ slug: 'plugins/backend', fr: 'Backend (Claude)', en: 'Backend (Claude)' },
			{ slug: 'plugins/pixellab', fr: 'Backend (PixelLab)', en: 'Backend (PixelLab)' },
			{ slug: 'plugins/memory', fr: 'Memory (Obsidian)', en: 'Memory (Obsidian)' },
			{ slug: 'plugins/orchestrator', fr: 'Orchestrator', en: 'Orchestrator' },
			{ slug: 'plugins/compactor', fr: 'Compactor (Jev)', en: 'Compactor (Jev)' },
			{ slug: 'plugins/terminal', fr: 'Terminal (in-tree)', en: 'Terminal (in-tree)' },
			{ slug: 'plugins/writing', fr: 'Écrire ton plugin', en: 'Writing your own plugin' }
		]
	},
	{
		fr: 'Guide',
		en: 'Guide',
		items: [
			{ slug: 'guide/installation', fr: 'Installation', en: 'Installation' },
			{ slug: 'guide/quickstart', fr: 'Quickstart', en: 'Quickstart' },
			{ slug: 'guide/cli', fr: 'Référence CLI', en: 'CLI reference' },
			{ slug: 'guide/managing-plugins', fr: 'Gérer les plugins', en: 'Managing plugins' },
			{ slug: 'guide/configuration', fr: 'Configuration', en: 'Configuration' },
			{ slug: 'guide/accounts', fr: 'Comptes et proxy de clés', en: 'Accounts and the key proxy' },
			{ slug: 'guide/skills', fr: 'Skills cross-backend', en: 'Cross-backend skills' },
			{ slug: 'guide/budgets', fr: 'Plafonds de budget', en: 'Budget caps' },
			{ slug: 'guide/compaction', fr: 'Compaction', en: 'Compaction' },
			{ slug: 'guide/service', fr: 'Service système', en: 'System service' },
			{ slug: 'guide/health', fr: 'Santé', en: 'Health' },
			{ slug: 'guide/usage', fr: 'Utilisation et limites', en: 'Usage and limits' },
			{ slug: 'guide/layout', fr: 'Layout & wiring', en: 'Layout & wiring' }
		]
	},
	{
		fr: 'Référence',
		en: 'Reference',
		items: [
			{ slug: 'reference/ports', fr: 'Les ports contracts', en: 'The contracts ports' },
			{ slug: 'reference/env', fr: 'Variables d’environnement', en: 'Environment variables' },
			{ slug: 'reference/models', fr: 'Modèles et découverte', en: 'Models and discovery' },
			{ slug: 'reference/trailers', fr: 'Les trailers ⟢', en: 'The ⟢ trailers' },
			{ slug: 'reference/keybindings', fr: 'Raccourcis TUI', en: 'TUI keybindings' }
		]
	}
];

// Flat, ordered list of slugs (for prev/next + prerender entries).
export const orderedSlugs = sections.flatMap((s) => s.items.map((i) => i.slug));

export function titleFor(slug, lang) {
	for (const s of sections) {
		const it = s.items.find((i) => i.slug === slug);
		if (it) return it[lang];
	}
	return slug;
}

export function neighbors(slug) {
	const i = orderedSlugs.indexOf(slug);
	return {
		prev: i > 0 ? orderedSlugs[i - 1] : null,
		next: i >= 0 && i < orderedSlugs.length - 1 ? orderedSlugs[i + 1] : null
	};
}
