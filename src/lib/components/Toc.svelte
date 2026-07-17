<script>
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	export let label = 'Sur cette page';

	let items = [];
	let active = '';

	function slugify(t) {
		return t
			.toLowerCase()
			.replace(/[^\w\s-]/g, '')
			.trim()
			.replace(/\s+/g, '-');
	}

	function build() {
		const article = document.querySelector('article.prose');
		if (!article) return;
		const hs = article.querySelectorAll('h2, h3');
		const list = [];
		const used = Object.create(null);
		hs.forEach((h) => {
			if (!h.id || used[h.id]) {
				const base = slugify(h.textContent) || 'section';
				let id = base;
				let n = 2;
				while (used[id]) id = `${base}-${n++}`;
				h.id = id;
			}
			used[h.id] = true;
			list.push({ id: h.id, text: h.textContent, level: h.tagName === 'H3' ? 3 : 2 });
		});
		items = list;
	}

	let observer;
	function observe() {
		if (observer) observer.disconnect();
		// Track every heading's visibility and light up the topmost visible one,
		// not whichever entry the observer happened to report last.
		const visible = Object.create(null);
		observer = new IntersectionObserver(
			(entries) => {
				for (const e of entries) {
					if (e.isIntersecting) visible[e.target.id] = true;
					else delete visible[e.target.id];
				}
				const top = items.find((it) => visible[it.id]);
				if (top) active = top.id;
			},
			{ rootMargin: '-80px 0px -70% 0px' }
		);
		document
			.querySelectorAll('article.prose h2, article.prose h3')
			.forEach((h) => observer.observe(h));
	}

	onMount(() => {
		const rebuild = () => {
			setTimeout(() => {
				build();
				observe();
			}, 60);
		};
		rebuild();
		const unsub = page.subscribe(() => rebuild());
		return () => {
			unsub();
			observer?.disconnect();
		};
	});
</script>

{#if items.length > 1}
	<aside class="toc">
		<div class="toc-title">{label}</div>
		<ul>
			{#each items as it (it.id)}
				<li class:sub={it.level === 3}>
					<a href={'#' + it.id} class:active={active === it.id}>{it.text}</a>
				</li>
			{/each}
		</ul>
	</aside>
{/if}

<style>
	.toc {
		position: sticky;
		top: 90px;
		font-size: 0.82rem;
		max-height: calc(100vh - 110px);
		overflow-y: auto;
	}
	.toc-title {
		font-family: var(--font-display);
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--text-muted);
		margin-bottom: 0.6rem;
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
		border-left: 1px solid var(--border);
	}
	li a {
		display: block;
		padding: 0.22rem 0 0.22rem 0.8rem;
		margin-left: -1px;
		border-left: 2px solid transparent;
		color: var(--text-muted);
		line-height: 1.4;
	}
	li.sub a {
		padding-left: 1.5rem;
	}
	li a:hover {
		color: var(--text);
	}
	li a.active {
		color: var(--accent);
		border-left-color: var(--accent);
	}
</style>
