<script>
	import { onMount } from 'svelte';

	let container;
	// holders we own: { el, source }
	let diagrams = [];
	let mermaidLib = null;

	function themeName() {
		return document.documentElement.getAttribute('data-theme') === 'light' ? 'neutral' : 'dark';
	}

	async function ensureMermaid() {
		if (!mermaidLib) mermaidLib = (await import('mermaid')).default;
		return mermaidLib;
	}

	function configure(mermaid) {
		const dark = themeName() === 'dark';
		mermaid.initialize({
			startOnLoad: false,
			theme: 'base',
			securityLevel: 'loose',
			fontFamily: "'Chakra Petch', system-ui, sans-serif",
			flowchart: { curve: 'basis', htmlLabels: true, padding: 16, nodeSpacing: 46, rankSpacing: 60 },
			sequence: { useMaxWidth: true, mirrorActors: false, actorMargin: 60, boxMargin: 12 },
			themeVariables: {
				fontSize: '16px',
				// nodes
				primaryColor: dark ? '#181232' : '#f4f2fd',
				primaryBorderColor: dark ? '#5fe8ff' : '#8257e6',
				primaryTextColor: dark ? '#f2f0ff' : '#171331',
				secondaryColor: dark ? '#1a1140' : '#efeafd',
				secondaryBorderColor: '#b18bff',
				secondaryTextColor: dark ? '#f2f0ff' : '#171331',
				tertiaryColor: dark ? '#241432' : '#fdeef7',
				tertiaryBorderColor: '#ff8ad0',
				tertiaryTextColor: dark ? '#f2f0ff' : '#171331',
				// edges + labels
				lineColor: dark ? '#8f7fff' : '#8257e6',
				edgeLabelBackground: dark ? '#110c26' : '#ffffff',
				// clusters / subgraphs
				clusterBkg: dark ? 'rgba(95,232,255,0.05)' : 'rgba(130,87,230,0.06)',
				clusterBorder: dark ? '#362a63' : '#d6cff0',
				// sequence diagrams
				actorBkg: dark ? '#181232' : '#f4f2fd',
				actorBorder: dark ? '#5fe8ff' : '#8257e6',
				actorTextColor: dark ? '#f2f0ff' : '#171331',
				signalColor: dark ? '#c6bfe6' : '#453f66',
				signalTextColor: dark ? '#c6bfe6' : '#453f66',
				labelBoxBkgColor: dark ? '#1a1140' : '#efeafd',
				labelBoxBorderColor: '#b18bff',
				noteBkgColor: dark ? '#241432' : '#fdeef7',
				noteBorderColor: '#ff8ad0',
				noteTextColor: dark ? '#f2f0ff' : '#171331'
			}
		});
	}

	async function firstRender() {
		if (!container) return;
		const pres = container.querySelectorAll('pre.language-mermaid, pre > code.language-mermaid');
		const targets = [];
		pres.forEach((n) => {
			const pre = n.tagName === 'PRE' ? n : n.closest('pre');
			if (pre && !targets.includes(pre)) targets.push(pre);
		});
		if (targets.length === 0) return;

		const mermaid = await ensureMermaid();
		configure(mermaid);

		for (const pre of targets) {
			const source = pre.textContent || '';
			const holder = document.createElement('div');
			holder.className = 'mermaid-block';
			pre.replaceWith(holder);
			diagrams.push({ el: holder, source });
		}
		await paint();
	}

	async function paint() {
		if (diagrams.length === 0) return;
		const mermaid = await ensureMermaid();
		configure(mermaid);
		for (let i = 0; i < diagrams.length; i++) {
			const { el, source } = diagrams[i];
			try {
				const { svg } = await mermaid.render('mmd-' + i + '-' + Math.random().toString(36).slice(2), source);
				el.innerHTML = svg;
			} catch (e) {
				el.innerHTML = '<pre style="text-align:left">' + source + '</pre>';
				console.error('mermaid render failed', e);
			}
		}
	}

	onMount(() => {
		firstRender();
		const obs = new MutationObserver((muts) => {
			for (const m of muts) {
				if (m.attributeName === 'data-theme') paint();
			}
		});
		obs.observe(document.documentElement, { attributes: true });
		return () => obs.disconnect();
	});
</script>

<article class="prose" bind:this={container}>
	<slot />
</article>
