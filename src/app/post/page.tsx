import { getAllArticles, getAllTags, getCategoryCounts } from '@/lib/markdown';
import Layout from '@/components/Layout';
import PostList, { PostListView } from '@/components/PostList';
import { Suspense } from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '전체 글',
  description: '개발 및 회고를 정리합니다.',
  alternates: {
    canonical: '/post',
  },
};

export default function PostPage() {
  const postListProps = {
    articles: getAllArticles(),
    tags: getAllTags(),
    categories: getCategoryCounts(),
  };

  return (
    <Layout>
      {/* PostList는 useSearchParams 때문에 클라이언트에서만 렌더링되므로,
          정적 HTML에는 필터를 적용하지 않은 전체 목록을 담아 둔다. */}
      <Suspense
        fallback={
          <PostListView
            {...postListProps}
            selectedTag={null}
            selectedCategory={null}
            showAll
          />
        }
      >
        <PostList {...postListProps} />
      </Suspense>
    </Layout>
  );
}
