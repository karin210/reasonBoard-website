import type { RequestHandler } from './$types';
import { site } from '#lib/data/site';
import { withBase } from '#lib/utils/paths';

export const prerender = true;

export const GET: RequestHandler = ({ url }) => {
	const root = url.origin + withBase('');
	const install = site.installCommand;

	const body = `# reasonBoard

> reasonBoard is a local MCP server for AI coding agents. It turns a project decision into an interactive browser page — option cards, weighted comparison, architecture diagrams and discussion — and returns the developer's click to the agent in the same turn.

reasonBoard runs on the developer's machine and binds to 127.0.0.1. It is not a cloud service and has no account.

## What reasonBoard does

- Turns a trade-off into 2–6 option cards with pros, cons, effort, risk, reversibility and a weighted fit score.
- Compares options against weighted criteria in a matrix. The recommendation is shown, never preselected.
- Draws the architecture changes an option adds, modifies or removes.
- Lets the developer discuss options with the agent in a panel beside the decision.
- Adds components on demand: the developer asks in the discussion for a chart, diagram or table that is not on the page, or points at an existing table and asks for another criterion to be added to it.
- Opens a deep dive per option, composed from 16 block kinds: impact, metrics, chart, graph, tree, sequence, entities, table, timeline, risks, files, code, wireframes, steps, areas and text.
- Returns the click as the tool result, in the same turn, with the developer's optional reason.
- Has the agent document the decision (an ADR) in the project, following its conventions, or as a Markdown file in \`docs/\` if there are none. The developer can turn this off per decision. reasonBoard itself does not write the file.
- Tells the agent to ask before building when the choice changes what the project has today.

## Tools

- \`request_decision\` — opens a decision page and waits for the developer, about 45 seconds per call.
- \`continue_decision\` — answers discussion, revises or adds options. It cannot choose an option.
- \`wait_decision\` — keeps waiting on an open decision.
- \`close_decision\` — records a choice the developer made in the agent's chat, after they confirm it.
- \`get_block_catalog\` — returns the block formats available to the decision page and deep dives.

## Install

\`\`\`sh
${install}
\`\`\`

It finds the coding agents on the machine, shows what it would change and asks before registering reasonBoard. Allowing its tools is a separate, optional question; \`--yes\` only registers, and \`--yes --allow\` does both. It covers Claude Code, Codex, Cursor, OpenCode, Antigravity CLI, Gemini CLI, Cline CLI and Zed.

To register it by hand, use \`npx -y reasonboard\` as the server command. In Claude Code:

\`\`\`sh
${site.registerCommand}
\`\`\`

To remove reasonBoard from the agents: \`npx reasonboard uninstall\`. It asks first.

Requirements: Node.js 20 or later, and an MCP client with stdio support.

## Privacy

- The decision page is served from 127.0.0.1 behind a per-decision secret token.
- Decisions live in memory; the server writes nothing to disk. Only the \`setup\`, \`allow\` and \`uninstall\` commands edit agent settings.
- Agent-provided text is rendered as text, not HTML.
- Deep-dive file reads refuse secrets such as \`.env\` files and serve only the exact files listed.
- The site and the decision page have no CDN, no analytics and no third-party scripts.

## Limits

- Tool results are plain text; structured output is planned.
- Public beta (${site.version}): the tools and settings may still change between versions.
- There is no built-in timeout by default; set \`REASONBOARD_TIMEOUT_MS\` to add one.

## Links

- [Homepage](${root}/)
- [How it works](${root}/#how-it-works)
- [The decision page](${root}/#the-page)
- [Deep dives](${root}/#deep-dives)
- [Guide](${root}/guide)
- [Quick start](${root}/#quick-start)
- [FAQ](${root}/#faq)
- [Homepage in Spanish](${root}/es)
- [Guide in Spanish](${root}/es/guide)
- [Sitemap](${root}/sitemap.xml)
`;

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
