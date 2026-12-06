import LogFooter from './LogFooter';
import MarkdownContent from '@/components/MarkdownContent';
import { logMarkdownStyles } from '@/styles/markdown';
import type { Log } from '@/lib/logs';

interface LogItemProps {
  log: Log;
}

export default function LogItem({ log }: LogItemProps) {
  return (
    <article
      id={`log-${log.number}`}
      className="flex flex-col sm:flex-row gap-2 sm:gap-6 border-b py-6 scroll-mt-4"
    >
      <time
        dateTime={log.createdAt}
        className="sm:w-[88px] shrink-0 text-sm leading-6 text-gray-500 tabular-nums"
      >
        {log.dateLabel}
      </time>
      {/* 긴 URL처럼 끊을 곳이 없는 문자열이 컬럼 밖으로 넘치지 않게 한다. */}
      <div className="min-w-0 flex-1 break-words">
        <h3 className="mb-2 font-semibold leading-6 text-gray-900">
          {log.title}
        </h3>
        <MarkdownContent content={log.contentHtml} styles={logMarkdownStyles} />
        <LogFooter
          discussionNumber={log.number}
          tags={log.tags}
          reactionCount={log.reactionCount}
          commentCount={log.commentCount}
        />
      </div>
    </article>
  );
}
