// Language preference: remembered choice wins, else browser language, else FR.
// Client-only (reads localStorage / navigator); safe no-op during SSR.

export const LANGS = ['fr', 'en'];

export function preferredLang() {
	if (typeof window === 'undefined') return 'fr';
	try {
		const saved = localStorage.getItem('lang');
		if (saved === 'fr' || saved === 'en') return saved;
	} catch {
		// localStorage may be unavailable (private mode) — fall through to navigator.
	}
	const nav = (navigator.language || navigator.languages?.[0] || 'fr').toLowerCase();
	return nav.startsWith('fr') ? 'fr' : 'en';
}

export function rememberLang(lang) {
	if (typeof window === 'undefined') return;
	try {
		localStorage.setItem('lang', lang);
	} catch {
		// ignore — remembering is best-effort.
	}
}
