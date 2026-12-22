import { defineParams } from '@sveltejs/kit/params';
import { isPrefixedLocale } from '#lib/i18n/locales';

export const params = defineParams({
	lang: (param) => (isPrefixedLocale(param) ? param : undefined)
});
