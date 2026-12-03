<script>
	import { sections } from '$lib/nav.js';
	import { iconFor, sectionMetaFor, sectionOf } from '$lib/icons.js';

	export let slug = '';
	export let lang = 'fr';

	$: meta = sectionMetaFor(slug);
	$: PageIcon = iconFor(slug);
	$: section = sections.find((s) => sectionOf(s.items[0].slug) === sectionOf(slug));
	$: idx = section ? section.items.findIndex((i) => i.slug === slug) : -1;
	$: total = section ? section.items.length : 0;
	$: pos = idx >= 0 ? String(idx + 1).padStart(2, '0') : '';
</script>

{#if section}
	<div class="topic" style="--sc:{meta.c}">
		<span class="topic-chip"><svelte:component this={PageIcon} size={22} strokeWidth={1.7} /></span>
		<span class="topic-meta">
			<span class="topic-sec">
				{section[lang]}{#if meta.jp}<b> · {meta.jp}</b>{/if}
			</span>
			{#if pos}<span class="topic-pos">{pos} <i>/</i> {String(total).padStart(2, '0')}</span>{/if}
		</span>
	</div>
{/if}

<style>
	.topic {
		display: flex;
		align-items: center;
		gap: 0.85rem;
		margin-bottom: 1.4rem;
	}
	.topic-chip {
		display: grid;
		place-items: center;
		width: 2.6rem;
		height: 2.6rem;
		border-radius: 13px;
		flex-shrink: 0;
		color: var(--sc);
		background: var(--brand-gradient-soft);
		border: 1px solid color-mix(in srgb, var(--sc) 45%, var(--border));
		box-shadow:
			inset 0 0 18px color-mix(in srgb, var(--sc) 14%, transparent),
			0 10px 24px -14px color-mix(in srgb, var(--sc) 60%, transparent);
	}
	.topic-meta {
		display: flex;
		align-items: baseline;
		gap: 0.7rem;
		flex-wrap: wrap;
	}
	.topic-sec {
		font-family: var(--font-label);
		font-weight: 700;
		font-size: 0.74rem;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--sc);
	}
	.topic-sec b {
		font-weight: 500;
		opacity: 0.7;
	}
	.topic-pos {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		letter-spacing: 0.1em;
		color: var(--text-muted);
	}
	.topic-pos i {
		opacity: 0.5;
		font-style: normal;
	}
</style>
