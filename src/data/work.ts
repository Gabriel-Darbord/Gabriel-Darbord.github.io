/** What I work on now, at Berger-Levrault. */
export interface Topic {
	id: string;
	title: string;
	/** One sentence, for the home page. */
	summary: string;
	/** A few more, for the research page. */
	details: string;
}

export const topics: Topic[] = [
	{
		id: 'agents',
		title: 'Tools for AI agents',
		summary: 'What makes a tool work for an AI coding agent, and how agents use the tools they are given.',
		details:
			'A coding agent is only as good as its tools. I build tools for agents and study how agents use them: what they reach for, where they struggle, how they recover. Pharo is one of the environments I build for, where agents create live images and browse, change and test the code inside them.',
	},
	{
		id: 'code-review',
		title: 'Automated code review',
		summary: 'Automating the checks of code review, and making their suggestions worth applying.',
		details:
			'Review is where a change gets checked before it lands, and much of that checking can be automated, by rules over models of the code or by AI reviewers. I study both, and how developers take their suggestions. AutoCodeReview is one place where we put this into practice: it comments on merge requests with fixes developers can apply directly.',
	},
	{
		id: 'test-selection',
		title: 'Test selection',
		summary: 'Running only the tests a change can affect.',
		details:
			'Test suites grow until running all of them on every change costs too much. Test selection picks the tests a change can affect, from what each test covers. Functional test suites, slow by nature, are one place where we apply it.',
	},
	{
		id: 'data-migration',
		title: 'Data migration',
		summary: 'Moving the data along when an application changes its architecture.',
		details:
			'Migrating an application also means migrating its data, often between different schemas and databases. I work on approaches that can be reused from one migration to the next.',
	},
];
