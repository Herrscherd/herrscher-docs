<script>
	import { Handle, Position } from '@xyflow/svelte';

	let { data } = $props();
	const Icon = $derived(data.icon);
	const kind = $derived(data.kind ?? 'default');
</script>

<div class="fnode {kind}" style="--c:{data.c}">
	<Handle type="target" position={Position.Top} />
	<Handle type="target" position={Position.Left} />
	{#if data.badge != null}
		<span class="badge">{data.badge}</span>
	{:else if Icon}
		<span class="ico"><Icon size={19} strokeWidth={1.8} /></span>
	{/if}
	<span class="txt">
		<b>{data.title}</b>
		{#if data.sub}<i>{data.sub}</i>{/if}
	</span>
	<Handle type="source" position={Position.Bottom} />
	<Handle type="source" position={Position.Right} />
</div>

<style>
	.fnode {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		width: 190px;
		padding: 0.7rem 0.85rem;
		border-radius: 13px;
		background: linear-gradient(
			180deg,
			color-mix(in srgb, var(--c) 12%, var(--surface)),
			var(--surface)
		);
		border: 1px solid color-mix(in srgb, var(--c) 55%, var(--border));
		box-shadow:
			inset 0 0 16px color-mix(in srgb, var(--c) 12%, transparent),
			0 12px 26px -16px color-mix(in srgb, var(--c) 70%, transparent);
		color: var(--text);
		font-family: var(--font-sans);
		text-align: left;
	}
	.ico,
	.badge {
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		flex-shrink: 0;
		border-radius: 9px;
		color: var(--c);
		background: color-mix(in srgb, var(--c) 14%, transparent);
		border: 1px solid color-mix(in srgb, var(--c) 40%, transparent);
	}
	.badge {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 0.95rem;
	}
	.txt {
		display: flex;
		flex-direction: column;
		min-width: 0;
		line-height: 1.15;
	}
	.txt b {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 0.92rem;
	}
	.txt i {
		font-style: normal;
		font-family: var(--font-mono);
		font-size: 0.68rem;
		color: var(--text-muted);
		margin-top: 0.15rem;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	/* the sovereign root */
	.fnode.host {
		width: 210px;
		background: linear-gradient(
			180deg,
			color-mix(in srgb, var(--c) 20%, var(--surface)),
			var(--surface)
		);
		border-color: color-mix(in srgb, var(--c) 70%, var(--border));
	}
	.fnode.host .txt b {
		font-size: 1rem;
	}

	/* start / terminal pills for state diagrams */
	.fnode.start,
	.fnode.terminal {
		width: auto;
		min-width: 0;
		justify-content: center;
		border-radius: 999px;
		padding: 0.5rem 1.1rem;
	}
	.fnode.terminal {
		border-style: dashed;
	}

	/* contracts = the authority: brand-gradient hairline */
	.fnode.contract {
		width: 210px;
		justify-content: center;
		text-align: center;
		background: linear-gradient(
			180deg,
			color-mix(in srgb, var(--vi-400) 16%, var(--surface)),
			var(--surface)
		);
		border: 1px solid transparent;
		background-origin: border-box;
		box-shadow:
			inset 0 0 22px color-mix(in srgb, var(--vi-400) 16%, transparent),
			0 16px 34px -18px color-mix(in srgb, var(--vi-400) 80%, transparent);
		position: relative;
	}
	.fnode.contract::before {
		content: '';
		position: absolute;
		inset: -1px;
		border-radius: 14px;
		padding: 1px;
		background: var(--brand-gradient);
		-webkit-mask:
			linear-gradient(#000 0 0) content-box,
			linear-gradient(#000 0 0);
		mask:
			linear-gradient(#000 0 0) content-box,
			linear-gradient(#000 0 0);
		-webkit-mask-composite: xor;
		mask-composite: exclude;
		pointer-events: none;
	}
	.fnode.contract .ico {
		color: var(--vi-400);
		background: color-mix(in srgb, var(--vi-400) 14%, transparent);
		border-color: color-mix(in srgb, var(--vi-400) 40%, transparent);
	}

	/* Svelte Flow handles — invisible anchors */
	:global(.fnode .svelte-flow__handle) {
		width: 6px;
		height: 6px;
		background: var(--c, var(--accent));
		border: none;
		opacity: 0;
	}
</style>
