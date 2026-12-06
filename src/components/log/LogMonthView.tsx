import InfiniteScrollList from './InfiniteScrollList';
import LogItem from './LogItem';
import LogMonthPager from './LogMonthPager';
import type { LogMonth } from '@/lib/logs';

interface LogMonthViewProps {
  /** 최신 월부터 정렬된 전체 월 목록 */
  months: LogMonth[];
  /** 보여줄 월의 `YYYY-MM`. 생략하면 최신 월을 보여준다. */
  monthKey?: string;
}

export default function LogMonthView({ months, monthKey }: LogMonthViewProps) {
  const monthIndex = monthKey
    ? months.findIndex((month) => month.key === monthKey)
    : 0;
  const month = months[monthIndex];

  return (
    <div className="max-w-[800px] mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8">Logs</h1>

      {month ? (
        <>
          <LogMonthPager
            monthKey={month.key}
            previousMonthKey={months[monthIndex + 1]?.key}
            nextMonthKey={months[monthIndex - 1]?.key}
            latestMonthKey={months[0].key}
          />
          {/* 월이 바뀌면 펼쳐 둔 개수를 처음으로 되돌리기 위해 key로 다시 마운트한다. */}
          <InfiniteScrollList key={month.key}>
            {month.logs.map((log) => (
              <LogItem key={log.number} log={log} />
            ))}
          </InfiniteScrollList>
        </>
      ) : (
        <p className="border-t py-12 text-center text-gray-500">
          아직 작성된 로그가 없습니다.
        </p>
      )}
    </div>
  );
}
