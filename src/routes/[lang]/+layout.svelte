<script>
	import { page } from '$app/stores';
	import Header from '$lib/components/Header.svelte';
	import Sidebar from '$lib/components/Sidebar.svelte';
	import Toc from '$lib/components/Toc.svelte';
	import LangSwitch from '$lib/components/LangSwitch.svelte';
	import { ui, neighbors, titleFor } from '$lib/nav.js';

	export let data;
	$: lang = data.lang;
	$: t = ui[lang];
	$: slug = $page.params.slug || '';
	$: nb = neighbors(slug);

	let drawer = false;
	const closeDrawer = () => (drawer = false);
</script>

<Header {lang} onMenu={() => (drawer = !drawer)} />

<div class="shell">
	<aside class="col-side" class:open={drawer}>
		<Sidebar {lang} current={slug} onNavigate={closeDrawer} />
	</aside>
	{#if drawer}
		<div class="scrim" on:click={closeDrawer} role="presentation"></div>
	{/if}

	<main class="col-main">
		<slot />

		<nav class="pager">
			{#if nb.prev}
				<a class="pager-link prev" href={'/' + lang + '/' + nb.prev}>
					<span class="pager-dir">← {t.prev}</span>
					<span class="pager-title">{titleFor(nb.prev, lang)}</span>
				</a>
			{:else}
				<span></span>
			{/if}
			{#if nb.next}
				<a class="pager-link next" href={'/' + lang + '/' + nb.next}>
					<span class="pager-dir">{t.next} →</span>
					<span class="pager-title">{titleFor(nb.next, lang)}</span>
				</a>
			{/if}
		</nav>
	</main>

	<aside class="col-toc">
		<Toc label={t.onThisPage} />
	</aside>
</div>

<footer class="doc-foot">
	<a class="foot-home" href="/">Herrscher <span class="foot-jp">支配者</span></a>
	<div class="foot-right">
		<LangSwitch {lang} />
		<span class="foot-sep">·</span>
		<a href="https://github.com/Herrscherd/herrscher" target="_blank" rel="noreferrer">GitHub</a>
		<span class="foot-sep">·</span>
		<span class="foot-mit">MIT</span>
	</div>
</footer>

<style>
	.shell {
		display: grid;
		grid-template-columns: var(--sidebar-w) minmax(0, 1fr) var(--toc-w);
		gap: 2.5rem;
		max-width: var(--maxw);
		margin: 0 auto;
		padding: 2rem 1.6rem 5rem;
		align-items: start;
	}
	.col-side {
		position: sticky;
		top: 78px;
		max-height: calc(100vh - 90px);
		overflow-y: auto;
	}
	.col-main {
		min-width: 0;
	}
	.pager {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		margin-top: 4rem;
		padding-top: 1.6rem;
		border-top: 1px solid var(--border);
	}
	.pager-link {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		padding: 0.9rem 1.1rem;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		max-width: 48%;
		transition:
			border-color 0.15s ease,
			transform 0.15s ease;
	}
	.pager-link.next {
		text-align: right;
		margin-left: auto;
	}
	.pager-link:hover {
		border-color: var(--accent);
		transform: translateY(-2px);
	}
	.pager-dir {
		font-size: 0.75rem;
		color: var(--text-muted);
	}
	.pager-title {
		font-weight: 600;
		color: var(--text);
	}
	.doc-foot {
		max-width: var(--maxw);
		margin: 0 auto;
		padding: 1.5rem 1.6rem 2.5rem;
		border-top: 1px solid var(--border);
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 0.8rem;
		font-size: 0.85rem;
		color: var(--text-muted);
	}
	.foot-home {
		display: inline-flex;
		align-items: baseline;
		gap: 0.45rem;
		font-family: var(--font-display);
		font-weight: 900;
		color: var(--text-soft);
	}
	.foot-home:hover {
		color: var(--accent);
	}
	.foot-jp {
		font-family: var(--font-label);
		font-size: 0.72rem;
		font-weight: 600;
		letter-spacing: 0.18em;
		color: var(--accent);
		opacity: 0.75;
	}
	.foot-right {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
	}
	.foot-right a:hover {
		color: var(--accent);
	}
	.foot-sep {
		opacity: 0.4;
	}
	.scrim {
		display: none;
	}
	@media (max-width: 1100px) {
		.shell {
			grid-template-columns: var(--sidebar-w) minmax(0, 1fr);
		}
		.col-toc {
			display: none;
		}
	}
	@media (max-width: 900px) {
		.shell {
			grid-template-columns: minmax(0, 1fr);
		}
		.col-side {
			position: fixed;
			top: 62px;
			left: 0;
			bottom: 0;
			width: 82vw;
			max-width: 320px;
			background: var(--bg);
			border-right: 1px solid var(--border);
			padding: 1.4rem 1rem;
			transform: translateX(-100%);
			transition: transform 0.2s ease;
			z-index: 40;
		}
		.col-side.open {
			transform: translateX(0);
		}
		.scrim {
			display: block;
			position: fixed;
			inset: 62px 0 0 0;
			background: rgba(0, 0, 0, 0.4);
			z-index: 30;
		}
	}
</style>
