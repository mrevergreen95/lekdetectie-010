import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { company, services, locations } from '@/lib/data';

const staticPaths = ['/', '/contact', '/over-ons', '/blog', '/privacy', '/algemene-voorwaarden', '/review'];

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog');
  const urls = [
    ...staticPaths,
    ...services.map((service) => `/diensten/${service.slug}`),
    ...locations.map((location) => `/locaties/${location.slug}`),
    ...posts.map((post) => `/blog/${post.slug}`),
  ];

  const today = new Date().toISOString().split('T')[0];

  const entries = urls
    .map((path) => {
      const isHome = path === '/';
      const priority = isHome ? '1.0' : path.startsWith('/diensten') || path.startsWith('/locaties') ? '0.8' : '0.7';
      const changefreq = isHome ? 'daily' : 'weekly';
      return `  <url>\n    <loc>${company.domain}${path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml' },
  });
};
