import Layout from '@/components/Layout';
import LogMonthView from '@/components/log/LogMonthView';
import { formatMonthLabel, getLogMonths } from '@/lib/logs';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

// GitHub Discussions에 쓴 글이 재배포 없이 반영되도록 주기적으로 재생성한다.
export const revalidate = 600;

interface LogMonthPageProps {
  params: Promise<{ month: string }>;
}

export async function generateStaticParams() {
  const months = await getLogMonths();
  return months.map((month) => ({ month: month.key }));
}

export async function generateMetadata({
  params,
}: LogMonthPageProps): Promise<Metadata> {
  const { month: monthKey } = await params;
  const months = await getLogMonths();
  if (!months.some((month) => month.key === monthKey)) return {};

  // 최신 달은 /log와 내용이 같으므로 대표 주소를 /log로 둔다.
  const isLatestMonth = months[0].key === monthKey;

  return {
    title: `${formatMonthLabel(monthKey)} Logs`,
    description: `${formatMonthLabel(monthKey)}에 개발하면서 느낀 것들을 짧게 적었습니다.`,
    alternates: {
      canonical: isLatestMonth ? '/log' : `/log/${monthKey}`,
    },
  };
}

export default async function LogMonthPage({ params }: LogMonthPageProps) {
  const { month: monthKey } = await params;
  const months = await getLogMonths();

  if (!months.some((month) => month.key === monthKey)) notFound();

  return (
    <Layout>
      <LogMonthView months={months} monthKey={monthKey} />
    </Layout>
  );
}
