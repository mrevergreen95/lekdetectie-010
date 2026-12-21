import { getCollection } from 'astro:content';
import { company } from '@/lib/data';

export async function GET() {
  const posts = (await getCollection('blog'))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
    .map((post) => ({
      slug: post.slug,
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate.toISOString(),
      heroImage: post.data.heroImage ?? '/images/hero-rotterdam.jpg',
      url: `${company.domain}/blog/${post.slug}`,
    }));

  return new Response(JSON.stringify(posts), {
    headers: { 'Content-Type': 'application/json' },
  });
}
