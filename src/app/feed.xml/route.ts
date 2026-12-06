import { getAllArticles } from '@/lib/markdown';
import { SITE_URL } from '@/config/site';

const SITE_TITLE = 'Write-ing Code';
const SITE_DESCRIPTION = '쉽게 읽을 수 있는 글과 코드를 씁니다.';

// 글은 배포할 때만 바뀌므로 빌드 시점에 한 번만 생성한다.
export const dynamic = 'force-static';

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function GET() {
  const items = getAllArticles()
    .map((article) => {
      const url = `${SITE_URL}/post/${encodeURIComponent(article.id)}`;
      const publishedAt = new Date(article.fileDate || article.date);

      return `
    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <description>${escapeXml(article.description ?? '')}</description>
      <pubDate>${publishedAt.toUTCString()}</pubDate>
    </item>`;
    })
    .join('');

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE_TITLE}</title>
    <link>${SITE_URL}</link>
    <description>${SITE_DESCRIPTION}</description>
    <language>ko</language>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />${items}
  </channel>
</rss>
`;

  return new Response(feed, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
