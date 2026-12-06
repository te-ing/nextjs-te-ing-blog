import type { MetadataRoute } from 'next';
import { getAllArticles } from '@/lib/markdown';
import { getLogMonths } from '@/lib/logs';
import { SITE_URL } from '@/config/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = getAllArticles();
  const logMonths = await getLogMonths();

  const latestArticleDate = articles.reduce<Date>((latest, article) => {
    const candidate = new Date(article.date ?? article.fileDate);
    return candidate > latest ? candidate : latest;
  }, new Date(0));

  const postUrls = articles.map((article) => ({
    url: `${SITE_URL}/post/${article.id}`,
    lastModified: new Date(article.date ?? article.fileDate),
    priority: 0.9,
  }));

  // 최신 달은 /log가 대표 주소이므로 그 이전 달만 따로 싣는다.
  const logMonthUrls = logMonths.slice(1).map((month) => ({
    url: `${SITE_URL}/log/${month.key}`,
    priority: 0.4,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: latestArticleDate,
      priority: 1,
    },
    {
      url: `${SITE_URL}/post`,
      lastModified: latestArticleDate,
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/log`,
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/about`,
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/about/detail`,
      priority: 0.5,
    },
    ...postUrls,
    ...logMonthUrls,
  ];
}
