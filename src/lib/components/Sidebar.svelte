<script>
	import { sections } from '$lib/nav.js';
	export let lang = 'fr';
	export let current = '';
	export let onNavigate = () => {};
</script>

<nav class="sidebar">
	{#each sections as section}
		<div class="group">
			<div class="group-title">{section[lang]}</div>
			<ul>
				{#each section.items as item}
					<li>
						<a
							href={'/' + lang + '/' + item.slug}
							class:active={current === item.slug}
							on:click={onNavigate}
						>
							{item[lang]}
						</a>
					</li>
				{/each}
			</ul>
		</div>
	{/each}
</nav>

<style>
	.sidebar {
		font-size: 0.9rem;
		padding-bottom: 4rem;
	}
	.group {
		margin-bottom: 1.5rem;
	}
	.group-title {
		font-family: var(--font-display);
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text-muted);
		margin-bottom: 0.5rem;
		padding-left: 0.75rem;
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	li a {
		display: block;
		padding: 0.32rem 0.75rem;
		border-radius: 8px;
		color: var(--text-soft);
		border-left: 2px solid transparent;
		transition: background 0.12s ease, color 0.12s ease;
	}
	li a:hover {
		background: var(--surface-2);
		color: var(--text);
	}
	li a.active {
		color: var(--accent);
		background: var(--brand-gradient-soft);
		border-left-color: var(--accent);
		font-weight: 600;
	}
</style>
