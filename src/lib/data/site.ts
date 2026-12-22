import type { Messages } from '#lib/i18n/messages/en';

export const site = {
	name: 'reasonBoard',
	version: '0.1.0-beta.1',
	installCommand: 'npx reasonboard setup',
	registerCommand: 'claude mcp add --scope user reasonboard -- npx -y reasonboard',
	repositoryUrl: 'https://github.com/karin210/reasonboard',
	packageUrl: 'https://www.npmjs.com/package/reasonboard',
	themeColor: {
		light: '#ffffff',
		dark: '#12161e'
	}
} as const;

export const siteNav: { label: keyof Messages['header']['nav']; path: string }[] = [
	{ label: 'howItWorks', path: '/#how-it-works' },
	{ label: 'page', path: '/#the-page' },
	{ label: 'quickStart', path: '/#quick-start' },
	{ label: 'deepDives', path: '/#deep-dives' },
	{ label: 'guide', path: '/guide' },
	{ label: 'faq', path: '/#faq' }
];
