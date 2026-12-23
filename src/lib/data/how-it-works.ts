import type { Locale } from '#lib/i18n/locales';

export interface Step {
	title: string;
	body: string;
}

export const steps: Record<Locale, Step[]> = {
	en: [
		{
			title: 'You ask “X or Y?”',
			body: 'A state layer, a repository layout, an auth boundary. Your agent already has the code open.'
		},
		{
			title: 'The agent models the decision',
			body: 'It sends 2 to 6 options with pros and cons, effort, risk, reversibility, weighted criteria and what each one changes in your architecture. reasonBoard validates it all before opening the page.'
		},
		{
			title: 'You compare and choose',
			body: 'The page opens locally. Ask questions while you read, open a deep dive of any option, then confirm the one you want.'
		},
		{
			title: 'The agent carries on',
			body: 'It was waiting while you read, so your choice comes back as its tool result. It documents the decision in your project and, if your choice changes what you have today, asks before building.'
		}
	],
	es: [
		{
			title: 'Preguntas “¿X o Y?”',
			body: 'Una capa de estado, la estructura de un repositorio, un límite de autenticación. Tu agente ya tiene el código abierto.'
		},
		{
			title: 'El agente modela la decisión',
			body: 'Envía de 2 a 6 opciones con pros y contras, esfuerzo, riesgo, reversibilidad, criterios ponderados y lo que cada una cambia en tu arquitectura. reasonBoard lo valida todo antes de abrir la página.'
		},
		{
			title: 'Comparas y eliges',
			body: 'La página se abre localmente. Haz preguntas mientras lees, abre el análisis a fondo de cualquier opción y confirma la que quieras.'
		},
		{
			title: 'El agente continúa',
			body: 'Estaba esperando mientras leías, así que tu elección le llega como resultado de la herramienta. Documenta la decisión en tu proyecto y, si lo que elegiste cambia lo que tienes hoy, pregunta antes de construir.'
		}
	]
};
