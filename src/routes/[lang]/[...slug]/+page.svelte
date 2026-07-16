<script>
	import { page } from '$app/stores';
	import { titleFor } from '$lib/nav.js';
	import DocTopic from '$lib/components/DocTopic.svelte';

	// All content is bundled eagerly; the docs set is small and this keeps
	// navigation instant with no per-page async import.
	const modules = import.meta.glob('/src/content/**/*.svx', { eager: true });

	$: lang = $page.params.lang;
	$: slug = $page.params.slug;
	$: mod = modules['/src/content/' + lang + '/' + slug + '.svx'];
	$: Comp = mod ? mod.default : null;
</script>

<svelte:head>
	<title>{titleFor(slug, lang)} · Herrscher</title>
</svelte:head>

{#if Comp}
	<DocTopic {slug} {lang} />
	<svelte:component this={Comp} />
{:else}
	<article class="prose">
		<h1>404</h1>
		<p>Page introuvable : <code>{lang}/{slug}</code></p>
	</article>
{/if}
