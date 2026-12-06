import { cache } from 'react';
import { PHASE_PRODUCTION_BUILD } from 'next/constants';
import { renderGithubMarkdownToHtml } from '@/lib/markdown';

const GITHUB_GRAPHQL_URL = 'https://api.github.com/graphql';
const REPOSITORY_OWNER = 'te-ing';
const REPOSITORY_NAME = 'nextjs-te-ing-blog';
const DAILY_LOG_CATEGORY_ID = 'DIC_kwDOOeQi_M4DMjUw';
// 공개 저장소의 Discussions에는 누구나 글을 쓸 수 있으므로, 블로그에는 본인 글만 노출한다.
const LOG_AUTHOR = 'te-ing';
const REVALIDATE_SECONDS = 600;
const PAGE_SIZE = 100;

const DISCUSSIONS_QUERY = `
  query DailyLogs($owner: String!, $name: String!, $categoryId: ID!, $first: Int!, $after: String) {
    repository(owner: $owner, name: $name) {
      discussions(
        categoryId: $categoryId
        first: $first
        after: $after
        orderBy: { field: CREATED_AT, direction: DESC }
      ) {
        pageInfo {
          hasNextPage
          endCursor
        }
        nodes {
          number
          title
          body
          bodyText
          createdAt
          author {
            login
          }
          labels(first: 10) {
            nodes {
              name
            }
          }
          reactions {
            totalCount
          }
          comments {
            totalCount
          }
        }
      }
    }
  }
`;

interface DiscussionNode {
  number: number;
  title: string;
  body: string;
  bodyText: string;
  createdAt: string;
  author: { login: string } | null;
  labels: { nodes: { name: string }[] } | null;
  reactions: { totalCount: number };
  comments: { totalCount: number };
}

interface DiscussionConnection {
  pageInfo: { hasNextPage: boolean; endCursor: string | null };
  nodes: DiscussionNode[];
}

export interface Log {
  number: number;
  title: string;
  contentHtml: string;
  excerpt: string;
  createdAt: string;
  /** KST 기준 `YYYY-MM` */
  monthKey: string;
  /** KST 기준 `MM.DD 요일` */
  dateLabel: string;
  tags: string[];
  reactionCount: number;
  commentCount: number;
}

export interface LogMonth {
  /** URL에 쓰는 `YYYY-MM` */
  key: string;
  logs: Log[];
}

// GitHub의 createdAt은 UTC라서, 자정 전후에 쓴 글이 다른 날·다른 달로 넘어가지 않게 KST로 변환한다.
const kstDateFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Seoul',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

const kstWeekdayFormatter = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'Asia/Seoul',
  weekday: 'short',
});

async function fetchDiscussionPage(
  token: string,
  after: string | null
): Promise<DiscussionConnection> {
  const response = await fetch(GITHUB_GRAPHQL_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query: DISCUSSIONS_QUERY,
      variables: {
        owner: REPOSITORY_OWNER,
        name: REPOSITORY_NAME,
        categoryId: DAILY_LOG_CATEGORY_ID,
        first: PAGE_SIZE,
        after,
      },
    }),
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!response.ok) {
    throw new Error(`GitHub Discussions 요청 실패: ${response.status}`);
  }

  const { data, errors } = await response.json();
  if (errors?.length) {
    throw new Error(`GitHub Discussions 응답 오류: ${errors[0].message}`);
  }

  return data.repository.discussions;
}

async function fetchAllDiscussions(token: string): Promise<DiscussionNode[]> {
  const discussions: DiscussionNode[] = [];
  let after: string | null = null;

  do {
    const page: DiscussionConnection = await fetchDiscussionPage(token, after);
    discussions.push(...page.nodes);
    after = page.pageInfo.hasNextPage ? page.pageInfo.endCursor : null;
  } while (after);

  return discussions;
}

async function toLog(discussion: DiscussionNode): Promise<Log> {
  const createdAt = new Date(discussion.createdAt);
  const [year, month, day] = kstDateFormatter.format(createdAt).split('-');
  const weekday = kstWeekdayFormatter.format(createdAt);

  return {
    number: discussion.number,
    title: discussion.title,
    contentHtml: await renderGithubMarkdownToHtml(discussion.body),
    excerpt: discussion.bodyText.replace(/\s+/g, ' ').trim(),
    createdAt: discussion.createdAt,
    monthKey: `${year}-${month}`,
    dateLabel: `${month}.${day} ${weekday}`,
    tags: discussion.labels?.nodes.map((label) => label.name) ?? [],
    reactionCount: discussion.reactions.totalCount,
    commentCount: discussion.comments.totalCount,
  };
}

/** 최신순으로 정렬된 전체 로그 */
export const getAllLogs = cache(async (): Promise<Log[]> => {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    // 토큰이 없는 환경에서도 빌드가 깨지지 않도록 빈 목록으로 처리한다.
    console.warn('GITHUB_TOKEN이 없어 로그를 불러오지 않습니다.');
    return [];
  }

  let discussions: DiscussionNode[];
  try {
    discussions = await fetchAllDiscussions(token);
  } catch (error) {
    // 배포된 뒤의 재생성에서는 예외를 그대로 던져 Next.js가 이전 페이지를 유지하게 한다.
    if (process.env.NEXT_PHASE !== PHASE_PRODUCTION_BUILD) throw error;

    // 빌드 중에는 로그 조회 실패가 블로그 전체 배포를 막지 않도록 빈 목록으로 넘긴다.
    console.error('로그를 불러오지 못해 빈 목록으로 빌드합니다.', error);
    return [];
  }
  const ownDiscussions = discussions.filter(
    (discussion) => discussion.author?.login === LOG_AUTHOR
  );

  return Promise.all(ownDiscussions.map(toLog));
});

/** 최신 월부터 정렬된 월별 로그 */
export const getLogMonths = cache(async (): Promise<LogMonth[]> => {
  const logs = await getAllLogs();
  const months: LogMonth[] = [];

  for (const log of logs) {
    const lastMonth = months.at(-1);
    if (lastMonth?.key === log.monthKey) {
      lastMonth.logs.push(log);
    } else {
      months.push({ key: log.monthKey, logs: [log] });
    }
  }

  return months;
});

/** `2026-12` → `2026년 12월` */
export function formatMonthLabel(monthKey: string): string {
  const [year, month] = monthKey.split('-');
  return `${year}년 ${Number(month)}월`;
}

/** `2026-12` → `2026.12` */
export function formatMonthShortLabel(monthKey: string): string {
  return monthKey.replace('-', '.');
}
