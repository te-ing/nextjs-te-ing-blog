'use client';

import Giscus from '@giscus/react';
import { useTheme } from 'next-themes';

interface GiscusCommentsProps {
  /** 지정하면 경로 대신 해당 번호의 Discussion에 직접 연결한다. */
  discussionNumber?: number;
}

export default function GiscusComments({
  discussionNumber,
}: GiscusCommentsProps) {
  const { theme } = useTheme();
  const isMappedByNumber = discussionNumber !== undefined;

  return (
    <Giscus
      id={isMappedByNumber ? `comments-${discussionNumber}` : 'comments'}
      repo="te-ing/nextjs-te-ing-blog"
      repoId="R_kgDOOeQi_A"
      category="Post"
      categoryId="DIC_kwDOOeQi_M4CplKk"
      mapping={isMappedByNumber ? 'number' : 'pathname'}
      term={
        isMappedByNumber
          ? String(discussionNumber)
          : 'Welcome to @giscus/react component!'
      }
      reactionsEnabled="1"
      emitMetadata="0"
      inputPosition="bottom"
      theme={theme === 'dark' ? 'dark' : 'light'}
      lang="ko"
      loading="lazy"
    />
  );
}
