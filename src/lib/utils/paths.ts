import { resolve } from '$app/paths';

/** The folder the site is served from: `/reasonBoard-website` on GitHub Pages, empty at a domain root. */
const base = resolve('').replace(/\/$/, '');

/** `/es/guide` → `/reasonBoard-website/es/guide`. Every internal URL needs this. */
export function withBase(path: string): string {
	return base + path;
}

/** `/reasonBoard-website/es/guide` → `/es/guide`. Use it before reading a locale from a URL. */
export function withoutBase(pathname: string): string {
	const inBase = pathname === base || pathname.startsWith(`${base}/`);
	return (inBase ? pathname.slice(base.length) : pathname) || '/';
}
