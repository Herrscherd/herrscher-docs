<script>
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';
	import Emblem from '$lib/components/Emblem.svelte';
	import { Plug, BrainCircuit, GitBranch, Network, Database, Package, ArrowRight } from '@lucide/svelte';

	const features = [
		{
			icon: Plug,
			fr: { t: 'Gateway-agnostique', d: 'Discord, terminal, Slack demain — le domaine ne connaît que les ports contracts.' },
			en: { t: 'Gateway-agnostic', d: 'Discord, terminal, Slack tomorrow — the domain only knows the contracts ports.' }
		},
		{
			icon: BrainCircuit,
			fr: { t: 'Modèle interchangeable', d: 'Claude aujourd’hui, un autre demain : swapper le backend est un changement d’une ligne.' },
			en: { t: 'Swappable model', d: 'Claude today, another tomorrow: swapping the backend is a one-line change.' }
		},
		{
			icon: GitBranch,
			fr: { t: 'Sessions isolées', d: 'Chaque session tourne dans son propre git worktree — l’agent travaille sur du vrai code, en isolation.' },
			en: { t: 'Isolated sessions', d: 'Each session runs in its own git worktree — the agent works on real code, in isolation.' }
		},
		{
			icon: Network,
			fr: { t: 'Coordination multi-agents', d: 'delegate, fanout, route, merge — les agents s’orchestrent via des trailers ⟢, sans humain.' },
			en: { t: 'Multi-agent coordination', d: 'delegate, fanout, route, merge — agents orchestrate via ⟢ trailers, no human in the loop.' }
		},
		{
			icon: Database,
			fr: { t: 'Mémoire durable', d: 'Un vault Obsidian auto-provisionné, une mémoire partagée par projet et privée par agent.' },
			en: { t: 'Durable memory', d: 'An auto-provisioned Obsidian vault, shared memory per project and private per agent.' }
		},
		{
			icon: Package,
			fr: { t: 'Un seul binaire', d: 'Plugins compilés dedans façon xcaddy : un blank import, un rebuild, et c’est branché.' },
			en: { t: 'A single binary', d: 'Plugins compiled in the xcaddy way: one blank import, one rebuild, and it is wired.' }
		}
	];
</script>

<svelte:head>
	<title>Herrscher — self-hosted chat ⇄ AI agent bridge</title>
	<meta name="description" content="Herrscher: the self-hosted bridge between a chat channel and an AI agent. Hexagonal architecture, swappable edges, one binary." />
</svelte:head>

<div class="landing">
	<!-- void backdrop -->
	<div class="sky" aria-hidden="true"></div>
	<div class="rays" aria-hidden="true"></div>
	<div class="kanji" aria-hidden="true">支配者</div>

	<div class="wrap">
		<div class="topnav">
			<div class="logo">
				<Emblem size={28} wings={false} />
				<span class="brand-text">Herrscher</span>
			</div>
			<div class="topnav-right">
				<a href="https://github.com/Herrscherd/herrscher" target="_blank" rel="noreferrer" aria-label="GitHub">
					<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.4-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5Z"/></svg>
				</a>
				<ThemeToggle />
			</div>
		</div>

		<section class="hero">
			<div class="kicker"><span class="jp">ヘルシャー</span><span class="ln"></span><span>Herrscher System</span></div>

			<div class="crest"><Emblem size={132} /></div>

			<h1><span class="brand-text">Le souverain</span> qui relie<br />ton chat à un agent&nbsp;IA.</h1>
			<p class="sub-jp">支配者 — チャットとエージェントを繋ぐ</p>
			<p class="lede">
				Un daemon auto-hébergé. Il met un agent en ligne 24/7, gouverne chaque session dans son propre
				<code>git worktree</code>, et streame l’activité du modèle et le coût — en direct.
			</p>
			<div class="cta">
				<a class="btn primary" href="/fr/overview/introduction">Entrer dans la doc <ArrowRight size={16} /></a>
				<a class="btn ghost" href="/en/overview/introduction">Read in English</a>
			</div>

			<pre class="hero-code"><span class="c-dim"># un seul binaire, les plugins sont compilés dedans</span>
