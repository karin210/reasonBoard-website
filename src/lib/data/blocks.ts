import type { Locale } from '#lib/i18n/locales';

export interface BlockKind {
	name: string;
	description: string;
}

export const blockKindDetails: Record<Locale, BlockKind[]> = {
	en: [
		{ name: 'Impact', description: 'Trade-offs as diverging bars' },
		{ name: 'Metrics', description: 'Today vs after, with the change' },
		{ name: 'Chart', description: 'Grouped bars, one to three series' },
		{ name: 'Graph', description: 'Boxes and arrows, changes marked' },
		{ name: 'Tree', description: 'Repository or module hierarchy' },
		{ name: 'Sequence', description: 'Participants and messages' },
		{ name: 'Entities', description: 'Schemas, events and payloads' },
		{ name: 'Table', description: 'Endpoints, ownership, config' },
		{ name: 'Timeline', description: 'Phases in order, no durations' },
		{ name: 'Risks', description: 'Likelihood × impact and mitigations' },
		{ name: 'Files', description: 'Real files next to the changes' },
		{ name: 'Code', description: 'A before / after snippet' },
		{ name: 'Wireframes', description: 'Example screens, before / after' },
		{ name: 'Steps', description: 'Journeys and runbooks' },
		{ name: 'Areas', description: 'Which parts of the codebase change' },
		{ name: 'Text', description: 'A short note or warning' }
	],
	es: [
		{ name: 'Impacto', description: 'Pros y contras como barras divergentes' },
		{ name: 'Métricas', description: 'Hoy y después, con la diferencia' },
		{ name: 'Gráfico', description: 'Barras agrupadas, de una a tres series' },
		{ name: 'Grafo', description: 'Cajas y flechas, con los cambios marcados' },
		{ name: 'Árbol', description: 'Jerarquía del repositorio o los módulos' },
		{ name: 'Secuencia', description: 'Participantes y mensajes' },
		{ name: 'Entidades', description: 'Esquemas, eventos y payloads' },
		{ name: 'Tabla', description: 'Endpoints, responsables, configuración' },
		{ name: 'Cronología', description: 'Fases en orden, sin duraciones' },
		{ name: 'Riesgos', description: 'Probabilidad × impacto y mitigaciones' },
		{ name: 'Archivos', description: 'Archivos reales junto a los cambios' },
		{ name: 'Código', description: 'Un fragmento de antes y después' },
		{ name: 'Wireframes', description: 'Pantallas de ejemplo, antes y después' },
		{ name: 'Pasos', description: 'Recorridos y runbooks' },
		{ name: 'Áreas', description: 'Qué partes del código cambian' },
		{ name: 'Texto', description: 'Una nota breve o una advertencia' }
	]
};
