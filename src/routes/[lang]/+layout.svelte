<script>
	import { page } from '$app/stores';
	import Header from '$lib/components/Header.svelte';
	import Sidebar from '$lib/components/Sidebar.svelte';
	import Toc from '$lib/components/Toc.svelte';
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
		transition: border-color 0.15s ease, transform 0.15s ease;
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
