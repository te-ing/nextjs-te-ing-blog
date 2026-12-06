import Link from 'next/link';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { formatMonthLabel, formatMonthShortLabel } from '@/lib/logs';

interface LogMonthPagerProps {
  monthKey: string;
  /** 더 오래된 달. 없으면 이전 버튼을 숨긴다. */
  previousMonthKey?: string;
  /** 더 최근 달. 없으면 다음 버튼을 숨긴다. */
  nextMonthKey?: string;
  latestMonthKey: string;
}

const linkClassName =
  'inline-flex min-h-11 items-center gap-1 px-2 text-sm text-gray-600 tabular-nums hover:text-gray-900';

export default function LogMonthPager({
  monthKey,
  previousMonthKey,
  nextMonthKey,
  latestMonthKey,
}: LogMonthPagerProps) {
  // 최신 달은 /log 자체가 보여주므로, 같은 내용이 두 주소로 갈라지지 않게 /log로 보낸다.
  const getMonthHref = (key: string) =>
    key === latestMonthKey ? '/log' : `/log/${key}`;

  return (
    <nav
      aria-label="월별 이동"
      className="grid grid-cols-[1fr_auto_1fr] items-center border-b py-1"
    >
      <div className="justify-self-start">
        {previousMonthKey && (
          <Link
            href={getMonthHref(previousMonthKey)}
            aria-label={`이전 달 ${formatMonthLabel(previousMonthKey)}`}
            className={linkClassName}
          >
            <ChevronLeftIcon className="h-4 w-4" aria-hidden="true" />
            {formatMonthShortLabel(previousMonthKey)}
          </Link>
        )}
      </div>
      <h2 className="text-lg font-bold text-gray-900 tabular-nums">
        {formatMonthLabel(monthKey)}
      </h2>
      <div className="justify-self-end">
        {nextMonthKey && (
          <Link
            href={getMonthHref(nextMonthKey)}
            aria-label={`다음 달 ${formatMonthLabel(nextMonthKey)}`}
            className={linkClassName}
          >
            {formatMonthShortLabel(nextMonthKey)}
            <ChevronRightIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </nav>
  );
}
