/** The CV in English and in French. The PDFs are built from Gabriel-Darbord/cv, from the same content. */
export type Lang = 'en' | 'fr';

export interface Entry {
	title: string;
	place: string;
	period?: string;
	/** Where the title leads, for an entry that has a page of its own. */
	href?: string;
	points?: string[];
}

export interface Cv {
	lang: Lang;
	/** Where this version lives on the site. */
	href: string;
	description: string;
	/** The profile: what I work on, in two sentences. */
	intro: string;
	/** How the link to this version reads, written in its own language. */
	name: string;
	labels: {
		experience: string;
		teaching: string;
		software: string;
		education: string;
		awards: string;
		talks: string;
		service: string;
		publications: string;
		contact: string;
		skills: string;
		languages: string;
		interests: string;
		download: string;
		otherVersion: string;
	};
	experience: Entry[];
	teaching: Entry[];
	software: Entry[];
	education: Entry[];
	awards: Entry[];
	talks: Entry[];
	service: Entry[];
	skills: { label: string; items: string[] }[];
	spokenLanguages: { language: string; level: string }[];
	interests: string[];
}

const release = 'https://github.com/Gabriel-Darbord/cv/releases/download/latest';

/** The PDF of each version, rebuilt on every change to the CV repository. */
export const pdf: Record<Lang, string> = {
	en: `${release}/gabriel-darbord-cv-en.pdf`,
	fr: `${release}/gabriel-darbord-cv-fr.pdf`,
};

