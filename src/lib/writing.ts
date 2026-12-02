import type { WritingEntry } from '../components/WritingList.astro';
import { externalPosts } from '../data/writing';
import { getPosts, postUrl } from './posts';

/** The posts written for other blogs, newest first. */
export const elsewhere: WritingEntry[] = externalPosts.map((post) => ({
	title: post.title,
	href: post.href,
	date: new Date(post.date),
	blog: post.blog,
}));

/** Posts from this site and from other blogs together, newest first. */
export async function getWriting(): Promise<WritingEntry[]> {
	const own = (await getPosts()).map((post) => ({
		title: post.data.title,
		href: postUrl(post),
		date: post.data.date,
	}));
	return [...own, ...elsewhere].sort((a, b) => b.date.valueOf() - a.date.valueOf());
}
