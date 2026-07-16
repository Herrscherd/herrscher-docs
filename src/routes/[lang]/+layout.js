import { error } from '@sveltejs/kit';
import { langs } from '$lib/nav.js';

export const prerender = true;

export function load({ params }) {
	if (!langs.includes(params.lang)) throw error(404, 'Unknown language');
	return { lang: params.lang };
}
