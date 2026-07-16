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
		<div class="aura"></div>
		<svg class="rings" viewBox="0 0 1200 700" aria-hidden="true" preserveAspectRatio="xMidYMin slice">
			<circle cx="600" cy="180" r="620" />
			<circle cx="600" cy="180" r="470" />
			<circle cx="600" cy="180" r="330" />
		</svg>

		<div class="mascot">
			<span class="crown">♛</span>
			<span class="spark s1">✦</span>
			<span class="spark s2">✧</span>
			<span class="spark s3">✦</span>
		</div>

		<h1><span class="brand-text">Le souverain</span> qui relie<br />ton chat à un agent&nbsp;IA.</h1>
		<p class="lede">
			Un daemon auto-hébergé. Il met un bot en ligne 24/7, transforme tes messages en prompts,
			interroge un modèle et renvoie la réponse — en streamant l’activité des outils et le coût.
			<strong>Chaque session vit dans son propre git worktree.</strong>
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

		<div class="scrollcue">Découvre l’architecture <span>↓</span></div>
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
		padding: 4.5rem 1rem 4rem;
		isolation: isolate;
	}
	/* iridescent holographic wash */
	.aura {
		position: absolute;
		inset: -220px -30% auto -30%;
		height: 760px;
		background: var(--aura);
		opacity: var(--aura-opacity);
		filter: blur(46px) saturate(1.15);
		pointer-events: none;
		z-index: -2;
	}
	/* faint orbital line-art */
	.rings {
		position: absolute;
		top: -180px;
		left: 50%;
		transform: translateX(-50%);
		width: min(1200px, 130%);
		height: 700px;
		z-index: -1;
		pointer-events: none;
	}
	.rings circle {
		fill: none;
		stroke: var(--border-strong);
		stroke-width: 1;
		opacity: 0.5;
	}

	.mascot {
		position: relative;
		display: inline-block;
		margin-bottom: 1.1rem;
	}
	.crown {
		font-size: 3.4rem;
		line-height: 1;
		background: var(--brand-gradient);
		-webkit-background-clip: text;
		background-clip: text;
		-webkit-text-fill-color: transparent;
		filter: drop-shadow(0 6px 18px rgba(139, 92, 246, 0.4));
	}
	.spark {
		position: absolute;
		font-size: 0.9rem;
		color: var(--pink-400);
		animation: twinkle 2.6s ease-in-out infinite;
	}
	.spark.s1 {
		top: -6px;
		right: -14px;
		color: var(--sky-400);
	}
	.spark.s2 {
		bottom: 2px;
		left: -18px;
		font-size: 1.1rem;
		animation-delay: 0.8s;
	}
	.spark.s3 {
		top: 8px;
		right: -26px;
		font-size: 0.7rem;
		color: var(--violet-400);
		animation-delay: 1.4s;
	}
	@keyframes twinkle {
		0%, 100% { opacity: 0.25; transform: scale(0.8); }
		50% { opacity: 1; transform: scale(1.15); }
	}

	h1 {
		font-family: var(--font-display);
		font-weight: 900;
		font-size: clamp(2.6rem, 6.5vw, 4.6rem);
		line-height: 1.02;
		letter-spacing: -0.03em;
		margin: 0 0 1.2rem;
		color: var(--text);
	}
	.lede {
		max-width: 640px;
		margin: 0 auto 2.2rem;
		font-size: 1.14rem;
		color: var(--text-soft);
	}
	.lede strong {
		color: var(--text);
		font-weight: 700;
	}
	.cta {
		display: flex;
		gap: 0.9rem;
		justify-content: center;
		flex-wrap: wrap;
		margin-bottom: 3rem;
	}
	.btn {
		padding: 0.85rem 1.8rem;
		border-radius: 999px;
		font-weight: 800;
		font-family: var(--font-display);
		font-size: 1rem;
		transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
	}
	.btn.primary {
		background: linear-gradient(100deg, var(--pink-400), var(--violet-500));
		color: #fff;
		box-shadow: var(--shadow-pink);
	}
	.btn.primary:hover {
		transform: translateY(-2px);
		color: #fff;
		box-shadow: 0 18px 40px -12px rgba(236, 72, 153, 0.7);
	}
	.btn.ghost {
		border: 1.5px solid var(--border-strong);
		color: var(--accent);
		background: var(--surface);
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
		font-size: 0.85rem;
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
		color: var(--sky-300);
	}
	.c-tok {
		color: var(--pink-300);
	}
	.scrollcue {
		margin-top: 2.6rem;
		color: var(--text-muted);
		font-size: 0.9rem;
		font-weight: 600;
	}
	.scrollcue span {
		display: inline-block;
		animation: bob 1.8s ease-in-out infinite;
	}
	@keyframes bob {
		0%, 100% { transform: translateY(0); }
		50% { transform: translateY(4px); }
	}

	.features {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 1.2rem;
		padding: 2rem 0 4rem;
	}
	.card {
		position: relative;
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: var(--radius);
		padding: 1.6rem;
		transition: transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
	}
	.card:hover {
		transform: translateY(-4px);
		border-color: transparent;
		box-shadow: var(--shadow-lg);
	}
	.card-icon {
		font-size: 1.9rem;
		margin-bottom: 0.7rem;
	}
	.card h3 {
		font-family: var(--font-display);
		font-weight: 800;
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
