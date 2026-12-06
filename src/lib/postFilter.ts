export interface PostFilter {
  tag: string | null;
  category: string | null;
}

/** 선택된 필터를 쿼리스트링으로 담은 포스트 목록 주소 */
export function getPostListHref({ tag, category }: PostFilter): string {
  const params = new URLSearchParams();
  if (tag) params.set('tag', tag);
  if (category) params.set('category', category);

  const query = params.toString();
  return query ? `/post?${query}` : '/post';
}
