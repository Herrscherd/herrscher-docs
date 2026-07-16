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
		const theme = themeName();
		mermaid.initialize({
			startOnLoad: false,
			theme,
			securityLevel: 'loose',
			fontFamily: "'Chakra Petch', system-ui, sans-serif",
			themeVariables: {
				primaryColor: theme === 'dark' ? '#181232' : '#f2f0fb',
				primaryBorderColor: '#5fe8ff',
				primaryTextColor: theme === 'dark' ? '#f2f0ff' : '#171331',
				lineColor: '#b18bff',
				secondaryColor: theme === 'dark' ? '#110c26' : '#ffffff',
				tertiaryColor: theme === 'dark' ? '#0b0820' : '#efeefa',
				fontSize: '15px'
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
