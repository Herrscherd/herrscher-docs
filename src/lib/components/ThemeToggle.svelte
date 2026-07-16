<script>
	import { onMount } from 'svelte';
	let theme = 'dark';

	onMount(() => {
		theme = document.documentElement.getAttribute('data-theme') || 'dark';
	});

	function toggle() {
		theme = theme === 'dark' ? 'light' : 'dark';
		document.documentElement.setAttribute('data-theme', theme);
		try {
			localStorage.setItem('theme', theme);
		} catch (e) {
			/* ignore */
		}
	}
</script>

<button class="theme-toggle" on:click={toggle} aria-label="Toggle theme" title="Thème clair / sombre">
	{#if theme === 'dark'}
		☀️
	{:else}
		🌙
	{/if}
</button>

<style>
	.theme-toggle {
		background: var(--surface-2);
		border: 1px solid var(--border);
		border-radius: 10px;
		width: 38px;
		height: 38px;
		font-size: 1rem;
		cursor: pointer;
		display: grid;
		place-items: center;
		transition: border-color 0.15s ease, transform 0.15s ease;
	}
	.theme-toggle:hover {
		border-color: var(--accent);
		transform: translateY(-1px);
	}
</style>
