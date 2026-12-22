import type { Locale } from '#lib/i18n/locales';

export interface Principle {
	title: string;
	body: string;
}

export const principles: Record<Locale, Principle[]> = {
	en: [
		{
			title: 'The agent recommends. You decide.',
			body: 'A recommendation is shown as a callout, never preselected. Only your click, or a choice you confirm in the chat, settles the decision.'
		},
		{
			title: 'Your choice goes straight back.',
			body: 'The agent waits while you read. When you confirm, it receives your choice as the tool result.'
		},
		{
			title: 'You can always step out.',
			body: 'Stop task ends the work. Esc in the agent’s chat only stops the wait: the view stays open, and “continue” takes the agent back to it.'
		}
	],
	es: [
		{
			title: 'El agente recomienda. Tú decides.',
			body: 'La recomendación se muestra como un aviso, nunca preseleccionada. Solo tu clic, o una elección que confirmes en el chat, cierra la decisión.'
		},
		{
			title: 'Tu elección vuelve de inmediato.',
			body: 'El agente espera mientras lees. Cuando confirmas, recibe tu elección como resultado de la herramienta.'
		},
		{
			title: 'Siempre puedes salir.',
			body: 'Stop task termina el trabajo. Esc en el chat del agente solo detiene la espera: la vista sigue abierta y “continue” lleva al agente de vuelta a ella.'
		}
	]
};
