'use client';

import { useState } from 'react';
import {
  ChatBubbleOvalLeftIcon,
  HandThumbUpIcon,
} from '@heroicons/react/24/outline';
import GiscusComments from '@/components/GiscusComments';

interface LogFooterProps {
  discussionNumber: number;
  tags: string[];
  reactionCount: number;
  commentCount: number;
}

export default function LogFooter({
  discussionNumber,
  tags,
  reactionCount,
  commentCount,
}: LogFooterProps) {
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);

  return (
    <div className="mt-3">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
        <div className="flex flex-wrap gap-2 text-gray-600">
          {tags.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setIsCommentsOpen((prev) => !prev)}
          aria-expanded={isCommentsOpen}
          aria-label={`반응 ${reactionCount}개, 댓글 ${commentCount}개. 반응과 댓글 ${isCommentsOpen ? '닫기' : '열기'}`}
          className="inline-flex items-center gap-3 text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
        >
          <span className="inline-flex items-center gap-1">
            <HandThumbUpIcon className="h-4 w-4" aria-hidden="true" />
            {reactionCount}
          </span>
          <span className="inline-flex items-center gap-1">
            <ChatBubbleOvalLeftIcon className="h-4 w-4" aria-hidden="true" />
            {commentCount}
          </span>
        </button>
      </div>
      {/* 글마다 Giscus iframe을 미리 띄우면 무거우므로, 버튼을 눌렀을 때만 불러온다. */}
      {isCommentsOpen && (
        <div className="mt-4">
          <GiscusComments discussionNumber={discussionNumber} />
        </div>
      )}
    </div>
  );
}
