export type PublicationKind = 'journal' | 'conference' | 'thesis';

export interface Publication {
	title: string;
	authors: string[];
	venue: string;
	year: number;
	kind: PublicationKind;
	/** The open-access record: on HAL, or on Zenodo for a paper HAL does not hold. */
	record: { archive: 'HAL' | 'Zenodo'; href: string };
	/** The full text, from that record. */
	pdf?: string;
	/** The publisher's version, where there is one. */
	doi?: string;
	award?: string;
}

export const ME = 'Gabriel Darbord';

export const KIND_LABELS: Record<PublicationKind, string> = {
	journal: 'Journal',
	conference: 'Conference',
	thesis: 'PhD thesis',
};

/** A record on HAL, with its PDF, which HAL serves at the same name for every version. */
function hal(id: string, file: string, site = 'hal.science') {
	return { record: { archive: 'HAL' as const, href: `https://${site}/${id}` }, pdf: `https://${site}/${id}/file/${file}` };
}

/** Newest first. */
export const publications: Publication[] = [
	{
		title: 'AutoCodeReview: Continuously Promoting Code Quality through Merge Request Suggestions',
		authors: ['Kilian Bauvent', ME, 'Nicolas Hlad', 'Benoit Verhaeghe'],
		venue: 'IWST 2026, International Workshop on Smalltalk Technologies, Plovdiv',
		year: 2026,
		kind: 'conference',
		record: { archive: 'Zenodo', href: 'https://zenodo.org/records/22662836' },
		pdf: 'https://zenodo.org/records/22662836/files/IWST2026_paper_XXX19.pdf?download=1',
	},
	{
		title: 'Observability of Web Applications: An Industrial Case Study',
		authors: ['Anas Shatnawi', 'Bachar Rima', 'Zakarea Alshara', ME, 'Abdelhak-Djamel Seriai', 'Christophe Bortolaso'],
		venue: 'Journal of Systems and Software',
		year: 2026,
		kind: 'journal',
		...hal('hal-05588638', 'JSS-preprint.pdf'),
		doi: '10.1016/j.jss.2026.112886',
	},
	{
		title: 'Metamodel-Based Language-Agnostic Approach to Unit Test Generation from Execution Traces',
		authors: [ME],
		venue: 'Université de Lille',
		year: 2025,
		kind: 'thesis',
		...hal('tel-05600194', 'These_DARBORD_Gabriel.pdf', 'theses.hal.science'),
	},
	{
		title: 'Pharo Sound Design: Adding Auditory Feedback to a Live Programming Environment',
		authors: ['Domenico Cipriani', ME],
		venue: "JIM 2025, Journées d'Informatique Musicale, Lyon",
		year: 2025,
		kind: 'conference',
		...hal('hal-05102350', '15.pdf'),
	},
	{
		title: 'A Multi-Language Tool for Generating Unit Tests from Execution Traces',
		authors: [ME, 'Nicolas Anquetil', 'Benoit Verhaeghe', 'Anne Etien'],
		venue: 'SANER 2025, Montréal',
		year: 2025,
		kind: 'conference',
		...hal('hal-04841805', 'Darb25a.pdf'),
	},
	{
		title: 'Modest-Pharo: Unit Test Generation for Pharo Based on Traces and Metamodels',
		authors: [ME, 'Fabio Vandewaeter', 'Anne Etien', 'Nicolas Anquetil', 'Benoit Verhaeghe'],
		venue: 'IWST 2024, International Workshop on Smalltalk Technologies, Lille',
		year: 2024,
		kind: 'conference',
		...hal('hal-04622256', 'Darb24a.pdf'),
		award: 'Best Paper Award',
	},
	{
		title: 'Migrating the Communication Protocol of Client-Server Applications',
		authors: [ME, 'Benoit Verhaeghe', 'Anne Etien', 'Nicolas Anquetil', 'Anas Shatnawi', 'Abderrahmane Seriai', 'Mustapha Derras'],
		venue: 'IEEE Software',
		year: 2023,
		kind: 'journal',
		...hal('hal-04050310', 'Darb23a.pdf'),
		doi: '10.1109/MS.2023.3263019',
	},
	{
		title: 'A Unit Test Metamodel for Test Generation',
		authors: [ME, 'Anne Etien', 'Nicolas Anquetil', 'Benoit Verhaeghe', 'Mustapha Derras'],
		venue: 'IWST 2023, International Workshop on Smalltalk Technologies, Lyon',
		year: 2023,
		kind: 'conference',
		...hal('hal-04219649', 'Darb23b.pdf'),
	},
];
