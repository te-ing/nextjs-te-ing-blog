import Layout from '@/components/Layout';
import LogMonthView from '@/components/log/LogMonthView';
import { getLogMonths } from '@/lib/logs';
import type { Metadata } from 'next';

// GitHub Discussions에 쓴 글이 재배포 없이 반영되도록 주기적으로 재생성한다.
export const revalidate = 600;

export const metadata: Metadata = {
  title: 'Logs',
  description: '개발하면서 느낀 것들을 짧게 적습니다.',
  alternates: {
    canonical: '/log',
  },
};

export default async function LogPage() {
  const months = await getLogMonths();

  return (
    <Layout>
      <LogMonthView months={months} />
    </Layout>
  );
}
