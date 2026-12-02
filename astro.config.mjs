// @ts-check

import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
	site: 'https://darbord.fr',
	trailingSlash: 'ignore',
	integrations: [sitemap()],
	markdown: {
		shikiConfig: {
			themes: { light: 'github-light', dark: 'github-dark' },
			langAlias: { st: 'smalltalk', pharo: 'smalltalk' },
		},
	},
	// The fonts are fetched once at build time and served from the site itself.
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: 'Roboto Slab',
			cssVariable: '--font-display',
			weights: ['300 800'],
			styles: ['normal'],
			subsets: ['latin', 'latin-ext'],
			fallbacks: ['Georgia', 'serif'],
		},
		{
			provider: fontProviders.fontsource(),
			name: 'Lato',
			cssVariable: '--font-body',
			weights: [400, 700],
			styles: ['normal', 'italic'],
			subsets: ['latin', 'latin-ext'],
			fallbacks: ['system-ui', 'sans-serif'],
		},
	],
});
