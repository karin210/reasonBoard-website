import type { Locale } from '#lib/i18n/locales';

export type FeatureVisualKind =
	| 'cards'
	| 'matrix'
	| 'diagram'
	| 'discussion'
	| 'deepdive'
	| 'ondemand'
	| 'local';

export interface Feature {
	id: string;
	visual: FeatureVisualKind;
	title: string;
	body: string;
}

export const features: Record<Locale, Feature[]> = {
	en: [
		{
			id: 'matrix',
			visual: 'matrix',
			title: 'A weighted comparison',
			body: 'Criteria × options, with importance weights, 1–5 scores, one-line notes and the weighted fit row. The best score in each row gets a ring.'
		},
		{
			id: 'cards',
			visual: 'cards',
			title: 'Option cards',
			body: 'Every option carries its summary, pros and cons, effort, risk, reversibility and a weighted fit score. The agent’s recommendation is tagged, never preselected.'
		},
		{
			id: 'diagram',
			visual: 'diagram',
			title: 'What each option changes',
			body: 'The agent sends only what an option adds, modifies or removes. reasonBoard draws today and each option, marking new and dropped connections.'
		},
		{
			id: 'discussion',
			visual: 'discussion',
			title: 'A discussion beside the options',
			body: 'Ask the agent questions beside the page. It reads your code before answering and can revise or add options. One conversation follows you across tabs.'
		},
		{
			id: 'deepdive',
			visual: 'deepdive',
			title: 'Deep dives per option',
			body: 'Open any option in its own tab. The agent composes the page from 16 block kinds, such as graphs, metrics, sequences, risks and real files.'
		},
		{
			id: 'on-demand',
			visual: 'ondemand',
			title: 'Components on demand',
			body: 'Missing a chart or a table? Ask for it in the Discussion panel and the agent adds it to the page. You can also extend what is already there: point at a comparison table with the context picker, ask the agent to assess another criterion, and it is added to that table.'
		},
		{
			id: 'local',
			visual: 'local',
			title: 'It stays on your machine',
			body: 'Everything runs on 127.0.0.1 behind a per-decision secret token. Decisions live in memory, agent text is rendered as text, and only exact files are served.'
		}
	],
	es: [
		{
			id: 'matrix',
			visual: 'matrix',
			title: 'Una comparación ponderada',
			body: 'Criterios × opciones, con pesos de importancia, puntuaciones de 1 a 5, notas de una línea y la fila de ajuste ponderado. La mejor puntuación de cada fila lleva un anillo.'
		},
		{
			id: 'cards',
			visual: 'cards',
			title: 'Tarjetas de opciones',
			body: 'Cada opción incluye su resumen, pros y contras, esfuerzo, riesgo, reversibilidad y un ajuste ponderado. La recomendación del agente lleva una etiqueta, nunca viene preseleccionada.'
		},
		{
			id: 'diagram',
			visual: 'diagram',
			title: 'Qué cambia cada opción',
			body: 'El agente solo envía lo que una opción agrega, modifica o elimina. reasonBoard dibuja el estado actual y cada opción, y marca las conexiones nuevas y las que desaparecen.'
		},
		{
			id: 'discussion',
			visual: 'discussion',
			title: 'Una conversación junto a las opciones',
			body: 'Hazle preguntas al agente al lado de la página. Lee tu código antes de responder y puede revisar o agregar opciones. Una misma conversación te sigue entre pestañas.'
		},
		{
			id: 'deepdive',
			visual: 'deepdive',
			title: 'Análisis a fondo por opción',
			body: 'Abre cualquier opción en su propia pestaña. El agente compone la página con 16 tipos de bloque, como grafos, métricas, secuencias, riesgos y archivos reales.'
		},
		{
			id: 'on-demand',
			visual: 'ondemand',
			title: 'Componentes a pedido',
			body: '¿Falta un gráfico o una tabla? Pídelo en el panel de conversación y el agente lo agrega a la página. También puedes ampliar lo que ya está: señala una tabla comparativa con el selector de contexto, pide que evalúe otro criterio y se agrega a esa misma tabla.'
		},
		{
			id: 'local',
			visual: 'local',
			title: 'Se queda en tu máquina',
			body: 'Todo se ejecuta en 127.0.0.1, protegido por un token secreto por decisión. Las decisiones viven en memoria, el texto del agente se muestra como texto y solo se sirven archivos exactos.'
		}
	]
};