<span class="c-key">go</span> build -o herrscher .
<span class="c-key">./herrscher</span> serve --health-addr :8787
<span class="c-dim"># puis dans Discord :</span>
<span class="c-tok">/session create</span> name:hello</pre>
		</section>

		<section class="features">
			{#each features as f}
				<div class="card">
					<div class="card-icon"><svelte:component this={f.icon} size={22} strokeWidth={1.75} /></div>
					<h3>{f.fr.t}</h3>
					<p>{f.fr.d}</p>
				</div>
			{/each}
		</section>

		<footer class="foot">
			<span>Herrscher · <em>« le souverain »</em></span>
			<span><a href="/fr/overview/introduction">FR</a> · <a href="/en/overview/introduction">EN</a></span>
		</footer>
	</div>
</div>

<style>
	.landing {
		position: relative;
		min-height: 100vh;
		overflow: hidden;
		isolation: isolate;
	}
	.sky {
		position: absolute;
		inset: 0;
		z-index: -3;
		background: var(--sky-bloom), radial-gradient(130% 90% at 60% 0%, var(--bg-soft) 0%, var(--bg) 60%);
		opacity: var(--bloom-opacity);
	}
	.rays {
		position: absolute;
		inset: 0;
		z-index: -2;
		opacity: calc(var(--bloom-opacity) * 0.5);
		mix-blend-mode: screen;
		background: conic-gradient(
			from 200deg at 62% 12%,
			transparent 0deg, rgba(255, 255, 255, 0.09) 12deg, transparent 24deg,
			transparent 60deg, rgba(177, 139, 255, 0.11) 74deg, transparent 88deg,
			transparent 130deg, rgba(95, 232, 255, 0.09) 150deg, transparent 170deg
		);
	}
	.kanji {
		position: absolute;
		z-index: -1;
		top: 2%;
		right: -1%;
		font-family: var(--font-serif);
		font-weight: 800;
		font-size: clamp(9rem, 22vw, 20rem);
		line-height: 0.8;
		color: transparent;
		-webkit-text-stroke: 1.5px color-mix(in srgb, var(--vi-400) 20%, transparent);
		writing-mode: vertical-rl;
		letter-spacing: -0.06em;
		user-select: none;
		pointer-events: none;
	}
	.wrap {
		max-width: var(--maxw);
		margin: 0 auto;
		padding: 0 1.5rem;
	}

	.topnav {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 1.3rem 0;
	}
	.logo {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-family: var(--font-display);
		font-weight: 900;
		font-size: 1.25rem;
	}
	.topnav-right {
		display: flex;
		align-items: center;
		gap: 1.1rem;
	}
	.topnav-right a {
		display: grid;
		place-items: center;
		color: var(--text-soft);
	}
	.topnav-right a:hover {
		color: var(--accent);
	}

	.hero {
		text-align: center;
		padding: 3.4rem 1rem 4rem;
	}
	.kicker {
		display: inline-flex;
		align-items: center;
		gap: 0.7rem;
		font-family: var(--font-label);
		font-weight: 600;
		font-size: 0.7rem;
		letter-spacing: 0.28em;
		text-transform: uppercase;
		color: var(--text-muted);
		margin-bottom: 1.4rem;
	}
	.kicker .jp {
		color: var(--accent);
		text-shadow: 0 0 14px color-mix(in srgb, var(--accent) 55%, transparent);
	}
	.kicker .ln {
		width: 46px;
		height: 1px;
		background: linear-gradient(90deg, var(--accent), transparent);
	}
	.crest {
		display: flex;
		justify-content: center;
		margin-bottom: 1.4rem;
	}

	h1 {
		font-family: var(--font-display);
		font-weight: 900;
		font-size: clamp(2.5rem, 6vw, 4.4rem);
		line-height: 1.03;
		letter-spacing: -0.02em;
		margin: 0 0 0.5rem;
		color: var(--text);
		text-shadow: 0 4px 44px color-mix(in srgb, var(--vi-400) 30%, transparent);
	}
	.sub-jp {
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 0.95rem;
		letter-spacing: 0.32em;
		color: var(--text-muted);
		margin: 0 0 1.4rem;
	}
	.lede {
		max-width: 620px;
		margin: 0 auto 2.1rem;
		font-size: 1.12rem;
		color: var(--text-soft);
	}
	.lede code {
		font-family: var(--font-mono);
		font-size: 0.86em;
		color: var(--accent);
	}
	.cta {
		display: flex;
		gap: 0.9rem;
		justify-content: center;
		flex-wrap: wrap;
		margin-bottom: 3rem;
	}
	.btn {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.85rem 1.7rem;
		font-family: var(--font-label);
		font-weight: 700;
		font-size: 0.92rem;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
		transition: transform 0.15s ease, box-shadow 0.15s ease;
	}
	.btn.primary {
		background: linear-gradient(100deg, var(--cy-300), var(--vi-400));
		color: #0a0620;
		box-shadow: 0 0 30px rgba(150, 180, 255, 0.45);
	}
	.btn.primary:hover {
		transform: translateY(-2px);
		color: #0a0620;
		box-shadow: 0 0 42px rgba(150, 180, 255, 0.7);
	}
	.btn.ghost {
		border: 1px solid color-mix(in srgb, var(--accent-2) 45%, transparent);
		color: var(--text);
	}
	.btn.ghost:hover {
		border-color: var(--accent-2);
		color: var(--accent-2);
		transform: translateY(-2px);
	}
	.hero-code {
		text-align: left;
		max-width: 560px;
		margin: 0 auto;
		background: var(--code-bg);
		color: var(--code-text);
		font-family: var(--font-mono);
		font-size: 0.84rem;
		line-height: 1.7;
		padding: 1.3rem 1.5rem;
		border-radius: var(--radius);
		border: 1px solid var(--border-strong);
		box-shadow: var(--shadow-lg);
		overflow-x: auto;
	}
	.c-dim {
		color: #7b76a0;
	}
	.c-key {
		color: var(--cy-300);
	}
	.c-tok {
		color: var(--pink-300);
	}

	.features {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 1.2rem;
		padding: 2rem 0 4rem;
	}
	.card {
		position: relative;
		background: color-mix(in srgb, var(--surface) 82%, transparent);
		border: 1px solid var(--border);
		border-radius: var(--radius);
		padding: 1.6rem;
		backdrop-filter: blur(6px);
		transition: transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
	}
	.card:hover {
		transform: translateY(-4px);
		border-color: color-mix(in srgb, var(--accent) 55%, transparent);
		box-shadow: var(--shadow-lg);
	}
	.card-icon {
		display: inline-grid;
		place-items: center;
		width: 42px;
		height: 42px;
		border-radius: 10px;
		margin-bottom: 0.9rem;
		color: var(--accent);
		background: var(--brand-gradient-soft);
		border: 1px solid var(--border);
	}
	.card h3 {
		font-family: var(--font-display);
		font-weight: 700;
		margin: 0 0 0.4rem;
		font-size: 1.1rem;
		color: var(--text);
	}
	.card p {
		margin: 0;
		color: var(--text-soft);
		font-size: 0.94rem;
	}
	.foot {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 2rem 0 3rem;
		border-top: 1px solid var(--border);
		color: var(--text-muted);
		font-size: 0.9rem;
	}
	.foot a {
		font-weight: 600;
	}
</style>
