<script>
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';
	import Emblem from '$lib/components/Emblem.svelte';
	import {
		Plug,
		BrainCircuit,
		GitBranch,
		Network,
		Database,
		Package,
		ArrowRight,
		ArrowUpRight
	} from '@lucide/svelte';
	import { onMount } from 'svelte';
	import { preferredLang, rememberLang } from '$lib/lang.js';

	// The docs entry auto-follows the visitor's remembered / browser language.
	let docLang = 'fr';
	$: otherLang = docLang === 'fr' ? 'en' : 'fr';
	onMount(() => {
		docLang = preferredLang();
	});

	// Réacteur atome : 6 « électrons » posés aux apex des orbitales, position en % du stage 900×720.
	const nodes = [
		{
			icon: Plug,
			rk: '01',
			jp: 'GATEWAY',
			t: 'Gateway-agnostique',
			d: 'Discord / Slack / term = plugin',
			x: 16,
			y: 50
		},
		{
			icon: Package,
			rk: '06',
			jp: 'BINARY',
			t: 'Un seul binaire',
			d: 'plugins compilés · xcaddy',
			x: 33.5,
			y: 16
		},
		{
			icon: BrainCircuit,
			rk: '02',
			jp: 'MODEL',
			t: 'Modèle interchangeable',
			d: 'claude ↔ autre : 1 ligne',
			x: 66.5,
			y: 16
		},
		{
			icon: GitBranch,
			rk: '03',
			jp: 'SESSION',
			t: 'Sessions isolées',
			d: '1 git worktree / session',
			x: 84,
			y: 50
		},
		{
			icon: Network,
			rk: '04',
			jp: 'COORD',
			t: 'Coordination agents',
			d: 'orchestration autonome',
			x: 66.5,
			y: 84
		},
		{
			icon: Database,
			rk: '05',
			jp: 'MEMORY',
			t: 'Mémoire durable',
			d: 'vault obsidian auto',
			x: 33.5,
			y: 84
		}
	];

	// CONTRACTS = cercle de transmutation (alchimie) : noyau au centre, 4 sceaux élémentaires aux cardinaux.
	// el = tracé SVG du glyphe alchimique (30×30) ; air 氣 / feu 火 / eau 水 / terre 土.
	const ports = [
		{
			nm: 'Memory',
			sw: 'Obsidian ↔ …',
			jp: 'メモリー · 水 eau',
			c: 'cy',
			el: 'M3,5 L27,5 L15,27 Z',
			left: 50,
			top: 15.15,
			pos: 'top'
		},
		{
			nm: 'Gateway',
			sw: 'Discord ↔ Slack ↔ Term',
			jp: 'ゲートウェイ · 氣 air',
			c: 'cy',
			el: 'M15,3 L27,26 L3,26 Z M9,18 L21,18',
			left: 29,
			top: 47,
			pos: 'l'
		},
		{
			nm: 'Backend',
			sw: 'Claude ↔ autre modèle',
			jp: 'モデル · 火 feu',
			c: 'vi',
			el: 'M15,3 L27,26 L3,26 Z',
			left: 71,
			top: 47,
			pos: 'r'
		},
		{
			nm: 'Orchestrator',
			sw: 'trailers ⟢',
			jp: 'オーケストレータ · 土 terre',
			c: 'pink',
			el: 'M3,5 L27,5 L15,27 Z M8,15 L22,15',
			left: 50,
			top: 78.8,
			pos: 'bottom'
		}
	];

	// Kanji alchimiques de la jante (8 positions à r≈228 autour de 500,310).
	const runes = [
		{ x: 500, y: 82, k: '錬' },
		{ x: 659, y: 151, k: '金' },
		{ x: 728, y: 310, k: '火' },
		{ x: 659, y: 469, k: '土' },
		{ x: 500, y: 538, k: '空' },
		{ x: 341, y: 469, k: '水' },
		{ x: 272, y: 310, k: '氣' },
		{ x: 341, y: 151, k: '力' }
	];

	const steps = [
		{
			t: 'Message reçu',
			d: 'Le gateway capte le message et le passe au hub via un port contracts.',
			k: '一',
			x: 12.5,
			y: 36.7,
			pos: 'b',
			c: 'var(--cy-400)'
		},
		{
			t: 'Session & worktree',
			d: 'Le hub route vers la session, isolée dans son propre git worktree.',
			k: '二',
			x: 37.5,
			y: 63.3,
			pos: 'a',
			c: 'var(--vi-400)'
		},
		{
			t: 'Bridge → modèle',
			d: 'Le bridge interroge le backend et streame chaque événement d’outil.',
			k: '三',
			x: 62.5,
			y: 36.7,
			pos: 'b',
			c: 'var(--pink-400)'
		},
		{
			t: 'Réponse live',
			d: 'Le hub fan-out la réponse + le coût vers le salon, au fil de l’eau.',
			k: '四',
			x: 87.5,
			y: 63.3,
			pos: 'a',
			c: 'var(--cy-400)'
		}
	];
	const RAIL = 'M145,110 C235,110 345,190 435,190 S635,110 725,110 S925,190 1015,190';
</script>

