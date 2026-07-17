<script>
	import { onMount } from 'svelte';
	import { Sun, Moon } from '@lucide/svelte';
	let theme = 'dark';

	onMount(() => {
		theme = document.documentElement.getAttribute('data-theme') || 'dark';
	});

	function toggle() {
		theme = theme === 'dark' ? 'light' : 'dark';
		document.documentElement.setAttribute('data-theme', theme);
		try {
			localStorage.setItem('theme', theme);
		} catch {
			/* ignore */
		}
	}
</script>

<button
	class="theme-toggle"
	on:click={toggle}
	aria-label="Toggle theme"
	title="Thème clair / sombre"
>
	{#if theme === 'dark'}
		<Sun size={17} />
	{:else}
		<Moon size={17} />
	{/if}
</button>

<style>
	.theme-toggle {
		background: var(--surface-2);
		border: 1px solid var(--border);
		border-radius: 10px;
		width: 38px;
		height: 38px;
		cursor: pointer;
		display: grid;
		place-items: center;
		color: var(--text-soft);
		transition:
			border-color 0.15s ease,
			transform 0.15s ease,
			color 0.15s ease;
	}
	.theme-toggle:hover {
		border-color: var(--accent);
		color: var(--accent);
		transform: translateY(-1px);
	}
</style>
