'use client';

import { ArticlePreview } from '@/lib/markdown';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import TagBox from './TagBox';
import CategoryBox from './CategoryBox';
import { resolveCategory, type CategoryCount } from '@/lib/categories';
import { getPostListHref } from '@/lib/postFilter';
import { useEffect, useRef } from 'react';
import { usePostContext } from '@/app/post/postContext';

interface PostListProps {
  articles: ArticlePreview[];
  tags: string[];
  categories: CategoryCount[];
}

interface PostListViewProps extends PostListProps {
  selectedTag: string | null;
  selectedCategory: string | null;
  /** 무한 스크롤 없이 모든 글을 한 번에 렌더링한다. */
  showAll?: boolean;
}

/** 주소의 쿼리스트링으로 필터를 적용한 포스트 목록 */
export default function PostList(props: PostListProps) {
  const searchParams = useSearchParams();

  return (
    <PostListView
      {...props}
      selectedTag={searchParams.get('tag')}
      selectedCategory={searchParams.get('category')}
    />
  );
}

/**
 * useSearchParams를 쓰지 않는 목록 본체.
 * 정적 HTML에 글 목록이 담기도록 Suspense fallback으로도 쓰인다.
 */
export function PostListView({
  articles,
  tags,
  categories,
  selectedTag,
  selectedCategory,
  showAll = false,
}: PostListViewProps) {
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const { visibleCount, setVisibleCount } = usePostContext();

  const filteredArticles = articles.filter((article) => {
    if (selectedTag && !article.tags?.includes(selectedTag)) return false;
    if (
      selectedCategory &&
      resolveCategory(article.category) !== selectedCategory
    )
      return false;
    return true;
  });

  const visibleArticles = showAll
    ? filteredArticles
    : filteredArticles.slice(0, visibleCount);
  const hasMore = visibleArticles.length < filteredArticles.length;

  useEffect(() => {
    const el = loadMoreRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setVisibleCount((prev) => prev + 10);
      },
      { threshold: 1 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, [hasMore, selectedTag, selectedCategory, setVisibleCount]);

  return (
    <div className="max-w-[800px] mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8">Posts</h1>

      <CategoryBox
        categories={categories}
        totalCount={articles.length}
        selectedTag={selectedTag}
        selectedCategory={selectedCategory}
      />

      <TagBox
        tags={tags}
        selectedTag={selectedTag}
        selectedCategory={selectedCategory}
      />

      <div>
        {visibleArticles.map((article) => (
          <article
            key={article.id}
            className="relative border-b py-6 hover:bg-gray-50 transition-colors p-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900 truncate ">
                {/* 태그 링크를 a 안에 중첩하지 않으면서 카드 전체를 클릭 영역으로 쓰기 위해, 가상 요소로 링크 영역을 넓힌다. */}
                <Link
                  href={`/post/${article.id}`}
                  className="after:absolute after:inset-0"
                >
                  {article.title}
                </Link>
              </h2>
              <div className="text-gray-600 text-sm whitespace-nowrap">
                {article.fileDate && (
                  <span className="mr-2">{article.fileDate}</span>
                )}
                {article.date}
              </div>
            </div>
            <p className="mt-2 text-gray-700">{article.description}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {article.tags?.map((tag) => (
                <Link
                  key={tag}
                  href={getPostListHref({ tag, category: selectedCategory })}
                  className="relative text-sm text-gray-600 hover:text-blue-600"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </article>
        ))}
        {hasMore && <div ref={loadMoreRef} className="h-10"></div>}
      </div>
    </div>
  );
}
