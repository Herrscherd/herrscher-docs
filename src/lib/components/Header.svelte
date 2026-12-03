<script>
	import ThemeToggle from './ThemeToggle.svelte';
	import LangSwitch from './LangSwitch.svelte';
	import Emblem from './Emblem.svelte';
	import { Menu } from '@lucide/svelte';
	export let lang = 'fr';
	export let onMenu = null;
</script>

<header class="topbar">
	<div class="left">
		{#if onMenu}
			<button class="menu-btn" on:click={onMenu} aria-label="Menu"><Menu size={20} /></button>
		{/if}
		<a class="logo" href="/" aria-label="Accueil">
			<Emblem size={30} wings={false} />
			<span class="name brand-text">Herrscher</span>
			<span class="jp">ヘルシャー</span>
		</a>
	</div>
	<div class="right">
		<LangSwitch {lang} />
		<a
			class="gh"
			href="https://github.com/Herrscherd/herrscher"
			target="_blank"
			rel="noreferrer"
			aria-label="GitHub"
		>
			<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
				<path
					d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.4-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5Z"
				/>
			</svg>
		</a>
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
		background: color-mix(in srgb, var(--bg) 78%, transparent);
		backdrop-filter: blur(14px);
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
		gap: 0.55rem;
		font-family: var(--font-display);
		font-weight: 900;
		font-size: 1.15rem;
		letter-spacing: 0.01em;
	}
	.jp {
		font-family: var(--font-label);
		font-size: 0.62rem;
		font-weight: 600;
		letter-spacing: 0.24em;
		color: var(--accent);
		opacity: 0.8;
		align-self: center;
	}
	.gh {
		display: grid;
		place-items: center;
		color: var(--text-soft);
	}
	.gh:hover {
		color: var(--accent);
	}
	.menu-btn {
		display: none;
		background: none;
		border: none;
		cursor: pointer;
		color: var(--text);
		padding: 0;
	}
	@media (max-width: 900px) {
		.menu-btn {
			display: grid;
			place-items: center;
		}
		.jp {
			display: none;
		}
	}
</style>
