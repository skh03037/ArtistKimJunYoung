import { siteConfig } from '../data/site.js';
import { columns } from '../data/columns.js';
import { newsItems } from '../data/news.js';
import { buildMetaDescription, escapeXml, toRfc822Date, toSortTimestamp } from '../utils/seo';

interface RssItem {
  title: string;
  link: string;
  guid: string;
  description: string;
  pubDate: string;
  category: string;
  sortTime: number;
}

export async function GET() {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');

  const columnItems: RssItem[] = columns.map((col) => {
    const link = `${baseUrl}/column/${col.id}/`;
    return {
      title: col.title,
      link,
      guid: link,
      description: buildMetaDescription(col.content || '', 180),
      pubDate: toRfc822Date(col.date),
      category: col.category || '미술 칼럼',
      sortTime: toSortTimestamp(col.date),
    };
  });

  const newsFeedItems: RssItem[] = newsItems.map((item) => {
    const link = `${baseUrl}/news/#news-${item.id}`;
    return {
      title: `[${item.source}] ${item.title}`,
      link,
      guid: link,
      description: buildMetaDescription(item.summary || item.title, 180),
      pubDate: toRfc822Date(item.date),
      category: item.category || '전시 소식',
      sortTime: toSortTimestamp(item.date),
    };
  });

  const items = [...columnItems, ...newsFeedItems].sort((a, b) => b.sortTime - a.sortTime);
  const lastBuildDate = items[0]?.pubDate || new Date().toUTCString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteConfig.siteName)}</title>
    <link>${baseUrl}/</link>
    <description>${escapeXml(siteConfig.defaultDescription)}</description>
    <language>ko</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml" />
${items
  .map(
    (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="true">${escapeXml(item.guid)}</guid>
      <category>${escapeXml(item.category)}</category>
      <pubDate>${item.pubDate}</pubDate>
      <description>${escapeXml(item.description)}</description>
    </item>`
  )
 .join('\n')}
')}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
}
