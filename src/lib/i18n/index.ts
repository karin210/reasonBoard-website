import { page } from '$app/state';
import { withBase, withoutBase } from '#lib/utils/paths';
import { localeFromPath, localizePath, type Locale } from './locales';
import { en, type Messages } from './messages/en';
import { es } from './messages/es';

const messages: Record<Locale, Messages> = { en, es };

/**
 * The language of the current page. These are getters because switching language keeps the same
 * components mounted: read them in the template or in `$derived`, never into a plain `const`.
 */
export const i18n = {
	get locale(): Locale {
		return localeFromPath(withoutBase(page.url.pathname));
	},
	get messages(): Messages {
		return messages[this.locale];
	},
	/** Adds the base path and the current language to an internal path such as `/guide` or `/#faq`. */
	href(path: string): string {
		return withBase(localizePath(path, this.locale));
	}
};
