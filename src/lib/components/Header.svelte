<script>
	import ThemeToggle from './ThemeToggle.svelte';
	import LangSwitch from './LangSwitch.svelte';
	export let lang = 'fr';
	export let onMenu = null;
</script>

<header class="topbar">
	<div class="left">
		{#if onMenu}
			<button class="menu-btn" on:click={onMenu} aria-label="Menu">☰</button>
		{/if}
		<a class="logo" href={'/' + lang + '/overview/introduction'}>
			<span class="crown">♛</span>
			<span class="name brand-text">Herrscher</span>
		</a>
	</div>
	<div class="right">
		<LangSwitch {lang} />
		<a class="gh" href="https://github.com/Herrscherd/herrscher" target="_blank" rel="noreferrer">GitHub ↗</a>
		<ThemeToggle />
	</div>
</header>

<style>
	.topbar {
		position: sticky;
		top: 0;
		z-index: 50;
		height: 62px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 1.4rem;
		background: color-mix(in srgb, var(--bg) 82%, transparent);
		backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--border);
	}
	.left,
	.right {
		display: flex;
		align-items: center;
		gap: 1rem;
	}
	.logo {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 1.15rem;
	}
	.crown {
		color: var(--gold-500);
		font-size: 1.2rem;
	}
	.gh {
		font-size: 0.85rem;
		font-weight: 600;
		color: var(--text-soft);
	}
	.gh:hover {
		color: var(--accent);
	}
	.menu-btn {
		display: none;
		background: none;
		border: none;
		font-size: 1.3rem;
		cursor: pointer;
		color: var(--text);
	}
	@media (max-width: 900px) {
		.menu-btn {
			display: block;
		}
		.gh {
			display: none;
		}
	}
</style>
