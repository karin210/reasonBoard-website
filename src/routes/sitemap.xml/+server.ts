import type { RequestHandler } from './$types';
import { defaultLocale, locales, localizePath, type Locale } from '#lib/i18n/locales';
import { withBase } from '#lib/utils/paths';

const paths = ['/', '/guide'];

export const prerender = true;

export const GET: RequestHandler = ({ url }) => {
	const href = (path: string, locale: Locale) => url.origin + withBase(localizePath(path, locale));
	const alternate = (hreflang: string, target: string) =>
		`\t\t<xhtml:link rel="alternate" hreflang="${hreflang}" href="${target}"/>`;

	const urls = paths
		.flatMap((path) => {
			const alternates = [
				...locales.map((locale) => alternate(locale, href(path, locale))),
				alternate('x-default', href(path, defaultLocale))
			].join('\n');

			return locales.map(
				(locale) =>
					`\t<url>\n\t\t<loc>${href(path, locale)}</loc>\n${alternates}\n\t\t<changefreq>weekly</changefreq>\n\t</url>`
			);
		})
		.join('\n');

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

	return new Response(body, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
