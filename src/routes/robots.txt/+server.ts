import type { RequestHandler } from './$types';
import { withBase } from '#lib/utils/paths';

const aiCrawlers = [
	'GPTBot',
	'OAI-SearchBot',
	'ChatGPT-User',
	'ClaudeBot',
	'Claude-Web',
	'anthropic-ai',
	'PerplexityBot',
	'Google-Extended',
	'Applebot-Extended',
	'CCBot',
	'Bingbot'
];

export const prerender = true;

export const GET: RequestHandler = ({ url }) => {
	const lines = ['User-agent: *', 'Allow: /', ''];

	for (const crawler of aiCrawlers) {
		lines.push(`User-agent: ${crawler}`, 'Allow: /', '');
	}

	lines.push(`Sitemap: ${url.origin}${withBase('/sitemap.xml')}`, '');

	return new Response(lines.join('\n'), {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
