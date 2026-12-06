'use client';

import { Children, ReactNode, useEffect, useRef, useState } from 'react';

interface InfiniteScrollListProps {
  children: ReactNode;
  batchSize?: number;
}

export default function InfiniteScrollList({
  children,
  batchSize = 10,
}: InfiniteScrollListProps) {
  const items = Children.toArray(children);
  const [visibleCount, setVisibleCount] = useState(batchSize);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const hasMore = visibleCount < items.length;

  useEffect(() => {
    const el = loadMoreRef.current;
    if (!el) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setVisibleCount((prev) => prev + batchSize);
      }
    });
    observer.observe(el);

    return () => observer.disconnect();
  }, [hasMore, batchSize]);

  return (
    <>
      {items.slice(0, visibleCount)}
      {hasMore && <div ref={loadMoreRef} className="h-10" />}
    </>
  );
}
