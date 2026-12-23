import type { Messages } from './en';

export const es: Messages = {
	site: {
		tagline: 'Mira cada opción. Elige el camino.',
		title: 'reasonBoard | Mira cada opción, elige el camino',
		description:
			'reasonBoard es un servidor MCP local para agentes de programación con IA. Modela una decisión de ingeniería como una página interactiva en tu navegador, con las opciones, una comparación ponderada, diagramas de arquitectura y una conversación, y le devuelve tu elección al agente.'
	},
	header: {
		skip: 'Saltar al contenido',
		home: 'Inicio de reasonBoard',
		main: 'Principal',
		mobile: 'Móvil',
		menu: 'Menú',
		install: 'Instalar',
		installLong: 'Instalar reasonBoard',
		nav: {
			howItWorks: 'Cómo funciona',
			page: 'La página',
			quickStart: 'Inicio rápido',
			deepDives: 'Análisis a fondo',
			guide: 'Guía',
			faq: 'Preguntas'
		}
	},
	footer: {
		note: 'Un servidor MCP local para agentes de programación. Sin cuentas ni nube.',
		product: 'Producto',
		howItWorks: 'Cómo funciona',
		page: 'La página de decisión',
		deepDives: 'Análisis a fondo',
		guide: 'Guía',
		principles: 'Sus tres reglas',
		start: 'Primeros pasos',
		quickStart: 'Inicio rápido',
		faq: 'Preguntas frecuentes',
		sitemap: 'Mapa del sitio',
		kind: 'Servidor MCP para agentes de programación',
		local: 'Se ejecuta localmente en 127.0.0.1'
	},
	projectLinks: {
		github: 'reasonBoard en GitHub',
		npm: 'reasonBoard en npm'
	},
	scrollTop: 'Volver arriba',
	copy: {
		copy: 'Copiar',
		copied: 'Copiado',
		failed: 'Selecciona y copia',
		copyLabel: 'Copiar al portapapeles',
		copiedLabel: 'Copiado al portapapeles',
		failedLabel: 'No se pudo copiar. Selecciona el texto y cópialo manualmente.',
		terminal: 'Terminal'
	},
	error: {
		notFound: {
			title: 'Página no encontrada',
			description:
				'Esta página no existe. Vuelve al inicio de reasonBoard para ver cómo funciona la página de decisión MCP local.',
			lede: 'Puede que el enlace sea antiguo o que la página se haya movido. En el inicio está todo sobre reasonBoard.'
		},
		generic: {
			title: 'Algo salió mal',
			description:
				'reasonBoard no pudo cargar esta página. Vuelve al inicio o a la guía de inicio rápido.',
			lede: 'Inténtalo de nuevo desde el inicio. Si el problema continúa, puede que el sitio se esté actualizando.'
		},
		back: 'Volver a reasonBoard',
		quickStart: 'Inicio rápido'
	},
	hero: {
		title: 'Visualiza decisiones de software.',
		titleStrong: 'Entiende más rápido.',
		lede: 'Un servidor MCP que modela tus decisiones de ingeniería de software. En lugar de responder con un muro de texto, tu agente de programación te muestra lo que quieres saber: opciones lado a lado, puntuaciones ponderadas y diagramas de arquitectura, en una página cómoda de explorar.',
		install: 'Instalar reasonBoard',
		how: 'Ver cómo funciona',
		facts: {
			local: 'Se ejecuta localmente en 127.0.0.1',
			memory: 'Las decisiones quedan en memoria',
			you: 'Solo tú decides'
		},
		demoCaption:
			'Una demo funcional, simplificada. La página real agrega la comparación, los diagramas, los análisis a fondo y la conversación.'
	},
	demo: {
		label: 'Demo interactiva de la página de decisión de reasonBoard',
		local: 'Local',
		status: 'El agente te espera',
		eyebrow: 'Decisión pendiente',
		recommendationLabel: 'Recomendación del agente',
		recommends: 'El agente recomienda',
		choose: 'Elige una opción',
		recommended: 'Recomendada',
		effort: 'Esfuerzo',
		risk: 'Riesgo',
		reversible: 'Reversión',
		levels: { low: 'bajo', medium: 'medio', high: 'alto' },
		reversibility: { easy: 'fácil', moderate: 'moderada', hard: 'difícil' },
		fit: 'Ajuste ponderado',
		sent: 'Decisión enviada al agente',
		again: 'Probar de nuevo',
		note: 'El agente recibe esto como resultado de la herramienta y documenta la decisión; después pregunta antes de cambiar tu proyecto.',
		yourChoice: 'Tu elección',
		select: 'Selecciona una opción',
		confirm: 'Enviar decisión'
	},
	howItWorks: {
		title: 'Cómo una pregunta se convierte en una decisión',
		lede: 'reasonBoard no decide por ti. Pone las opciones donde puedes compararlas y luego le devuelve una sola respuesta al agente.',
		useCase: {
			title: 'Un ejemplo: ¿un monorepo o dos repos?',
			lede: 'Una tienda tiene su web y su API en repos separados, y los tipos compartidos se desajustan. Quien la desarrolla le pregunta al agente qué hacer.',
			terminalTitle: 'Agente de programación, en la terminal',
			prompt: '¿Conviene unir shop-web y shop-api en un monorepo o dejarlos como dos repos?',
			research: 'Voy a revisar cómo comparten tipos y cómo se despliegan los dos repos.',
			researchDetail: 'Leyó shop-web/types/api.ts, shop-api/internal/http',
			opening:
				'Abrí la comparación en tu navegador y espero tu respuesta ahí. Presiona Esc si quieres hablar conmigo aquí primero.',
			openingDetail: 'reasonboard · request_decision',
			waiting: 'Esperando tu elección…',
			terminalCaption:
				'**1. Preguntas en tu terminal.** El agente lee el código y llama a reasonBoard.',
			viewCaption:
				'**2. La decisión se abre en tu navegador.** La vista real, con las opciones, sus puntuaciones y la recomendación del agente.',
			viewAlt:
				'La vista de decisión de reasonBoard: el contexto, la recomendación del agente de mantener repos separados y generar el cliente, y dos tarjetas de opciones con esfuerzo, riesgo, reversibilidad, ventajas y un ajuste ponderado de 89% y 69%. En la barra de abajo están el interruptor para documentar la decisión, una razón opcional y la elección.',
			diagramCaption:
				'**3. Ves qué cambiaría.** Más abajo en la misma página: lo que agrega y elimina la opción recomendada.',
			diagramAlt:
				'Diagrama de los repositorios y CI con la opción recomendada: se agregan openapi.yaml y un cliente de API generado, y se elimina el archivo de tipos copiado.',
			enlarge: 'Abrir la imagen en tamaño completo'
		}
	},
	features: {
		title: 'Qué muestra la página de decisión',
		lede: 'Todo lo que envía el agente se valida antes de llegar a la página.',
		visual: {
			criterion: 'Criterio',
			stay: 'Seguir',
			components: 'componentes',
			removed: 'eliminado',
			added: 'agregado',
			derivedAdded: 'derivado · agregado',
			diagramNote: 'frente a hoy: 1 eliminado · 2 agregados · 3 conexiones nuevas',
			discussion: 'Conversación',
			topics: '2 temas',
			question: '¿Por qué el costo de migración es 2?',
			questionMeta: 'Tú · ahora mismo',
			answer:
				'Afecta a ~40 componentes. La reescritura puede ir store por store, empezando por `cartStore`.',
			answerMeta: 'Agente · leyó `src/stores/cart.ts`',
			ask: 'Pregunta sobre esta opción…',
			chips: ['Mínimos re-renders', 'Átomos derivados', 'Listo para Suspense'],
			connected: 'conectado',
			localFacts: ['token de 192 bits', 'en memoria', 'solo 127.0.0.1'],
			onDemand: {
				reference: 'Reference: #1',
				question: '¿Cómo afectaría cada una a nuestras pruebas?',
				tag: 'New',
				rows: [
					['Dependencia nueva', 'Ninguna', 'jotai'],
					['Totales derivados', 'Manuales', 'Átomos derivados'],
					['Pruebas', 'Reiniciar los stores entre pruebas', 'Un store nuevo por prueba']
				]
			}
		}
	},
	quickStart: {
		title: 'Configúralo con un solo comando',
		lede: 'Después pídele una decisión a tu agente, en cualquier proyecto.',
		requirements: {
			title: 'Revisa los requisitos',
			body: 'Node.js 20 o posterior y un agente de programación compatible con servidores MCP por stdio. Tus proyectos pueden estar en cualquier lenguaje.'
		},
		setup: {
			title: 'Configura tus agentes',
			codeLabel: 'En tu terminal',
			note: 'Encuentra tus agentes de programación, muestra lo que cambiaría y pregunta antes de registrar reasonBoard para todos tus proyectos. Autorizar sus herramientas, para que el agente no pregunte antes de cada llamada, es una pregunta aparte y opcional.'
		},
		ask: {
			title: 'Pide una decisión',
			label: 'Prueba este prompt',
			prompt: 'No sé si quedarme con X o pasar a Y. Muéstrame las opciones en reasonBoard.',
			note: 'Primero inicia una sesión nueva de tu agente. La vista también se abre sola cuando una respuesta compara caminos de ingeniería.'
		},
		tips: {
			title: 'Conviene saber',
			items: [
				'**Mira los cambios primero.** `npx reasonboard setup --dry-run` muestra lo que haría y se detiene.',
				'**Sin tiempo límite por defecto.** El agente espera todo lo que necesites. Define `REASONBOARD_TIMEOUT_MS` para agregar un límite.',
				'**¿Una máquina sin pantalla?** Define `REASONBOARD_NO_OPEN`; la URL de la decisión llega en el primer mensaje de progreso.',
				'**Comprueba la conexión.** En Claude Code, `claude mcp list` debería decir `✔ Connected`.',
				'**¿Cambiaste de idea?** `npx reasonboard uninstall` quita reasonBoard de tus agentes, después de preguntar.'
			]
		},
		agents: {
			title: 'Qué agentes cubre',
			body: 'La configuración cubre Claude Code, Codex, Cursor, OpenCode, Antigravity CLI, Gemini CLI, Cline CLI y Zed. En cualquier otro cliente compatible con stdio, como VS Code o Windsurf, registra `npx -y reasonboard` como comando del servidor.'
		},
		cloud: {
			title: 'Sin nube ni cuenta',
			body: 'La página se sirve desde `127.0.0.1`, protegida por un token secreto por decisión. Las decisiones solo viven en memoria.'
		}
	},
	deepDives: {
		title: 'Un análisis a fondo para cada opción',
		lede: 'Abre una opción en su propia pestaña y el agente desglosa lo que implicaría elegirla en este proyecto, sobre todo con gráficos y diagramas.',
		points: [
			'Compuesto para esta opción, no a partir de una plantilla fija.',
			'16 tipos de bloque, desde grafos y secuencias hasta métricas, riesgos, archivos y wireframes.',
			'Archivos leídos del disco: el código de hoy junto a los cambios del agente.',
			'Una pestaña por opción, para poner dos futuros lado a lado.'
		],
		windowTitle: 'Análisis a fondo',
		windowTag: 'Opción 2 de 2',
		benefits: ['Re-renders por átomo', 'Átomos derivados', 'Suspense de React 19'],
		metrics: 'Métricas',
		churn: 'Re-renders innecesarios',
		bundle: 'Tamaño del bundle',
		layout: 'Estructura del repositorio',
		foot: 'Preparado a pedido por el agente, a partir de los archivos reales de tu proyecto.',
		caption: 'Un ejemplo de análisis a fondo de una opción. El agente elige los bloques.',
		kindsTitle: 'Los 16 tipos de bloque',
		kindsBody: 'El agente elige los que explican esta decisión.'
	},
	principles: { title: 'Tres reglas que siempre cumple' },
	faq: {
		title: 'Preguntas frecuentes',
		lede: 'Privacidad, tiempos de espera, agentes y lo que reasonBoard todavía no hace.',
		more: 'El modelo de seguridad completo, los esquemas de las herramientas y la configuración están en la carpeta `docs/` del repositorio de reasonBoard.'
	},
	guide: {
		seoTitle: 'Guía | reasonBoard',
		seoDescription:
			'Aprende a usar reasonBoard: tarjetas de opciones, referencias del proyecto, panel de conversación, selector de contexto, análisis a fondo, registros de decisiones, herramientas MCP, configuración y seguridad.',
		title: 'Cómo usar reasonBoard',
		lede: 'Un recorrido práctico por la página que reasonBoard abre en tu navegador y las herramientas que hay detrás: cómo leer las opciones, abrir tu editor desde una referencia, hacerle preguntas al agente, exportar una sección como imagen y cerrar la decisión.',
		quickStart: 'Inicio rápido',
		demo: 'Probar la demo',
		toc: 'En esta página'
	}
};
