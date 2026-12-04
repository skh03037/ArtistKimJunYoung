import { siteConfig } from '../data/site.js';
import { artworks } from '../data/artworks.js';
import { columns } from '../data/columns.js';
import { isUntitledArtwork } from '../utils/seo';

export async function GET() {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const today = new Date().toISOString().split('T')[0];

  const staticRoutes = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/column/', priority: '0.9', changefreq: 'weekly' },
    { path: '/review/', priority: '0.8', changefreq: 'monthly' },
    { path: '/review/lee-jaeeon/', priority: '0.8', changefreq: 'monthly' },
    { path: '/review/artist-newspaper/', priority: '0.8', changefreq: 'monthly' },
    { path: '/news/', priority: '0.8', changefreq: 'weekly' },
    { path: '/about/', priority: '0.8', changefreq: 'monthly' },
    { path: '/contact/', priority: '0.7', changefreq: 'monthly' },
  ];

  const columnRoutes = columns.map((col) => ({
    path: `/column/${col.id}/`,
    priority: '0.8',
    changefreq: 'monthly',
    lastmod: col.date ? `${col.date.replace('.', '-')}-01` : today,
  }));

  const artworkRoutes = artworks
    .filter((work) => !isUntitledArtwork(work))
    .map((work) => ({
    path: `/works/${work.id}/`,
    priority: '0.7',
    changefreq: 'monthly',
    lastmod: today,
  }));

  const allUrls = [...staticRoutes, ...columnRoutes, ...artworkRoutes];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (entry) => `  <url>
    <loc>${baseUrl}${entry.path}</loc>
    <lastmod>${entry.lastmod || today}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
