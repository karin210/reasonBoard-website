export interface Principle {
	title: string;
	body: string;
}

export const principles: Principle[] = [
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
];
