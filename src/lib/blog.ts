import type { CollectionEntry } from 'astro:content';

type BlogPost = CollectionEntry<'blog'>;

export const getTodayInJst = () =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Tokyo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

export const getPublishedBlogPosts = (posts: BlogPost[], todayInJst = getTodayInJst()) =>
  posts
    .filter((post) => post.data.pubDate <= todayInJst)
    .sort((a, b) => b.data.pubDate.localeCompare(a.data.pubDate));
