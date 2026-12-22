export const locales = ['en', 'es'] as const;
export type Locale = (typeof locales)[number];

/** English has no prefix in the URL; every other locale does (`/es/guide`). */
export const defaultLocale: Locale = 'en';

export const localeDetails: Record<Locale, { name: string; short: string; openGraph: string }> = {
	en: { name: 'English', short: 'EN', openGraph: 'en_US' },
	es: { name: 'Español', short: 'ES', openGraph: 'es_419' }
};

export function isPrefixedLocale(value: string | undefined): value is Locale {
	return value !== defaultLocale && locales.some((locale) => locale === value);
}

/** Reads the locale from the path, so it also works on error pages, where no route matches. */
export function localeFromPath(pathname: string): Locale {
	const segment = pathname.split('/')[1];
	return isPrefixedLocale(segment) ? segment : defaultLocale;
}

/** `/es/guide` → `/guide`, `/es` → `/`. */
export function stripLocale(pathname: string): string {
	const locale = localeFromPath(pathname);
	if (locale === defaultLocale) return pathname;
	return pathname.slice(locale.length + 1) || '/';
}

/** `/guide` → `/es/guide`, `/` → `/es`, `/#faq` → `/es#faq`. Expects a path without a locale. */
export function localizePath(path: string, locale: Locale): string {
	if (locale === defaultLocale) return path;
	const rest = path === '/' || path.startsWith('/#') ? path.slice(1) : path;
	return `/${locale}${rest}`;
}
