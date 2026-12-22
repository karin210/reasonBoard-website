import type { RequestHandler } from './$types';

const paths = ['/', '/guide'];

export const GET: RequestHandler = ({ url }) => {
	const urls = paths
		.map(
			(path) =>
				`\t<url>\n\t\t<loc>${new URL(path, url.origin).href}</loc>\n\t\t<changefreq>weekly</changefreq>\n\t</url>`
		)
		.join('\n');

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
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
