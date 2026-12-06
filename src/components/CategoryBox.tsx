'use client';

import { useRouter } from 'next/navigation';
import type { CategoryCount } from '@/lib/categories';
import { getPostListHref } from '@/lib/postFilter';

interface CategoryBoxProps {
  categories: CategoryCount[];
  totalCount: number;
  selectedTag: string | null;
  selectedCategory: string | null;
}

export default function CategoryBox({
  categories,
  totalCount,
  selectedTag,
  selectedCategory,
}: CategoryBoxProps) {
  const router = useRouter();

  const handleCategoryClick = (category: string | null) => {
    router.push(getPostListHref({ tag: selectedTag, category }));
  };

  const buttonClass = (isSelected: boolean) =>
    `px-3 py-1 rounded-full text-sm transition-colors ${
      isSelected
        ? 'bg-blue-100 text-blue-800'
        : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
    }`;

  return (
    <div className="mb-6">
      <h2 className="text-xl font-semibold mb-4">Categories</h2>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => handleCategoryClick(null)}
          className={buttonClass(!selectedCategory)}
        >
          All
          <span className="ml-1 text-xs opacity-60">{totalCount}</span>
        </button>
        {categories.map(({ name, count }) => (
          <button
            key={name}
            onClick={() => handleCategoryClick(name)}
            className={buttonClass(selectedCategory === name)}
          >
            {name}
            <span className="ml-1 text-xs opacity-60">{count}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
