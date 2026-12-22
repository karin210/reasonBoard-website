import type { Locale } from '#lib/i18n/locales';

export interface FaqItem {
	id: string;
	question: string;
	answer: string;
}

export const faqItems: Record<Locale, FaqItem[]> = {
	en: [
		{
			id: 'local',
			question: 'Does my code leave my machine?',
			answer:
				'reasonBoard itself runs only on your machine. It binds to 127.0.0.1, uses a secret token per decision, keeps decisions in memory, and reads only files a deep dive lists — refusing secrets such as .env files. Your coding agent still talks to its model provider as usual; reasonBoard adds no cloud service and no account.'
		},
		{
			id: 'agent-decides',
			question: 'Can the agent make the decision for me?',
			answer:
				'No. The decision is your click in the browser, or a choice you make in the chat, which the agent records only after you confirm it. The agent can send a recommendation, but it is shown as a callout and never preselected.'
		},
		{
			id: 'timeout',
			question: 'What happens if I ignore the page?',
			answer:
				'The decision stays open as long as you need, and the agent keeps waiting. To talk to it in its chat instead, press Esc there: the view stays open, and saying “continue” takes the agent back to it. Stop task ends the whole task, and REASONBOARD_TIMEOUT_MS adds a time limit.'
		},
		{
			id: 'clients',
			question: 'Which MCP clients and agents work?',
			answer:
				'Any MCP client that supports stdio servers. npx reasonboard setup covers Claude Code, Codex, Cursor, OpenCode, Antigravity CLI, Gemini CLI, Cline CLI and Zed. VS Code, Windsurf and others can be registered by hand with npx -y reasonboard as the server command.'
		},
		{
			id: 'adr',
			question: 'Does reasonBoard write an ADR?',
			answer:
				'Not yet. Your choice comes back to the agent as the tool result. Structured output and ADR generation are planned.'
		},
		{
			id: 'npm',
			question: 'Is reasonBoard published on npm?',
			answer:
				'Yes, as a public beta: the package is reasonboard. Run npx reasonboard setup to register it with your coding agents; there is nothing to clone or build. The tools and settings may still change between versions.'
		},
		{
			id: 'areas',
			question: 'Which kinds of decisions does it fit?',
			answer:
				'Any area of software engineering. The example decisions cover frontend state and repository layout; the same option cards, topology diagrams and 16 deep-dive block kinds cover CI, infra, data pipelines, APIs, firmware and more.'
		},
		{
			id: 'editors',
			question: 'Which editors can open file references?',
			answer:
				'Zed, VS Code, Cursor, Windsurf, VSCodium and JetBrains IDEs. reasonBoard detects the editor when Claude Code runs in its terminal; the page also has a Linked editor picker, and REASONBOARD_EDITOR overrides detection.'
		},
		{
			id: 'offline',
			question: 'Does the decision page need the internet?',
			answer:
				'No. It is plain HTML, CSS and JavaScript with no framework and no CDN, served locally under a strict Content-Security-Policy, so it works offline. Your agent still needs its model connection to answer questions and prepare deep dives.'
		}
	],
	es: [
		{
			id: 'local',
			question: '¿Mi código sale de mi máquina?',
			answer: 'reasonBoard solo se ejecuta en tu máquina. Escucha en 127.0.0.1, usa un token secreto por decisión, guarda las decisiones en memoria y solo lee los archivos que lista un análisis a fondo, y rechaza secretos como los archivos .env. Tu agente de programación sigue comunicándose con su proveedor de modelos como siempre; reasonBoard no agrega ningún servicio en la nube ni ninguna cuenta.'
		},
		{
			id: 'agent-decides',
			question: '¿El agente puede tomar la decisión por mí?',
			answer: 'No. La decisión es tu clic en el navegador, o una elección que haces en el chat y que el agente registra solo después de que la confirmes. El agente puede enviar una recomendación, pero se muestra como un aviso y nunca viene preseleccionada.'
		},
		{
			id: 'timeout',
			question: '¿Qué pasa si ignoro la página?',
			answer: 'La decisión sigue abierta todo el tiempo que necesites y el agente sigue esperando. Si prefieres hablarle en su chat, presiona Esc ahí: la vista sigue abierta y decir “continue” lleva al agente de vuelta a ella. Stop task termina la tarea completa y REASONBOARD_TIMEOUT_MS agrega un tiempo límite.'
		},
		{
			id: 'clients',
			question: '¿Qué clientes MCP y agentes funcionan?',
			answer: 'Cualquier cliente MCP compatible con servidores stdio. npx reasonboard setup cubre Claude Code, Codex, Cursor, OpenCode, Antigravity CLI, Gemini CLI, Cline CLI y Zed. VS Code, Windsurf y otros se pueden registrar a mano con npx -y reasonboard como comando del servidor.'
		},
		{
			id: 'adr',
			question: '¿reasonBoard escribe un ADR?',
			answer: 'Todavía no. Tu elección le llega al agente como resultado de la herramienta. La salida estructurada y la generación de ADR están planeadas.'
		},
		{
			id: 'npm',
			question: '¿reasonBoard está publicado en npm?',
			answer: 'Sí, como beta pública: el paquete se llama reasonboard. Ejecuta npx reasonboard setup para registrarlo con tus agentes de programación; no hay nada que clonar ni compilar. Las herramientas y los ajustes todavía pueden cambiar entre versiones.'
		},
		{
			id: 'areas',
			question: '¿Para qué tipos de decisiones sirve?',
			answer: 'Para cualquier área de la ingeniería de software. Las decisiones de ejemplo cubren el estado del frontend y la estructura de un repositorio; las mismas tarjetas de opciones, diagramas de topología y 16 tipos de bloque sirven para CI, infraestructura, pipelines de datos, APIs, firmware y más.'
		},
		{
			id: 'editors',
			question: '¿Qué editores pueden abrir las referencias a archivos?',
			answer: 'Zed, VS Code, Cursor, Windsurf, VSCodium y los IDE de JetBrains. reasonBoard detecta el editor cuando Claude Code se ejecuta en su terminal; la página también tiene un selector Linked editor, y REASONBOARD_EDITOR tiene prioridad sobre la detección.'
		},
		{
			id: 'offline',
			question: '¿La página de decisión necesita internet?',
			answer: 'No. Es HTML, CSS y JavaScript puro, sin framework ni CDN, servido localmente con una Content-Security-Policy estricta, así que funciona sin conexión. Tu agente sí necesita la conexión con su modelo para responder preguntas y preparar análisis a fondo.'
		}
	]
};
