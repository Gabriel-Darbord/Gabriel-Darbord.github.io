/** Posts I wrote for other blogs, newest first. */
export interface ExternalPost {
	title: string;
	date: string;
	blog: string;
	href: string;
}

const evref = 'Evref-BL blog';
const moose = 'Moose blog';

export const externalPosts: ExternalPost[] = [
	{
		title: 'Analytics for the Pharo agent tools, with process mining',
		date: '2026-11-27',
		blog: evref,
		href: 'https://evref-bl.github.io/posts/pharo-agent-analytics/',
	},
	{
		title: 'Observability for the Pharo agent tools, with OpenTelemetry',
		date: '2026-11-27',
		blog: evref,
		href: 'https://evref-bl.github.io/posts/pharo-tools-observability/',
	},
	{
		title: 'pharo-image-fs: a live Pharo image as files',
		date: '2026-11-25',
		blog: evref,
		href: 'https://evref-bl.github.io/posts/pharo-image-fs/',
	},
	{
		title: 'The pharo-agent plugin: Pharo for your coding agent, in one install',
		date: '2026-11-24',
		blog: evref,
		href: 'https://evref-bl.github.io/posts/pharo-agent-plugin/',
	},
	{
		title: 'PLexus: as many Pharo images as your agent needs',
		date: '2026-11-24',
		blog: evref,
		href: 'https://evref-bl.github.io/posts/plexus/',
	},
	{
		title: 'Pharo MCP: let AI agents work inside a Pharo image',
		date: '2026-11-24',
		blog: evref,
		href: 'https://evref-bl.github.io/posts/pharo-mcp/',
	},
	{
		title: 'FAST-Java v5: a model of what Java writes',
		date: '2026-11-20',
		blog: moose,
		href: 'https://modularmoose.org/blog/2026-11-20-fast-java-v5/',
	},
	{
		title: 'Checking FAST-Java against the Java Language Specification',
		date: '2026-11-20',
		blog: moose,
		href: 'https://modularmoose.org/blog/2026-11-20-fast-java-jls-compliance/',
	},
	{
		title: 'Building and sharing Moose models with MooseNexus',
		date: '2026-10-21',
		blog: moose,
		href: 'https://modularmoose.org/blog/2026-10-21-building-and-sharing-models-with-moosenexus/',
	},
];
