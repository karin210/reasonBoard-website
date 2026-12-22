export interface Step {
	title: string;
	body: string;
}

export const steps: Step[] = [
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
		body: 'It was waiting while you read, so your choice comes back as its tool result. You don’t type a second prompt.'
	}
];
