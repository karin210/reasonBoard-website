import type { Locale } from '#lib/i18n/locales';

export interface GuideSectionMeta {
	id: string;
	title: string;
	lede: string;
}

export const guideSections: Record<Locale, GuideSectionMeta[]> = {
	en: [
		{
			id: 'top-bar',
			title: 'Top bar',
			lede: 'The top bar tells you where the agent is, with the status pill, and lets you choose where project files open, with Linked editor. Docs opens this guide.'
		},
		{
			id: 'project-references',
			title: 'Project references',
			lede: 'When the agent mentions a file, a function or a type that exists in your project, the page turns it into a link that opens your editor at the right place.'
		},
		{
			id: 'option-cards',
			title: 'Option cards',
			lede: 'One card per option holds what you need to compare them: the summary, the trade-off badges, the weighted fit, the pros and cons, and a way into the option’s deep dive.'
		},
		{
			id: 'discussion-panel',
			title: 'Discussion panel',
			lede: 'The Discussion button opens a full-height panel on the right. It is one conversation for the decision, shared across every open page and tab.'
		},
		{
			id: 'context-picker',
			title: 'Context picker',
			lede: 'The pointer button next to Send turns the page into a picker, the way the browser’s inspector does. Pick an element or drag over text, and the agent suggests two questions about it.'
		},
		{
			id: 'deep-dives',
			title: 'Deep dives',
			lede: 'Dive into → opens a tab composed for that option on demand: its header, its main benefits, and the blocks that explain what choosing it would change.'
		},
		{
			id: 'decision-bar',
			title: 'Decision bar and endings',
			lede: 'The bar pinned at the bottom of every page holds your choice, an optional reason for it, and the buttons to submit the decision or stop the task. Once you confirm, the agent documents the decision and asks before it builds.'
		},
		{
			id: 'mcp-tools',
			title: 'MCP tools',
			lede: 'reasonBoard exposes five MCP tools. Three wait while you are in the view; the others record a choice made in the chat and hand the agent the block formats.'
		},
		{
			id: 'configuration',
			title: 'Configuration',
			lede: 'reasonBoard needs Node.js 20 or later and an MCP client that supports stdio servers. One command sets up your agents, and a few environment variables change how long it waits and which editor references open.'
		},
		{
			id: 'privacy-security',
			title: 'Privacy and security',
			lede: 'The server listens on your machine only, guards every request with a per-decision token, and renders everything the agent writes as text, never as HTML.'
		}
	],
	es: [
		{
			id: 'top-bar',
			title: 'Barra superior',
			lede: 'La barra superior te dice qué está haciendo el agente, con el indicador de estado, y te deja elegir dónde se abren los archivos del proyecto, con Linked editor. Docs abre esta guía.'
		},
		{
			id: 'project-references',
			title: 'Referencias del proyecto',
			lede: 'Cuando el agente menciona un archivo, una función o un tipo que existe en tu proyecto, la página lo convierte en un enlace que abre tu editor en el lugar correcto.'
		},
		{
			id: 'option-cards',
			title: 'Tarjetas de opciones',
			lede: 'Una tarjeta por opción reúne lo que necesitas para compararlas: el resumen, las etiquetas de esfuerzo, riesgo y reversibilidad, el ajuste ponderado, los pros y contras, y un acceso al análisis a fondo de la opción.'
		},
		{
			id: 'discussion-panel',
			title: 'Panel de conversación',
			lede: 'El botón Discussion abre un panel a la derecha que ocupa todo el alto. Es una sola conversación por decisión, compartida entre todas las páginas y pestañas abiertas.'
		},
		{
			id: 'context-picker',
			title: 'Selector de contexto',
			lede: 'El botón de puntero junto a Send convierte la página en un selector, como el inspector del navegador. Elige un elemento o arrastra sobre un texto y el agente sugiere dos preguntas sobre él.'
		},
		{
			id: 'deep-dives',
			title: 'Análisis a fondo',
			lede: 'Dive into → abre una pestaña compuesta a pedido para esa opción: su encabezado, sus beneficios principales y los bloques que explican qué cambiaría al elegirla.'
		},
		{
			id: 'decision-bar',
			title: 'Barra de decisión y cierres',
			lede: 'La barra fija en la parte inferior de cada página contiene tu elección, una razón opcional y los botones para enviar la decisión o detener la tarea. Cuando confirmas, el agente documenta la decisión y pregunta antes de construir.'
		},
		{
			id: 'mcp-tools',
			title: 'Herramientas MCP',
			lede: 'reasonBoard ofrece cinco herramientas MCP. Tres esperan mientras estás en la vista; las otras registran una elección hecha en el chat y le entregan al agente los formatos de bloque.'
		},
		{
			id: 'configuration',
			title: 'Configuración',
			lede: 'reasonBoard necesita Node.js 20 o posterior y un cliente MCP compatible con servidores stdio. Un comando configura tus agentes, y unas pocas variables de entorno cambian cuánto espera y en qué editor se abren las referencias.'
		},
		{
			id: 'privacy-security',
			title: 'Privacidad y seguridad',
			lede: 'El servidor solo escucha en tu máquina, protege cada solicitud con un token por decisión y muestra todo lo que escribe el agente como texto, nunca como HTML.'
		}
	]
};

export function getGuideSection(id: string, locale: Locale): GuideSectionMeta {
	const section = guideSections[locale].find((item) => item.id === id);

	if (!section) {
		throw new Error(`Unknown guide section: ${id}`);
	}

	return section;
}
