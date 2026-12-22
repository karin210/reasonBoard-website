import type { Locale } from '#lib/i18n/locales';
import diagramEnDark from '#lib/assets/example/diagram-en-dark.webp';
import diagramEnLight from '#lib/assets/example/diagram-en-light.webp';
import diagramEsDark from '#lib/assets/example/diagram-es-dark.webp';
import diagramEsLight from '#lib/assets/example/diagram-es-light.webp';
import viewEnDark from '#lib/assets/example/view-en-dark.webp';
import viewEnLight from '#lib/assets/example/view-en-light.webp';
import viewEsDark from '#lib/assets/example/view-es-dark.webp';
import viewEsLight from '#lib/assets/example/view-es-light.webp';

export interface Screenshot {
	light: string;
	dark: string;
	width: number;
	height: number;
}

/** Captures of the real decision view, showing reasonBoard's own `monorepo-vs-split` example. */
export const useCaseScreenshots: Record<Locale, { view: Screenshot; diagram: Screenshot }> = {
	en: {
		view: { light: viewEnLight, dark: viewEnDark, width: 1600, height: 1984 },
		diagram: { light: diagramEnLight, dark: diagramEnDark, width: 1216, height: 1026 }
	},
	es: {
		view: { light: viewEsLight, dark: viewEsDark, width: 1600, height: 1984 },
		diagram: { light: diagramEsLight, dark: diagramEsDark, width: 1216, height: 1026 }
	}
};
