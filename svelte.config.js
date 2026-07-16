import adapter from '@sveltejs/adapter-static';
import { mdsvex } from 'mdsvex';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { fileURLToPath } from 'node:url';

const layoutPath = fileURLToPath(new URL('./src/lib/components/MdLayout.svelte', import.meta.url));

// After markdown -> HTML, the Svelte compiler still parses the output: a literal {
// starts an expression and < a tag. The hast stringifier already escapes <, > and &
// in text nodes (so prose/inline-code angles reach Svelte as &lt;/&gt; and render as
// text) — but it leaves { and } untouched because they are not HTML-special, and
// Svelte then chokes on them. Emitting entities via a `raw` node does not work:
// mdsvex re-escapes the ampersand, so &#123; would display as the literal "&#123;".
// Instead we park each brace on a private-use placeholder the stringifier passes
// through verbatim, then a post-mdsvex preprocessor swaps it for the entity the
// Svelte compiler renders as a literal brace. Fenced code lives in `element` nodes
// and is untouched here; MdLayout reads its textContent, which decodes fine.
const LBRACE = String.fromCharCode(0xe000);
const RBRACE = String.fromCharCode(0xe001);

function rehypeParkCurlies() {
	const walk = (node) => {
		if (!node.children) return;
		for (const child of node.children) {
			if (child.type === 'text' && /[{}]/.test(child.value)) {
				child.value = child.value.replace(/{/g, LBRACE).replace(/}/g, RBRACE);
			} else {
				walk(child);
			}
		}
	};
	return (tree) => walk(tree);
}

// Runs after mdsvex: turn the parked placeholders into numeric entities. The Svelte
// compiler renders &#123;/&#125; as literal braces instead of parsing an expression.
const unparkCurlies = {
	name: 'unpark-curlies',
	markup: ({ content }) => ({
		code: content.split(LBRACE).join('&#123;').split(RBRACE).join('&#125;')
	})
};

/** @type {import('mdsvex').MdsvexOptions} */
const mdsvexConfig = {
	extensions: ['.svx'],
	rehypePlugins: [rehypeParkCurlies],
	layout: {
		_: layoutPath
	}
};

/** @type {import('@sveltejs/kit').Config} */
const config = {
	extensions: ['.svelte', '.svx'],
	preprocess: [vitePreprocess(), mdsvex(mdsvexConfig), unparkCurlies],
	kit: {
		adapter: adapter({
			fallback: '404.html'
		}),
		prerender: {
			handleHttpError: 'warn',
			handleMissingId: 'warn'
		}
	}
};

export default config;
