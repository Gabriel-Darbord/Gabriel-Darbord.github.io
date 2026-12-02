export interface Link {
	label: string;
	href: string;
}

export interface Project {
	name: string;
	/** What it is about, in a word or two. */
	area: string;
	description: string;
	href: string;
	/** Related code and the posts that present it. */
	links?: Link[];
	/** Shown on the home page. */
	featured?: boolean;
}

const gh = (repository: string) => `https://github.com/${repository}`;

/** The projects worth showing, best first. Everything else is on GitHub. */
export const projects: Project[] = [
	{
		name: 'pharo-agent',
		area: 'AI agents',
		description:
			'Lets AI coding agents create Pharo images and work inside them, live.',
		href: gh('Evref-BL/pharo-agent-plugin'),
		links: [
			{ label: 'Pharo MCP', href: gh('Evref-BL/MCP') },
			{ label: 'PLexus', href: gh('Evref-BL/PLexus') },
			{ label: 'Post', href: 'https://evref-bl.github.io/posts/pharo-agent-plugin/' },
		],
		featured: true,
	},
	{
		name: 'MooseNexus',
		area: 'Software analysis',
		description:
			'Reproducible models of software: builds models of Java and TypeScript projects, and shares them as versioned artifacts that record how they were made.',
		href: gh('moosetechnology/MooseNexus'),
		links: [
			{
				label: 'Post',
				href: 'https://modularmoose.org/blog/2026-10-21-building-and-sharing-models-with-moosenexus/',
			},
		],
		featured: true,
	},
	{
		name: 'FAST-Java',
		area: 'Software analysis',
		description:
			'A complete model of Java syntax, from Java 8 to 25, to analyse and transform Java code. Checked against the whole JDK and the language specification.',
		href: gh('moosetechnology/FAST-JAVA'),
		links: [
			{ label: 'v5', href: 'https://modularmoose.org/blog/2026-11-20-fast-java-v5/' },
			{ label: 'JLS coverage', href: 'https://modularmoose.org/blog/2026-11-20-fast-java-jls-compliance/' },
		],
		featured: true,
	},
	{
		name: 'Modest',
		area: 'Test generation',
		description:
			'Generates readable unit tests from execution traces, for any language, through models of the traces, the values they carry and the tests. The tool of my PhD.',
		href: gh('Evref-BL/Modest'),
		links: [
			{ label: 'Thesis', href: 'https://theses.hal.science/tel-05600194' },
			{ label: 'Famix-Value', href: gh('moosetechnology/Famix-Value') },
			{ label: 'Famix-UnitTest', href: gh('moosetechnology/Famix-UnitTest') },
			{ label: 'Famix-OpenTelemetry', href: gh('moosetechnology/Famix-OpenTelemetry') },
		],
	},
	{
		name: 'pharo-image-fs',
		area: 'AI agents',
		description:
			'Shows a running program as a folder of source files, so that agents, and people, change live code with ordinary file tools.',
		href: gh('Evref-BL/pharo-image-fs'),
		links: [{ label: 'Post', href: 'https://evref-bl.github.io/posts/pharo-image-fs/' }],
	},
	{
		name: 'pharo-pcre2',
		area: 'Libraries',
		description: 'Standard, Perl-compatible regular expressions for Pharo, in pure Pharo or bound to the PCRE2 library.',
		href: gh('Gabriel-Darbord/pharo-pcre2'),
	},
	{
		name: 'OpenTelemetry for Pharo',
		area: 'Observability',
		description: 'The observability standard for Pharo: traces methods without changing them, and gives the OpenTelemetry API to code that reports more.',
		href: gh('Gabriel-Darbord/opentelemetry-pharo'),
	},
	{
		name: 'Replay',
		area: 'Developer tools',
		description: 'Records what you do in a Pharo image and plays it back, as scenarios, macros or shortcuts.',
		href: gh('Gabriel-Darbord/Replay'),
	},
	{
		name: 'Pharo Sound Design',
		area: 'Sound',
		description: 'Auditory feedback in a programming environment, so that what happens in it can be heard.',
		href: gh('Gabriel-Darbord/PharoSoundDesign'),
		links: [{ label: 'Paper', href: 'https://hal.science/hal-05102350' }],
	},
];

export const featuredProjects = projects.filter((project) => project.featured);
