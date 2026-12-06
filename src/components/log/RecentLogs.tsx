import Link from 'next/link';
import { getAllLogs } from '@/lib/logs';

export default async function RecentLogs() {
  const logs = (await getAllLogs()).slice(0, 3); // 최근 3개 로그만 표시

  if (logs.length === 0) return null;

  return (
    <section className="py-8">
      <h2 className="text-2xl font-bold mb-2">Recent Logs</h2>
      <div>
        {logs.map((log) => (
          <Link
            key={log.number}
            href={`/log/${log.monthKey}#log-${log.number}`}
            className="block border-b p-4 hover:bg-gray-50 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-6">
              <h3 className="min-w-0 font-semibold leading-6 text-gray-900">
                {log.title}
              </h3>
              <time
                dateTime={log.createdAt}
                className="shrink-0 text-sm leading-6 text-gray-600 tabular-nums"
              >
                {log.dateLabel}
              </time>
            </div>
            <p className="mt-1 truncate text-[15px] text-gray-700">
              {log.excerpt}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