<svelte:head>
	<title>Herrscher — self-hosted chat ⇄ AI agent bridge</title>
	<meta
		name="description"
		content="Herrscher: the self-hosted bridge between a chat channel and an AI agent. Hexagonal architecture, swappable edges, one binary."
	/>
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
				<a
					href="https://github.com/Herrscherd/herrscher"
					target="_blank"
					rel="noreferrer"
					aria-label="GitHub"
				>
					<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"
						><path
							d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.4-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5Z"
						/></svg
					>
				</a>
				<ThemeToggle />
			</div>
		</div>

		<!-- HERO -->
		<section class="hero">
			<div class="kicker">
				<span class="jp">ヘルシャー</span><span class="ln"></span><span>Herrscher System</span>
			</div>

			<div class="crest"><Emblem size={132} /></div>

			<h1>Un noyau <span class="grad">souverain</span>.<br />Tout le reste se branche.</h1>
			<p class="sub-jp">支配者 — 契約がすべてを支配する</p>
			<p class="lede">
				Herrscher est un daemon auto-hébergé bâti autour d’un paquet de <code>contracts</code>. Le
				domaine ne connaît que des ports — salon, modèle, mémoire, orchestrateur se branchent et se
				débranchent sans jamais le toucher.
			</p>
			<div class="cta">
				<a
					class="btn primary"
					href={`/${docLang}/overview/introduction`}
					on:click={() => rememberLang(docLang)}
				>
					{docLang === 'fr' ? 'Entrer dans la doc' : 'Enter the docs'}
					<ArrowRight size={16} />
				</a>
				<a
					class="btn ghost"
					href={`/${otherLang}/overview/introduction`}
					on:click={() => rememberLang(otherLang)}
				>
					{docLang === 'fr' ? 'Read in English' : 'Lire en français'}
				</a>
			</div>
			<div class="trust">
				<span><b>contracts</b> · l’autorité</span>
				<span><b>hexagonal</b> · bords swappables</span>
				<span><b>Go</b> · un seul binaire</span>
				<span><b>MIT</b></span>
			</div>
		</section>

		<!-- CONTRACTS — molécule / chimie -->
		<section class="contracts">
			<div class="kicker center">
				<span class="jp">錬成</span><span class="ln"></span><span
					>contracts — le cercle de transmutation</span
				>
			</div>
			<h2 class="sec">Le contrat, c’est le <span class="grad">cercle</span>.</h2>
			<p class="sec-sub center">
				Loi de l’échange équivalent : tu transmutes le réactif au bout du sceau — le cercle (le
				contrat) et son noyau restent gravés, <b>immuables</b>.
			</p>

			<div class="c-grid">
				<div class="tmz">
					<svg
						class="field"
						viewBox="0 0 1000 660"
						preserveAspectRatio="xMidYMid meet"
						aria-hidden="true"
					>
						<defs>
							<path id="rim" d="M500,310 m-250,0 a250,250 0 1,1 500,0 a250,250 0 1,1 -500,0" />
						</defs>

						<circle class="ring-hair" cx="500" cy="310" r="286" />
						<circle class="ring-o" cx="500" cy="310" r="268" />
						<g
							><animateTransform
								attributeName="transform"
								type="rotate"
								from="0 500 310"
								to="360 500 310"
								dur="80s"
								repeatCount="indefinite"
							/>
							<circle class="tick" cx="500" cy="310" r="258" /></g
						>
						<circle class="ring-o" cx="500" cy="310" r="250" />
						<g
							><animateTransform
								attributeName="transform"
								type="rotate"
								from="360 500 310"
								to="0 500 310"
								dur="120s"
								repeatCount="indefinite"
							/>
							{#each runes as r (r.k)}<text class="rune" x={r.x} y={r.y}>{r.k}</text>{/each}</g
						>
						<g
							><animateTransform
								attributeName="transform"
								type="rotate"
								from="0 500 310"
								to="360 500 310"
								dur="54s"
								repeatCount="indefinite"
							/>
							<circle class="tick2" cx="500" cy="310" r="214" /></g
						>
						<circle class="ring-i" cx="500" cy="310" r="200" stroke-dasharray="5 11" />

						<polygon class="geo hx" points="500,120 664.5,405 335.5,405" />
						<polygon class="geo hx" points="500,500 335.5,215 664.5,215" />
						<polygon class="geo hx2" points="500,110 646,395 354,395" />
						<polygon class="geo hx2" points="500,510 354,225 646,225" />
						<polygon class="geo sq" points="710,310 500,520 290,310 500,100" />

						<line class="spoke cy" x1="430" y1="310" x2="290" y2="310" />
						<line class="spoke vi" x1="570" y1="310" x2="710" y2="310" />
						<line class="spoke cy" x1="500" y1="240" x2="500" y2="100" />
						<line class="spoke pink" x1="500" y1="380" x2="500" y2="520" />
						<circle class="node-dot" cx="290" cy="310" r="3" /><circle
							class="node-dot"
							cx="710"
							cy="310"
							r="3"
						/>
						<circle class="node-dot" cx="500" cy="100" r="3" /><circle
							class="node-dot"
							cx="500"
							cy="520"
							r="3"
						/>

						<circle class="flow gold" r="3"
							><animateMotion dur="16s" repeatCount="indefinite"
								><mpath href="#rim" /></animateMotion
							></circle
						>
						<circle class="flow cy" r="3"
							><animateMotion dur="16s" begin="-5.3s" repeatCount="indefinite"
								><mpath href="#rim" /></animateMotion
							></circle
						>
						<circle class="flow vi" r="3"
							><animateMotion dur="16s" begin="-10.6s" repeatCount="indefinite"
								><mpath href="#rim" /></animateMotion
							></circle
						>
						<circle class="flow cy" r="2.6"
							><animateMotion
								dur="2.4s"
								path="M290,310 L430,310"
								repeatCount="indefinite"
							/></circle
						>
						<circle class="flow vi" r="2.6"
							><animateMotion
								dur="2.4s"
								begin="-0.8s"
								path="M710,310 L570,310"
								repeatCount="indefinite"
							/></circle
						>
						<circle class="flow cy" r="2.6"
							><animateMotion
								dur="2.4s"
								begin="-1.6s"
								path="M500,100 L500,240"
								repeatCount="indefinite"
							/></circle
						>
						<circle class="flow pink" r="2.6"
							><animateMotion
								dur="2.4s"
								begin="-1.2s"
								path="M500,520 L500,380"
								repeatCount="indefinite"
							/></circle
						>
					</svg>

					<div class="sigil">
						<div class="seal" aria-hidden="true"></div>
						<svg class="sglyph" viewBox="0 0 158 158" aria-hidden="true"
							><g>
								<animateTransform
									attributeName="transform"
									type="rotate"
									from="0 79 79"
									to="360 79 79"
									dur="46s"
									repeatCount="indefinite"
								/>
								<polygon
									points="79,34 118,101 40,101"
									fill="none"
									stroke="var(--vi-400)"
									stroke-width=".8"
									opacity=".4"
								/>
								<polygon
									points="79,124 40,57 118,57"
									fill="none"
									stroke="var(--cy-400)"
									stroke-width=".8"
									opacity=".4"
								/>
							</g></svg
						>
						<div class="sig-in">
							<div class="sig-k">支配</div>
							<div class="sig-l">CORE · CONTRACTS</div>
						</div>
					</div>

					{#each ports as p (p.nm)}
						<div class="tnode {p.c} {p.pos}" style="left:{p.left}%;top:{p.top}%">
							<div class="medal">
								<svg viewBox="0 0 30 30"
									><path
										class="el"
										d={p.el}
										fill="none"
										stroke-width="2"
										stroke-linejoin="round"
										stroke-linecap="round"
									/></svg
								>
							</div>
							<div class="txt">
								<div class="nm">{p.nm}</div>
								<div class="sw">{p.sw}</div>
								<span class="jp">{p.jp}</span>
							</div>
						</div>
					{/each}
				</div>

				<div class="c-side">
					<pre class="swapnote"><span class="c"># transmuter un réactif = 1 ligne dans le host</span
						>
<span class="del">- _ "github.com/herrscher/plugins/gateway-discord"</span>
<span class="add">+ _ "github.com/herrscher/plugins/gateway-slack"</span>
<span class="c"># le cercle (le contrat) et le noyau : gravés, inchangés.</span></pre>

					<div class="legend">
						<span><i style="background:var(--cy-400)"></i>réactif d’entrée (air · eau)</span>
						<span><i style="background:var(--vi-400)"></i>réactif de sortie (feu)</span>
						<span><i style="background:var(--pink-400)"></i>coordination (terre)</span>
					</div>
				</div>
			</div>
		</section>

		<!-- REACTOR (features) -->
		<section class="reactor">
			<div class="r-grid">
				<div class="r-head">
					<span class="r-tag"><i></i>SYS · HERRSCHER.CORE · 権能 × 6</span>
					<h2>Modulable <span class="grad">jusqu’à l’os</span>.</h2>
					<p class="r-lede">
						Un noyau : les ports <code>contracts</code> = l’autorité. Six capacités gravitent, chacune
						se branche et se détache sans casser la structure.
					</p>
				</div>

				<div class="stage">
					<svg
						class="orb"
						viewBox="0 0 900 720"
						preserveAspectRatio="xMidYMid meet"
						aria-hidden="true"
					>
						<line class="reticle" x1="450" y1="30" x2="450" y2="690" />
						<line class="reticle" x1="60" y1="360" x2="840" y2="360" />
						<circle class="reticle" cx="450" cy="360" r="330" fill="none" />
						<g transform="rotate(0 450 360)">
							<path
								id="orbA"
								class="ell a"
								d="M150,360 a300,118 0 1,0 600,0 a300,118 0 1,0 -600,0"
							/>
							<circle class="spark" r="4"
								><animateMotion dur="7s" repeatCount="indefinite"
									><mpath href="#orbA" /></animateMotion
								></circle
							>
						</g>
						<g transform="rotate(60 450 360)">
							<path
								id="orbB"
								class="ell b"
								d="M150,360 a300,118 0 1,0 600,0 a300,118 0 1,0 -600,0"
							/>
							<circle class="spark" r="4"
								><animateMotion dur="9s" begin="-2s" repeatCount="indefinite"
									><mpath href="#orbB" /></animateMotion
								></circle
							>
						</g>
						<g transform="rotate(120 450 360)">
							<path
								id="orbC"
								class="ell c"
								d="M150,360 a300,118 0 1,0 600,0 a300,118 0 1,0 -600,0"
							/>
							<circle class="spark" r="4"
								><animateMotion dur="8s" begin="-4s" repeatCount="indefinite"
									><mpath href="#orbC" /></animateMotion
								></circle
							>
						</g>
					</svg>

					<div class="nuc">
						<div class="nuc-halo" aria-hidden="true"></div>
						<div class="nuc-hex">
							<div class="nuc-in">
								<div class="nuc-k">支配</div>
								<div class="nuc-lab">CONTRACTS</div>
								<div class="nuc-z">ports · l’autorité</div>
							</div>
						</div>
					</div>

					{#each nodes as n (n.rk)}
						<div class="node" style="left:{n.x}%;top:{n.y}%">
							<div class="node-disc">
								<svelte:component this={n.icon} size={18} strokeWidth={1.7} />
							</div>
							<div class="node-txt">
								<span class="node-rk">権能·{n.rk} · {n.jp}</span>
								<h3>{n.t}</h3>
								<p>{n.d}</p>
							</div>
						</div>
					{/each}
				</div>
			</div>
		</section>

		<!-- HOW -->
		<section class="how">
			<div class="kicker center"><span class="ln"></span><span>Le flux d’un message</span></div>
			<h2 class="sec">Du message au commit, <span class="grad">en un tour</span>.</h2>
			<div class="flux">
				<svg class="flux-rail" viewBox="0 0 1160 300" aria-hidden="true">
					<defs>
						<linearGradient id="railg" x1="0" y1="0" x2="1" y2="0">
							<stop offset="0" stop-color="var(--cy-400)" />
							<stop offset="0.5" stop-color="var(--vi-400)" />
							<stop offset="1" stop-color="var(--pink-400)" />
						</linearGradient>
					</defs>
					<path d={RAIL} fill="none" stroke="url(#railg)" stroke-width="1.4" opacity="0.2" />
					<path
						d={RAIL}
						fill="none"
						stroke="url(#railg)"
						stroke-width="2"
						stroke-linecap="round"
						stroke-dasharray="2 8"
						opacity="0.6"
					/>
					<circle r="7" fill="none" stroke="var(--cy-400)" stroke-width="1" opacity="0.45">
						<animateMotion dur="6s" repeatCount="indefinite" path={RAIL} />
					</circle>
					<circle r="4.2" fill="var(--pink-400)">
						<animateMotion dur="6s" repeatCount="indefinite" path={RAIL} />
					</circle>
				</svg>
				{#each steps as s, i (s.t)}
					<div class="fnode {s.pos}" style="left:{s.x}%;top:{s.y}%;--fc:{s.c}">
						<div class="fseal">
							<svg viewBox="0 0 40 40" aria-hidden="true"
								><polygon
									points="20,1.5 36,10.75 36,29.25 20,38.5 4,29.25 4,10.75"
									fill="color-mix(in srgb, var(--fc) 13%, var(--surface))"
									stroke="var(--fc)"
									stroke-width="1.4"
								/></svg
							>
							<span class="fk">{s.k}</span>
						</div>
						<div class="ftxt">
							<span class="fn">FLUX·0{i + 1}</span>
							<h4>{s.t}</h4>
							<p>{s.d}</p>
						</div>
					</div>
				{/each}
			</div>
		</section>

		<!-- FINAL CTA -->
		<section class="final">
			<div class="final-sky" aria-hidden="true"></div>
			<div class="kicker center"><span class="jp">支配せよ</span></div>
			<h2 class="sec big">Écris un port. <span class="grad">Règne sur le reste.</span></h2>
			<p class="sec-sub center">Lis la doc, implémente un contrat, rebuild le binaire.</p>
			<div class="cta center">
				<a
					class="btn primary"
					href={`/${docLang}/overview/introduction`}
					on:click={() => rememberLang(docLang)}
				>
					{docLang === 'fr' ? 'Lire la doc' : 'Read the docs'}
					<ArrowRight size={16} />
				</a>
				<a
					class="btn ghost"
					href="https://github.com/Herrscherd/herrscher"
					target="_blank"
					rel="noreferrer">GitHub <ArrowUpRight size={15} /></a
				>
			</div>
		</section>

		<footer class="foot">
			<span>Herrscher · <em>« le souverain »</em></span>
			<span
				><a href="/fr/overview/introduction" on:click={() => rememberLang('fr')}>FR</a> ·
				<a href="/en/overview/introduction" on:click={() => rememberLang('en')}>EN</a> · MIT</span
			>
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
		background:
			var(--sky-bloom), radial-gradient(130% 90% at 60% 0%, var(--bg-soft) 0%, var(--bg) 60%);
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
			transparent 0deg,
			rgba(255, 255, 255, 0.09) 12deg,
			transparent 24deg,
			transparent 60deg,
			rgba(177, 139, 255, 0.11) 74deg,
			transparent 88deg,
			transparent 130deg,
			rgba(95, 232, 255, 0.09) 150deg,
			transparent 170deg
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

	/* shared section bits */
	.grad {
		background: var(--brand-gradient);
		-webkit-background-clip: text;
		background-clip: text;
		-webkit-text-fill-color: transparent;
	}
	.sec {
		font-family: var(--font-display);
		font-weight: 900;
		font-size: clamp(1.9rem, 4.4vw, 2.6rem);
		line-height: 1.05;
		letter-spacing: -0.01em;
		margin: 0.9rem 0 0.7rem;
		color: var(--text);
	}
	.sec-sub {
		max-width: 60ch;
		margin: 0 0 1.6rem;
		font-size: 1rem;
		color: var(--text-soft);
	}
	.sec-sub.center {
		margin-left: auto;
		margin-right: auto;
		text-align: center;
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
		margin-bottom: 0.4rem;
	}
	.kicker.center {
		justify-content: center;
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

	/* HERO */
	.hero {
		text-align: center;
		padding: 3.2rem 1rem 3.4rem;
	}
	.hero .kicker {
		margin-bottom: 1.4rem;
	}
	.crest {
		display: flex;
		justify-content: center;
		margin-bottom: 1.2rem;
	}
	h1 {
		font-family: var(--font-display);
		font-weight: 900;
		font-size: clamp(2.4rem, 5.6vw, 4.1rem);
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
		letter-spacing: 0.3em;
		color: var(--text-muted);
		margin: 0 0 1.4rem;
	}
	.lede {
		max-width: 640px;
		margin: 0 auto 2rem;
		font-size: 1.1rem;
		color: var(--text-soft);
	}
	.lede code,
	.r-lede code {
		font-family: var(--font-mono);
		font-size: 0.86em;
		color: var(--accent);
	}
	.cta {
		display: flex;
		gap: 0.9rem;
		justify-content: center;
		flex-wrap: wrap;
	}
	.cta.center {
		justify-content: center;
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
		transition:
			transform 0.15s ease,
			box-shadow 0.15s ease;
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
	.trust {
		margin-top: 2rem;
		display: flex;
		gap: 1.6rem;
		justify-content: center;
		flex-wrap: wrap;
		font-family: var(--font-label);
		font-weight: 500;
		font-size: 0.72rem;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-muted);
	}
	.trust b {
		color: var(--text-soft);
	}

	/* CONTRACTS */
	.contracts {
		text-align: center;
		padding: 4rem 1rem;
		border-top: 1px solid var(--border);
	}
	/* CONTRACTS zigzag : cercle à gauche, terminal à droite */
	.c-grid {
		display: grid;
		grid-template-columns: minmax(0, 520px) minmax(0, 480px);
		gap: clamp(1.5rem, 3.5vw, 2.6rem);
		align-items: center;
		max-width: 1040px;
		margin: 2rem auto 0;
	}
	.c-side {
		display: flex;
		flex-direction: column;
		gap: 1.4rem;
		text-align: left;
		min-width: 0;
	}
	/* transmutation circle (alchimie) — aurora, sans or */
	.tmz {
		position: relative;
		width: 1000px;
		max-width: 100%;
		aspect-ratio: 1000 / 660;
		margin: 0;
		max-width: 520px;
		container-type: inline-size;
		--au: var(--vi-300);
	}
	.tmz::before {
		content: '';
		position: absolute;
		left: 50%;
		top: 47%;
		width: 70%;
		aspect-ratio: 1;
		transform: translate(-50%, -50%);
		background: radial-gradient(
			circle,
			color-mix(in srgb, var(--cy-400) 12%, transparent) 0%,
			color-mix(in srgb, var(--vi-400) 13%, transparent) 32%,
			transparent 66%
		);
		filter: blur(10px);
		opacity: var(--bloom-opacity);
		pointer-events: none;
	}
	.field {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		overflow: visible;
	}
	.ring-o {
		fill: none;
		stroke: var(--au);
		stroke-width: 1.3;
		opacity: 0.5;
	}
	.ring-hair {
		fill: none;
		stroke: var(--au);
		stroke-width: 0.6;
		opacity: 0.3;
	}
	.ring-i {
		fill: none;
		stroke: var(--vi-400);
		stroke-width: 1;
		opacity: 0.4;
	}
	.tick {
		fill: none;
		stroke: var(--au);
		stroke-width: 9;
		stroke-dasharray: 1.4 8;
		opacity: 0.4;
	}
	.tick2 {
		fill: none;
		stroke: var(--vi-400);
		stroke-width: 4;
		stroke-dasharray: 1 14;
		opacity: 0.5;
	}
	.geo {
		fill: none;
		stroke-linejoin: round;
	}
	.geo.sq {
		stroke: var(--cy-400);
		stroke-width: 1.2;
		opacity: 0.3;
	}
	.geo.hx {
		stroke: var(--vi-400);
		stroke-width: 1;
		opacity: 0.26;
	}
	.geo.hx2 {
		stroke: var(--pink-400);
		stroke-width: 0.8;
		opacity: 0.16;
	}
	.spoke {
		stroke-width: 1.6;
		opacity: 0.62;
		stroke-linecap: round;
	}
	.spoke.cy {
		stroke: var(--cy-400);
	}
	.spoke.vi {
		stroke: var(--vi-400);
	}
	.spoke.pink {
		stroke: var(--pink-400);
	}
	.node-dot {
		fill: var(--au);
		opacity: 0.85;
	}
	.flow {
		fill: #fff;
	}
	.flow.cy {
		filter: drop-shadow(0 0 5px var(--cy-400));
	}
	.flow.vi {
		filter: drop-shadow(0 0 5px var(--vi-400));
	}
	.flow.pink {
		filter: drop-shadow(0 0 5px var(--pink-400));
	}
	.flow.gold {
		fill: var(--cy-300);
		filter: drop-shadow(0 0 5px var(--cy-400));
	}
	.rune {
		fill: var(--au);
		font-family: var(--font-serif);
		font-weight: 800;
		font-size: 16px;
		opacity: 0.55;
		text-anchor: middle;
		dominant-baseline: central;
	}

	.sigil {
		position: absolute;
		left: 50%;
		top: 47%;
		transform: translate(-50%, -50%);
		width: 15.8%;
		aspect-ratio: 1;
		display: grid;
		place-items: center;
		text-align: center;
	}
	.seal {
		position: absolute;
		inset: 0;
		clip-path: polygon(50% 0, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%);
		background: radial-gradient(72% 72% at 50% 30%, var(--surface-2), var(--surface));
		box-shadow:
			0 0 0 1.5px color-mix(in srgb, var(--cy-400) 78%, transparent),
			0 0 50px -6px color-mix(in srgb, var(--cy-400) 45%, transparent),
			inset 0 0 44px color-mix(in srgb, var(--vi-400) 16%, transparent);
	}
	.sglyph {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
	.sig-in {
		position: relative;
	}
	.sig-k {
		font-family: var(--font-serif);
		font-weight: 800;
		font-size: clamp(1.5rem, 6.9cqw, 2.6rem);
		line-height: 1;
		color: var(--text);
		text-shadow: 0 0 24px color-mix(in srgb, var(--vi-400) 50%, transparent);
	}
	.sig-l {
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: clamp(0.48rem, 1.5cqw, 0.56rem);
		letter-spacing: 0.3em;
		color: var(--accent);
		margin-top: 0.45rem;
	}

	.tnode {
		position: absolute;
		transform: translate(-50%, -50%);
		width: 9cqw;
	}
	.medal {
		position: relative;
		width: 9cqw;
		height: 9cqw;
		display: grid;
		place-items: center;
		border-radius: 50%;
		background: radial-gradient(58% 58% at 50% 34%, var(--surface-2), var(--surface));
		border: 1px solid var(--border);
		box-shadow:
			inset 0 0 24px color-mix(in srgb, var(--bg) 55%, transparent),
			0 14px 34px -14px rgba(6, 3, 20, 0.8);
	}
	.medal::after {
		content: '';
		position: absolute;
		inset: 0.8cqw;
		border-radius: 50%;
		border: 1px dashed;
		opacity: 0.42;
	}
	.tnode.cy .medal::after {
		border-color: var(--cy-400);
	}
	.tnode.vi .medal::after {
		border-color: var(--vi-400);
	}
	.tnode.pink .medal::after {
		border-color: var(--pink-400);
	}
	.medal svg {
		width: 3.9cqw;
		height: 3.9cqw;
	}
	.tnode.cy .el {
		stroke: var(--cy-400);
		filter: drop-shadow(0 0 6px color-mix(in srgb, var(--cy-400) 60%, transparent));
	}
	.tnode.vi .el {
		stroke: var(--vi-400);
		filter: drop-shadow(0 0 6px color-mix(in srgb, var(--vi-400) 60%, transparent));
	}
	.tnode.pink .el {
		stroke: var(--pink-400);
		filter: drop-shadow(0 0 6px color-mix(in srgb, var(--pink-400) 60%, transparent));
	}
	.tnode .txt {
		position: absolute;
		top: 10.5cqw;
		left: 50%;
		transform: translateX(-50%);
		width: 30cqw;
		text-align: center;
	}
	.tnode.top .txt {
		top: auto;
		bottom: 10.5cqw;
	}
	.tnode.l .txt,
	.tnode.r .txt {
		top: 50%;
		bottom: auto;
		transform: translateY(-50%);
		width: 26cqw;
	}
	.tnode.l .txt {
		left: auto;
		right: 10.5cqw;
		text-align: right;
	}
	.tnode.r .txt {
		left: 10.5cqw;
		text-align: left;
	}
	.tnode .nm {
		font-family: var(--font-display);
		font-weight: 700;
		font-size: clamp(0.74rem, 1.55cqw, 0.94rem);
		color: var(--text);
	}
	.tnode .sw {
		font-family: var(--font-mono);
		font-size: clamp(0.56rem, 1.1cqw, 0.66rem);
		line-height: 1.35;
		color: var(--text-soft);
		margin-top: 0.18rem;
	}
	.tnode .jp {
		display: block;
		font-family: var(--font-mono);
		font-weight: 500;
		font-size: 0.5rem;
		letter-spacing: 0.16em;
		color: var(--accent);
		opacity: 0.62;
		margin-top: 0.3rem;
	}
	.legend {
		display: flex;
		gap: 1.4rem;
		justify-content: flex-start;
		flex-wrap: wrap;
		margin-top: 0;
		font-family: var(--font-label);
		font-weight: 500;
		font-size: 0.8rem;
		color: var(--text-muted);
	}
	.legend i {
		display: inline-block;
		width: 12px;
		height: 12px;
		border-radius: 3px;
		margin-right: 0.4rem;
		vertical-align: -1px;
	}
	.swapnote {
		text-align: left;
		max-width: 100%;
		margin: 0;
		background: var(--code-bg);
		border: 1px solid var(--border-strong);
		border-radius: var(--radius);
		padding: 1rem 1.25rem;
		font-family: var(--font-mono);
		font-size: 0.72rem;
		line-height: 1.7;
		color: var(--code-text);
		overflow-x: auto;
	}
	.swapnote .c {
		color: #8b83b3;
	}
	.swapnote .del {
		color: var(--pink-400);
	}
	.swapnote .add {
		color: #4ade9e;
	}

	/* ── Réacteur atome ──────────────────────────────────── */
	.reactor {
		position: relative;
		padding: 3.4rem 0 4rem;
		border-top: 1px solid var(--border);
	}
	/* REACTOR inversé : texte à gauche, atome à droite */
	.r-grid {
		display: grid;
		grid-template-columns: minmax(0, 0.75fr) minmax(0, 1.25fr);
		gap: clamp(1.5rem, 4vw, 3rem);
		align-items: center;
		max-width: 1160px;
		margin: 0 auto;
	}
	.r-head {
		text-align: left;
		margin-bottom: 0;
	}
	.r-tag {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-family: var(--font-mono);
		font-weight: 600;
		font-size: 0.62rem;
		letter-spacing: 0.22em;
		text-transform: uppercase;
		color: var(--accent);
		border: 1px solid var(--border-strong);
		background: color-mix(in srgb, var(--surface) 70%, transparent);
		padding: 0.4rem 0.7rem;
		border-radius: 6px;
	}
	.r-tag i {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--accent);
		box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 22%, transparent);
	}
	.r-head h2 {
		font-family: var(--font-display);
		font-weight: 900;
		font-size: clamp(1.9rem, 4vw, 2.4rem);
		margin: 0.9rem 0 0.4rem;
		color: var(--text);
	}
	.r-lede {
		max-width: 46ch;
		margin: 0;
		font-family: var(--font-mono);
		font-size: 0.82rem;
		color: var(--text-muted);
	}
	.r-lede code {
		color: var(--accent-2);
	}
	.stage {
		position: relative;
		width: 900px;
		max-width: 100%;
		aspect-ratio: 900 / 720;
		margin: 0 auto;
		container-type: inline-size;
	}
	.orb {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		overflow: visible;
	}
	.reticle {
		stroke: var(--border-strong);
		stroke-width: 1;
		stroke-dasharray: 3 5;
	}
	.ell {
		fill: none;
		stroke-width: 1.2;
		opacity: 0.32;
	}
	.ell.a {
		stroke: var(--vi-400);
	}
	.ell.b {
		stroke: var(--cy-400);
	}
	.ell.c {
		stroke: var(--pink-400);
	}
	.spark {
		fill: var(--accent);
		filter: drop-shadow(0 0 5px var(--accent));
	}
	.nuc {
		position: absolute;
		left: 50%;
		top: 50%;
		transform: translate(-50%, -50%);
		width: 21%;
		aspect-ratio: 1;
		display: grid;
		place-items: center;
	}
	.nuc-halo {
		position: absolute;
		inset: -18%;
		border-radius: 50%;
		background: radial-gradient(
			circle,
			color-mix(in srgb, var(--vi-400) 26%, transparent),
			transparent 68%
		);
		animation: nuc-breathe 3.2s ease-in-out infinite;
	}
	@keyframes nuc-breathe {
		0%,
		100% {
			transform: scale(1);
			opacity: 0.8;
		}
		50% {
			transform: scale(1.12);
			opacity: 1;
		}
	}
	.nuc-hex {
		position: absolute;
		inset: 8%;
		clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%);
		background: var(--brand-gradient);
		display: grid;
		place-items: center;
		box-shadow: 0 24px 60px -26px color-mix(in srgb, var(--vi-400) 60%, transparent);
	}
	.nuc-in {
		text-align: center;
		color: #0a0620;
	}
	.nuc-k {
		font-family: var(--font-serif);
		font-weight: 800;
		font-size: clamp(1.2rem, 4.4cqw, 2.5rem);
		line-height: 0.95;
	}
	.nuc-lab {
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: clamp(0.5rem, 1cqw, 0.62rem);
		letter-spacing: 0.22em;
		margin-top: 0.3rem;
	}
	.nuc-z {
		font-family: var(--font-mono);
		font-weight: 500;
		font-size: clamp(0.44rem, 0.85cqw, 0.52rem);
		opacity: 0.75;
		margin-top: 0.25rem;
	}
	.node {
		position: absolute;
		width: 8.5cqw;
		transform: translate(-50%, -50%);
		display: grid;
		place-items: center;
	}
	.node-disc {
		width: 8.5cqw;
		height: 8.5cqw;
		border-radius: 50%;
		display: grid;
		place-items: center;
		color: var(--accent-2);
		background: var(--brand-gradient-soft);
		border: 1px solid var(--border-strong);
		box-shadow:
			0 12px 30px -14px color-mix(in srgb, var(--vi-400) 55%, transparent),
			inset 0 0 20px color-mix(in srgb, var(--vi-400) 12%, transparent);
		transition:
			transform 0.18s ease,
			box-shadow 0.18s ease;
	}
	.node:hover .node-disc {
		transform: scale(1.09);
		box-shadow:
			0 16px 36px -12px color-mix(in srgb, var(--accent) 55%, transparent),
			inset 0 0 22px color-mix(in srgb, var(--accent) 18%, transparent);
	}
	.node-txt {
		position: absolute;
		top: 9.8cqw;
		left: 50%;
		transform: translateX(-50%);
		width: 22cqw;
		text-align: center;
	}
	.node-rk {
		display: block;
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: clamp(0.48rem, 0.95cqw, 0.54rem);
		letter-spacing: 0.14em;
		color: var(--accent);
		opacity: 0.82;
	}
	.node h3 {
		font-family: var(--font-display);
		font-weight: 700;
		font-size: clamp(0.74rem, 1.6cqw, 0.85rem);
		margin: 0.16rem 0 0.1rem;
		color: var(--text);
	}
	.node p {
		margin: 0;
		font-family: var(--font-mono);
		font-size: clamp(0.58rem, 1.2cqw, 0.64rem);
		line-height: 1.3;
		color: var(--text-muted);
	}

	/* HOW */
	.how {
		text-align: center;
		padding: 3.6rem 1rem 4rem;
		border-top: 1px solid var(--border);
	}
	.flux {
		position: relative;
		width: 100%;
		max-width: 1160px;
		aspect-ratio: 1160 / 300;
		margin: 1.8rem auto 0;
		container-type: inline-size;
	}
	.flux-rail {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		overflow: visible;
	}
	.fnode {
		position: absolute;
		transform: translate(-50%, -50%);
		width: 9cqw;
		display: grid;
		place-items: center;
	}
	.fseal {
		position: relative;
		width: 7cqw;
		height: 7cqw;
		display: grid;
		place-items: center;
		filter: drop-shadow(0 8px 20px color-mix(in srgb, var(--fc) 28%, transparent));
		transition: transform 0.18s ease;
	}
	.fnode:hover .fseal {
		transform: scale(1.08);
	}
	.fseal svg {
		width: 100%;
		height: 100%;
		overflow: visible;
	}
	.fk {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		font-family: var(--font-serif);
		font-weight: 700;
		font-size: clamp(0.85rem, 2.9cqw, 1.4rem);
		color: var(--fc);
	}
	.ftxt {
		position: absolute;
		left: 50%;
		transform: translateX(-50%);
		width: 21cqw;
		text-align: center;
	}
	.fnode.b .ftxt {
		top: 8.6cqw;
	}
	.fnode.a .ftxt {
		bottom: 8.6cqw;
	}
	.fn {
		display: block;
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: clamp(0.46rem, 0.9cqw, 0.54rem);
		letter-spacing: 0.14em;
		color: var(--accent);
		opacity: 0.8;
	}
	.ftxt h4 {
		font-family: var(--font-display);
		font-weight: 700;
		font-size: clamp(0.72rem, 1.55cqw, 0.98rem);
		margin: 0.14rem 0;
		color: var(--text);
	}
	.ftxt p {
		margin: 0;
		font-size: clamp(0.56rem, 1.15cqw, 0.84rem);
		line-height: 1.32;
		color: var(--text-soft);
	}

	/* FINAL */
	.final {
		position: relative;
		text-align: center;
		padding: 4.4rem 1rem 4.6rem;
		border-top: 1px solid var(--border);
		overflow: hidden;
	}
	.final-sky {
		position: absolute;
		inset: 0;
		z-index: 0;
		background: radial-gradient(
			60% 120% at 50% 120%,
			color-mix(in srgb, var(--vi-400) 20%, transparent),
			transparent 60%
		);
	}
	.final > * {
		position: relative;
		z-index: 2;
	}
	.sec.big {
		font-size: clamp(2rem, 5vw, 2.9rem);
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

	@media (max-width: 860px) {
		.c-grid,
		.r-grid {
			grid-template-columns: 1fr;
			gap: 2rem;
			max-width: 640px;
		}
		.c-side {
			text-align: center;
		}
		.legend {
			flex-direction: column;
			align-items: center;
			gap: 0.55rem;
		}
		.r-head {
			text-align: center;
		}
		.r-lede {
			max-width: 52ch;
			margin: 0 auto;
		}
		.tmz {
			max-width: 380px;
			margin: 0 auto;
		}
		.tnode.l .txt,
		.tnode.r .txt {
			top: 10.5cqw;
			bottom: auto;
			left: 50%;
			right: auto;
			transform: translateX(-50%);
			width: 24cqw;
			text-align: center;
		}
		.flux {
			aspect-ratio: auto;
			container-type: normal;
			max-width: 480px;
			display: flex;
			flex-direction: column;
			gap: 1.2rem;
		}
		.flux-rail {
			display: none;
		}
		.fnode {
			position: static;
			transform: none;
			width: auto;
			grid-template-columns: auto 1fr;
			gap: 0.9rem;
			align-items: center;
			text-align: left;
		}
		.fseal {
			width: 3rem;
			height: 3rem;
		}
		.fk {
			font-size: 1.15rem;
		}
		.ftxt {
			position: static;
			transform: none;
			width: auto;
			text-align: left;
		}
		.fnode.a .ftxt,
		.fnode.b .ftxt {
			top: auto;
			bottom: auto;
		}
	}
	@media (max-width: 720px) {
		.stage {
			aspect-ratio: auto;
			container-type: normal;
			display: flex;
			flex-direction: column;
			gap: 1.2rem;
			width: 100%;
			max-width: 480px;
			margin: 0 auto;
		}
		.orb,
		.nuc {
			display: none;
		}
		.node {
			position: static;
			transform: none;
			width: auto;
			grid-template-columns: auto 1fr;
			gap: 0.9rem;
			align-items: center;
		}
		.node:hover {
			transform: none;
		}
		.node:hover .node-disc {
			transform: none;
		}
		.node-disc {
			width: 3rem;
			height: 3rem;
		}
		.node-txt {
			position: static;
			transform: none;
			width: auto;
			text-align: left;
		}
	}
</style>
