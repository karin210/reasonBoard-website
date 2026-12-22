import process from 'node:process';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// GitHub Pages serves 404.html for any URL without a file.
			adapter: adapter({ fallback: '404.html' }),

			// The deploy workflow sets both from the repository's Pages settings.
			paths: {
				base: (process.env.BASE_PATH ?? '') as '' | `/${string}`,
				origin: process.env.SITE_ORIGIN || undefined,
				// Links are compared and joined as full paths (src/lib/utils/paths.ts).
				relative: false
			}
		})
	]
});
