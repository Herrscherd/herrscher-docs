<script>
	import { sections } from '$lib/nav.js';
	import { iconFor, sectionMetaFor } from '$lib/icons.js';
	export let lang = 'fr';
	export let current = '';
	export let onNavigate = () => {};
</script>

<nav class="sidebar">
	{#each sections as section (section[lang])}
		{@const meta = sectionMetaFor(section.items[0].slug)}
		<div class="group">
			<div class="group-title">
				<span class="group-ico"
					><svelte:component this={meta.icon} size={14} strokeWidth={2} /></span
				>
				{section[lang]}
			</div>
			<ul>
				{#each section.items as item (item.slug)}
					<li>
						<a
							href={'/' + lang + '/' + item.slug}
							class:active={current === item.slug}
							on:click={onNavigate}
						>
							<span class="item-ico"
								><svelte:component this={iconFor(item.slug)} size={15} strokeWidth={1.8} /></span
							>
							<span class="item-lbl">{item[lang]}</span>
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
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-family: var(--font-display);
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text-muted);
		margin-bottom: 0.55rem;
		padding-left: 0.55rem;
	}
	.group-ico {
		display: grid;
		place-items: center;
		color: var(--accent);
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	li a {
		display: flex;
		align-items: center;
		gap: 0.55rem;
		padding: 0.34rem 0.7rem;
		border-radius: 8px;
		color: var(--text-soft);
		border-left: 2px solid transparent;
		transition:
			background 0.12s ease,
			color 0.12s ease;
	}
	.item-ico {
		display: grid;
		place-items: center;
		flex-shrink: 0;
		color: var(--text-muted);
		transition: color 0.12s ease;
	}
	.item-lbl {
		min-width: 0;
	}
	li a:hover {
		background: var(--surface-2);
		color: var(--text);
	}
	li a:hover .item-ico {
		color: var(--accent-2);
	}
	li a.active {
		color: var(--accent);
		background: var(--brand-gradient-soft);
		border-left-color: var(--accent);
		font-weight: 600;
	}
	li a.active .item-ico {
		color: var(--accent);
	}
</style>