export const cvs: Record<Lang, Cv> = {
	en: {
		lang: 'en',
		href: '/cv',
		description: "Gabriel Darbord's CV: experience, teaching, software, education, talks and publications.",
		intro:
			'Research engineer in software engineering, working on how software evolves and on the tools that change it: tools for AI coding agents, automated code review, test selection and data migration. I build and release open-source tools, and publish the results in peer-reviewed venues.',
		name: 'English',
		labels: {
			experience: 'Experience',
			teaching: 'Teaching and supervision',
			software: 'Software',
			education: 'Education',
			awards: 'Awards',
			talks: 'Talks',
			service: 'Service',
			publications: 'Publications',
			contact: 'Contact',
			skills: 'Skills',
			languages: 'Languages',
			interests: 'Interests',
			download: 'Download the PDF',
			otherVersion: 'Version française',
		},
		experience: [
			{
				title: 'Research engineer',
				place: 'Berger-Levrault',
				period: 'Feb 2026 – present',
				points: [
					'Build tools that let AI coding agents work on live programs, and study how agents use them, from benchmarks and usage data.',
					'Develop automated code review that comments on merge requests with fixes developers apply directly; compare rule-based checks with AI reviewers.',
					'Select the tests a change can affect, from what each test covers, to cut the time large test suites take to run.',
					"Design data migrations that carry an application's data across schemas and databases when its architecture changes.",
				],
			},
			{
				title: 'PhD candidate in computer science',
				place: 'Université de Lille, Inria and Berger-Levrault, Lille',
				period: 'Oct 2022 – Dec 2025',
				points: [
					'Turned execution traces of legacy applications into readable unit tests, for any language, through metamodels.',
					'Published 5 peer-reviewed papers, in IEEE Software and at SANER, IWST and JIM; Best Paper Award at IWST 2024.',
				],
			},
			{
				title: 'Software engineering intern',
				place: 'Berger-Levrault, Montpellier',
				period: 'Feb – Jul 2022',
				points: [
					'Migrated the communication protocol of client-server applications moving from Java to Angular; published in IEEE Software.',
				],
			},
		],
		teaching: [
			{
				title: 'Internship supervisor',
				place: 'Berger-Levrault',
				period: '2026',
				points: [
					'Co-supervised an intern and advised another on control-flow analysis; interviewed internship candidates.',
				],
			},
			{
				title: 'Teaching assistant',
				place: 'Université de Lille',
				period: '2023 – 2024',
				points: [
					"Advanced software design, Master's: 36 hours of tutorials.",
					"Full-stack JavaScript, Bachelor's: 18 hours of tutorials.",
				],
			},
			{
				title: 'Mentor',
				place: 'Google Summer of Code, Pharo Consortium',
				period: 'Summer 2023',
				points: [
					"Co-mentored a student improving DrTest, Pharo's test runner, through code review and design advice; the project passed.",
				],
			},
		],
		software: [
			{
				title: 'pharo-agent, PLexus, Pharo MCP',
				place: 'Creator and maintainer',
				href: '/projects',
				points: ['Let AI coding agents create Pharo images and work inside them, live; released frequently.'],
			},
			{
				title: 'Moose',
				place: 'Maintainer',
				href: 'https://modularmoose.org',
				points: [
					'Maintain Moose, a platform that analyses software written in many languages: its code models, importers and tools.',
					'Created MooseNexus: reproducible models of Java and TypeScript projects, shared as versioned artifacts.',
				],
			},
			{
				title: 'Pharo',
				place: 'Contributor',
				href: 'https://pharo.org',
				points: [
					'Regular contributions to Pharo since version 13.',
					'Created OpenTelemetry and PCRE2 bindings for Pharo.',
				],
			},
		],
		education: [
			{
				title: 'PhD in computer science',
				place: 'Université de Lille, Inria',
				period: 'Oct 2022 – Dec 2025',
				points: ['Advised by Anne Etien and Nicolas Anquetil.'],
			},
			{ title: "Master's in software engineering", place: 'Université de Montpellier', period: 'Sep 2020 – Jul 2022' },
			{ title: "Bachelor's in computer science", place: 'Université de Montpellier', period: 'Sep 2017 – Jun 2020' },
		],
		awards: [
			{ title: 'Best Paper Award', place: 'IWST 2024, for Modest-Pharo', period: '2024' },
			{ title: 'Innovation Technology Awards, nominee', place: 'ESUG 2026, for Pharo MCP', period: '2026' },
		],
		talks: [
			{ title: 'ESUG 2026, Plovdiv', place: 'PCRE2 for Pharo, in Show Us Your Project', period: '2026' },
			{ title: 'SANER 2025, Montréal', place: 'Multi-language unit test generation', period: '2025' },
			{ title: 'CRIStAL evaluation by HCERES, Lille', place: 'Automatic test generation, invited', period: '2024' },
			{ title: 'IWST 2024, Lille', place: 'Unit test generation for Pharo', period: '2024' },
			{ title: 'IWST 2023, Lyon', place: 'A unit test metamodel for test generation', period: '2023' },
		],
		service: [
			{ title: 'Program committee', place: 'IWST 2026', period: '2026' },
			{ title: 'Student volunteer', place: 'ESUG 2023, Lyon, and ESUG 2024, Lille', period: '2023, 2024' },
		],
		skills: [
			{
				label: 'Fields',
				items: [
					'Software evolution',
					'Program analysis',
					'Software testing',
					'AI coding agents',
					'Code review',
					'Model-driven engineering',
				],
			},
			{
				label: 'Research',
				items: ['Empirical evaluation', 'Tool building', 'Scientific writing', 'Peer review', 'Public speaking'],
			},
			{
				label: 'Teaching and teamwork',
				items: ['Teaching', 'Mentoring', 'Supervision', 'Open-source collaboration'],
			},
			{ label: 'Programming', items: ['Pharo', 'Java', 'TypeScript', 'Python', 'SQL', 'C/C++'] },
			{
				label: 'Tools',
				items: ['Git', 'CI/CD', 'Docker', 'OpenTelemetry', 'Elasticsearch', 'Model Context Protocol'],
			},
		],
		spokenLanguages: [
			{ language: 'French', level: 'native' },
			{ language: 'English', level: 'fluent' },
		],
		interests: ['Music and sound design', 'Astronomy', 'Hiking'],
	},
	fr: {
		lang: 'fr',
		href: '/cv/fr',
		description:
			'Le CV de Gabriel Darbord : expérience, enseignement, logiciels, formation, communications et publications.',
		intro:
			'Ingénieur de recherche en génie logiciel, spécialisé dans l’évolution du logiciel et les outils qui le font évoluer : outils pour les agents d’IA de programmation, revue de code automatique, sélection de tests et migration de données. Je conçois et diffuse des outils open source, et publie les résultats dans des revues et conférences à comité de lecture.',
		name: 'Français',
		labels: {
			experience: 'Expérience professionnelle',
			teaching: 'Enseignement et encadrement',
			software: 'Logiciels',
			education: 'Formation',
			awards: 'Distinctions',
			talks: 'Communications',
			service: 'Service à la communauté',
			publications: 'Publications',
			contact: 'Contact',
			skills: 'Compétences',
			languages: 'Langues',
			interests: 'Centres d’intérêt',
			download: 'Télécharger le PDF',
			otherVersion: 'English version',
		},
		experience: [
			{
				title: 'Ingénieur de recherche',
				place: 'Berger-Levrault',
				period: 'févr. 2026 – aujourd’hui',
				points: [
					'Conception d’outils pour que les agents d’IA de programmation travaillent sur des programmes vivants ; étude de leur usage, par bancs d’essai et données d’usage.',
					'Développement d’une revue de code automatique qui commente les merge requests avec des correctifs applicables directement ; comparaison des règles d’analyse et des relecteurs IA.',
					'Sélection des tests qu’un changement peut affecter, d’après leur couverture, pour réduire la durée des grandes suites de tests.',
					'Migration des données d’une application entre schémas et bases de données quand son architecture change.',
				],
			},
			{
				title: 'Doctorant en informatique',
				place: 'Université de Lille, Inria et Berger-Levrault, Lille',
				period: 'oct. 2022 – déc. 2025',
				points: [
					'Génération de tests unitaires lisibles à partir de traces d’exécution, pour tout langage, grâce aux métamodèles.',
					'5 articles à comité de lecture, dans IEEE Software et à SANER, IWST et JIM ; Best Paper Award à IWST 2024.',
				],
			},
			{
				title: 'Stagiaire en génie logiciel',
				place: 'Berger-Levrault, Montpellier',
				period: 'févr. – juill. 2022',
				points: [
					'Migration du protocole de communication d’applications client-serveur passant de Java à Angular ; publiée dans IEEE Software.',
				],
			},
		],
		teaching: [
			{
				title: 'Encadrant de stages',
				place: 'Berger-Levrault',
				period: '2026',
				points: [
					'Co-encadrement d’un stagiaire et suivi d’un autre sur l’analyse de flot de contrôle ; entretiens de recrutement de stagiaires.',
				],
			},
			{
				title: 'Chargé de TD',
				place: 'Université de Lille',
				period: '2023 – 2024',
				points: ['Conception avancée, en master : 36 h de TD.', 'JavaScript Full Stack, en licence : 18 h de TD.'],
			},
			{
				title: 'Mentor',
				place: 'Google Summer of Code, Pharo Consortium',
				period: 'été 2023',
				points: [
					'Co-encadrement d’un étudiant améliorant DrTest, l’outil de test de Pharo : revue de code, conseils de conception ; projet validé.',
				],
			},
		],
		software: [
			{
				title: 'pharo-agent, PLexus, Pharo MCP',
				place: 'Créateur et mainteneur',
				href: '/projects',
				points: [
					'Permettent aux agents d’IA de programmation de créer des images Pharo et d’y travailler en direct ; versions fréquentes.',
				],
			},
			{
				title: 'Moose',
				place: 'Mainteneur',
				href: 'https://modularmoose.org',
				points: [
					'Maintenance de Moose, une plateforme qui analyse des logiciels écrits dans de nombreux langages : ses modèles de code, ses importeurs et ses outils.',
					'Création de MooseNexus : modèles reproductibles de projets Java et TypeScript, partagés comme artefacts versionnés.',
				],
			},
			{
				title: 'Pharo',
				place: 'Contributeur',
				href: 'https://pharo.org',
				points: [
					'Contributions régulières à Pharo depuis la version 13.',
					'Création d’OpenTelemetry et de l’interface PCRE2 pour Pharo.',
				],
			},
		],
		education: [
			{
				title: 'Doctorat en informatique',
				place: 'Université de Lille, Inria',
				period: 'oct. 2022 – déc. 2025',
				points: ['Dirigé par Anne Etien et Nicolas Anquetil.'],
			},
			{ title: 'Master génie logiciel', place: 'Université de Montpellier', period: 'sept. 2020 – juill. 2022' },
			{ title: 'Licence informatique', place: 'Université de Montpellier', period: 'sept. 2017 – juin 2020' },
		],
		awards: [
			{ title: 'Best Paper Award', place: 'IWST 2024, pour Modest-Pharo', period: '2024' },
			{ title: 'Innovation Technology Awards, nommé', place: 'ESUG 2026, pour Pharo MCP', period: '2026' },
		],
		talks: [
			{ title: 'ESUG 2026, Plovdiv', place: 'PCRE2 pour Pharo, Show Us Your Project', period: '2026' },
			{ title: 'SANER 2025, Montréal', place: 'Génération de tests unitaires multilangage', period: '2025' },
			{ title: 'Évaluation HCERES du CRIStAL, Lille', place: 'Génération automatique de tests, invité', period: '2024' },
			{ title: 'IWST 2024, Lille', place: 'Génération de tests unitaires pour Pharo', period: '2024' },
			{ title: 'IWST 2023, Lyon', place: 'Un métamodèle de tests unitaires', period: '2023' },
		],
		service: [
			{ title: 'Comité de programme', place: 'IWST 2026', period: '2026' },
			{ title: 'Étudiant bénévole', place: 'ESUG 2023, Lyon, et ESUG 2024, Lille', period: '2023, 2024' },
		],
		skills: [
			{
				label: 'Domaines',
				items: [
					'Évolution du logiciel',
					'Analyse de programmes',
					'Test logiciel',
					'Agents d’IA de programmation',
					'Revue de code',
					'Ingénierie dirigée par les modèles',
				],
			},
			{
				label: 'Recherche',
				items: [
					'Évaluation empirique',
					'Conception d’outils',
					'Rédaction scientifique',
					'Relecture d’articles',
					'Prise de parole',
				],
			},
			{
				label: 'Transmission et collaboration',
				items: ['Enseignement', 'Mentorat', 'Encadrement', 'Collaboration open source'],
			},
			{ label: 'Programmation', items: ['Pharo', 'Java', 'TypeScript', 'Python', 'SQL', 'C/C++'] },
			{
				label: 'Outils',
				items: ['Git', 'CI/CD', 'Docker', 'OpenTelemetry', 'Elasticsearch', 'Model Context Protocol'],
			},
		],
		spokenLanguages: [
			{ language: 'Français', level: 'langue maternelle' },
			{ language: 'Anglais', level: 'courant' },
		],
		interests: ['Musique et design sonore', 'Astronomie', 'Randonnée'],
	},
};
