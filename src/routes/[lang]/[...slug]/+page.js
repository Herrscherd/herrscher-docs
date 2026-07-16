import { langs, orderedSlugs } from '$lib/nav.js';

export const prerender = true;

export function entries() {
	const out = [];
	for (const lang of langs) {
		for (const slug of orderedSlugs) {
			out.push({ lang, slug });
		}
	}
	return out;
}

export function load({ params }) {
	return { lang: params.lang, slug: params.slug };
}
