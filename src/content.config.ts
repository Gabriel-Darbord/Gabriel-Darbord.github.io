import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tag = z
	.string()
	.regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'use lowercase words joined by hyphens, like "test-generation"');

const posts = defineCollection({
	loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z
			.object({
				title: z.string().min(1),
				/** One or two sentences: the list shows it under the title, and so do search engines. */
				description: z.string().min(1),
				date: z.coerce.date(),
				updated: z.coerce.date().optional(),
				tags: z.array(tag).default([]),
				cover: image().optional(),
				coverAlt: z.string().optional(),
				/** A draft shows in `npm run dev` only. */
				draft: z.boolean().default(false),
			})
			.refine((post) => !post.cover || post.coverAlt, {
				message: 'a cover needs a `coverAlt` describing it',
				path: ['coverAlt'],
			}),
});

export const collections = { posts };
