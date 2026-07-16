<script>
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';

	const features = [
		{
			icon: '🔌',
			fr: { t: 'Gateway-agnostique', d: 'Discord, terminal, Slack demain — le domaine ne connaît que les ports contracts.' },
			en: { t: 'Gateway-agnostic', d: 'Discord, terminal, Slack tomorrow — the domain only knows the contracts ports.' }
		},
		{
			icon: '🧠',
			fr: { t: 'Modèle interchangeable', d: 'Claude aujourd’hui, un autre demain : swapper le backend est un changement d’une ligne.' },
			en: { t: 'Swappable model', d: 'Claude today, another tomorrow: swapping the backend is a one-line change.' }
		},
		{
			icon: '🌳',
			fr: { t: 'Sessions isolées', d: 'Chaque session tourne dans son propre git worktree — l’agent travaille sur du vrai code, en isolation.' },
			en: { t: 'Isolated sessions', d: 'Each session runs in its own git worktree — the agent works on real code, in isolation.' }
		},
		{
			icon: '🪢',
			fr: { t: 'Coordination multi-agents', d: 'delegate, fanout, route, merge — les agents s’orchestrent via des trailers ⟢, sans humain.' },
			en: { t: 'Multi-agent coordination', d: 'delegate, fanout, route, merge — agents orchestrate via ⟢ trailers, no human in the loop.' }
		},
		{
			icon: '🗄️',
			fr: { t: 'Mémoire durable', d: 'Un vault Obsidian auto-provisionné, une mémoire partagée par projet et privée par agent.' },
			en: { t: 'Durable memory', d: 'An auto-provisioned Obsidian vault, shared memory per project and private per agent.' }
		},
		{
			icon: '📦',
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
	<div class="topnav">
		<div class="logo brand-text">♛ Herrscher</div>
		<div class="topnav-right">
			<a href="https://github.com/Herrscherd/herrscher" target="_blank" rel="noreferrer">GitHub ↗</a>
			<ThemeToggle />
		</div>
	</div>

	<section class="hero">
		<div class="glow"></div>
		<div class="badge">Architecture hexagonale · un seul binaire</div>
		<h1>
			Le <span class="brand-text">souverain</span> qui relie<br />
			ton chat à un agent IA.
		</h1>
		<p class="lede">
			Un daemon auto-hébergé. Il met un bot en ligne 24/7, transforme tes messages en prompts,
			interroge un modèle et renvoie la réponse — en streamant l’activité des outils et le coût.
			Chaque session vit dans son propre git worktree.
		</p>
		<div class="cta">
			<a class="btn primary" href="/fr/overview/introduction">Lire la doc →</a>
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
				<div class="card-icon">{f.icon}</div>
				<h3>{f.fr.t}</h3>
				<p>{f.fr.d}</p>
			</div>
		{/each}
	</section>

	<footer class="foot">
		<span>Herrscher · <em>« le souverain »</em></span>
		<span>
			<a href="/fr/overview/introduction">FR</a> · <a href="/en/overview/introduction">EN</a>
		</span>
	</footer>
</div>

<style>
	.landing {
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
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 1.3rem;
	}
	.topnav-right {
		display: flex;
		align-items: center;
		gap: 1.2rem;
	}
	.topnav-right a {
		font-weight: 600;
		font-size: 0.9rem;
		color: var(--text-soft);
	}

	.hero {
		position: relative;
		text-align: center;
		padding: 5rem 1rem 4rem;
	}
	.glow {
		position: absolute;
		inset: -40% 0 auto 0;
		height: 620px;
		background: var(--glow);
		pointer-events: none;
		z-index: -1;
	}
	.badge {
		display: inline-block;
		font-size: 0.78rem;
		font-weight: 600;
		letter-spacing: 0.02em;
		color: var(--accent);
		background: var(--brand-gradient-soft);
		border: 1px solid var(--border);
		padding: 0.35rem 0.9rem;
		border-radius: 999px;
		margin-bottom: 1.6rem;
	}
	h1 {
		font-family: var(--font-display);
		font-size: clamp(2.4rem, 6vw, 4.2rem);
		line-height: 1.05;
		letter-spacing: -0.03em;
		margin: 0 0 1.2rem;
	}
	.lede {
		max-width: 640px;
		margin: 0 auto 2rem;
		font-size: 1.12rem;
		color: var(--text-soft);
	}
	.cta {
		display: flex;
		gap: 0.9rem;
		justify-content: center;
		flex-wrap: wrap;
		margin-bottom: 3rem;
	}
	.btn {
		padding: 0.8rem 1.5rem;
		border-radius: 12px;
		font-weight: 650;
		font-size: 0.98rem;
		transition: transform 0.15s ease, box-shadow 0.15s ease;
	}
	.btn.primary {
		background: var(--brand-gradient);
		color: #17130b;
		box-shadow: var(--shadow-lg);
	}
	.btn.primary:hover {
		transform: translateY(-2px);
		color: #17130b;
	}
	.btn.ghost {
		border: 1px solid var(--border-strong);
		color: var(--text);
	}
	.btn.ghost:hover {
		border-color: var(--accent);
		transform: translateY(-2px);
	}
	.hero-code {
		text-align: left;
		max-width: 560px;
		margin: 0 auto;
		background: var(--code-bg);
		color: var(--code-text);
		font-family: var(--font-mono);
		font-size: 0.85rem;
		line-height: 1.7;
		padding: 1.3rem 1.5rem;
		border-radius: var(--radius);
		border: 1px solid var(--border-strong);
		box-shadow: var(--shadow-lg);
		overflow-x: auto;
	}
	.c-dim {
		color: #7c7361;
	}
	.c-key {
		color: var(--gold-400);
	}
	.c-tok {
		color: var(--violet-400);
	}

	.features {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 1.2rem;
		padding: 3rem 0 4rem;
	}
	.card {
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: var(--radius);
		padding: 1.6rem;
		transition: transform 0.15s ease, border-color 0.15s ease;
	}
	.card:hover {
		transform: translateY(-3px);
		border-color: var(--accent);
	}
	.card-icon {
		font-size: 1.8rem;
		margin-bottom: 0.7rem;
	}
	.card h3 {
		font-family: var(--font-display);
		margin: 0 0 0.4rem;
		font-size: 1.1rem;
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
