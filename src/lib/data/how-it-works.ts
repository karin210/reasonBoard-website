export interface Step {
	number: string;
	tag: string;
	title: string;
	body: string;
}

export const steps: Step[] = [
	{
		number: '01',
		tag: 'You → agent',
		title: 'Ask a real question',
		body: 'A state layer, a repo layout, an auth boundary. Your agent has the code open and the trade-off is real.'
	},
	{
		number: '02',
		tag: 'request_decision',
		title: 'The agent builds the decision',
		body: 'It sends 2–6 options with pros and cons, effort, risk, reversibility, weighted criteria and how each option changes the architecture. reasonBoard validates the whole request before opening a page.'
	},
	{
		number: '03',
		tag: '127.0.0.1',
		title: 'You compare and click',
		body: 'The page opens locally. Select an option, ask questions while you read, open a deep dive in its own tab, and confirm.'
	},
	{
		number: '04',
		tag: 'status: decided',
		title: 'The agent continues',
		body: 'The waiting tool call returns your choice, and the agent keeps going in the same turn with no second prompt. Stop task is an outcome too: it ends the work.'
	}
];
