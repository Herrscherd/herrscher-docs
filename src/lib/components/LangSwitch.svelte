<script>
	import { page } from '$app/stores';
	import { rememberLang } from '$lib/lang.js';
	export let lang = 'fr';

	// swap the leading /fr or /en of the current path, keeping the rest.
	function href(to) {
		const path = $page.url.pathname;
		const rest = path.replace(/^\/(fr|en)/, '');
		return '/' + to + rest;
	}
</script>

<div class="lang" role="group" aria-label="Language">
	<a class:active={lang === 'fr'} href={href('fr')} on:click={() => rememberLang('fr')}>FR</a>
	<span>·</span>
	<a class:active={lang === 'en'} href={href('en')} on:click={() => rememberLang('en')}>EN</a>
</div>

<style>
	.lang {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		font-size: 0.82rem;
		font-weight: 600;
		color: var(--text-muted);
	}
	.lang a {
		color: var(--text-muted);
		padding: 0.1rem 0.15rem;
	}
	.lang a.active {
		color: var(--accent);
	}
</style>
