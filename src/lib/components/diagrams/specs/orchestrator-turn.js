import { CY, VI, PINK, chain } from '../kit.js';

const COPY = {
	fr: {
		steps: [
			['Context(prompt)  · avant le tour', 'Hub → Orchestrator', CY],
			['RecallScoped / RecallRelevant', 'Orchestrator → Memory', VI],
			['subgraph scopé', 'Memory → Orchestrator', VI],
			['Prompt.Context amorcé', 'Orchestrator → Hub', PINK],
			['Respond(prompt) → réponse', 'Hub ⇄ Backend', CY],
			['Observe(tour)  · après le tour', 'Hub → Orchestrator', PINK],
			['Record (si Learner)', 'Orchestrator → Memory', VI]
		],
		caption: 'l’orchestrateur encadre un tour · agrandir pour explorer'
	},
	en: {
		steps: [
			['Context(prompt)  · before the turn', 'Hub → Orchestrator', CY],
			['RecallScoped / RecallRelevant', 'Orchestrator → Memory', VI],
			['scoped subgraph', 'Memory → Orchestrator', VI],
			['primed Prompt.Context', 'Orchestrator → Hub', PINK],
			['Respond(prompt) → reply', 'Hub ⇄ Backend', CY],
			['Observe(turn)  · after the turn', 'Hub → Orchestrator', PINK],
			['Record (if Learner)', 'Orchestrator → Memory', VI]
		],
		caption: 'the orchestrator brackets a turn · expand to explore'
	}
};

export default function orchestratorTurn(lang) {
	const t = COPY[lang] ?? COPY.fr;
	const { nodes, edges } = chain(
		t.steps.map(([title, sub, c]) => ({ title, sub, c })),
		{ dir: 'tb', gap: 120 }
	);
	return { nodes, edges, height: 720, caption: t.caption };
}
