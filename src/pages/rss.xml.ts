import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { url, dateValue, SITE_NAME } from '../utils/site';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET(context: APIContext) {
  const site = context.site!;
  const posts = (await getCollection('blog')).sort((a, b) => dateValue(b.data.pubDate) - dateValue(a.data.pubDate));

  const items = posts
    .map((post) => {
      const link = new URL(url(`blog/${post.id}`), site).href;
      const date = post.data.pubDate ? `<pubDate>${post.data.pubDate.toUTCString()}</pubDate>` : '';
      return `<item><title>${esc(post.data.title)}</title><link>${link}</link><guid>${link}</guid>${date}<description>${esc(post.data.description)}</description></item>`;
    })
    .join('');

  const home = new URL(url('/'), site).href;
  const self = new URL(url('rss.xml'), site).href;
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><atom:link href="${self}" rel="self" type="application/rss+xml"/><title>${SITE_NAME}</title><link>${home}</link><description>Открытый блог о технологиях</description><language>ru</language>${items}</channel></rss>`;

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
