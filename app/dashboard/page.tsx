// 14장 실습: Fetching Data — overview page
import { Card } from '@/app/ui/dashboard/cards';
import RevenueChart from '@/app/ui/dashboard/revenue-chart';
import LatestInvoices from '@/app/ui/dashboard/latest-invoices';
import { lusitana } from '@/app/ui/fonts';
// data.ts의 쿼리 함수 임포트
import {
  fetchRevenue,
  fetchLatestInvoices,
  fetchCardData,
} from '@/app/lib/data';

// async로 비동기 콤포넌트 선언 → await로 data fetching 가능
export default async function Page() {
  // fetchRevenue()가 끝난 뒤에 fetchLatestInvoices()가 실행됨 (request waterfall)
  const revenue = await fetchRevenue(); // revenue 테이블의 모든 데이터
  const latestInvoices = await fetchLatestInvoices(); // 최근 5개 인보이스 (SQL로 정렬)
  // fetchCardData()는 안에서 Promise.all()로 세 쿼리를 동시에 실행
  const {
    numberOfInvoices,
    numberOfCustomers,
    totalPaidInvoices,
    totalPendingInvoices,
  } = await fetchCardData();

  return (
    <main>
      <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        Dashboard
      </h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* 카드 4개 (주석 제거) */}
        <Card title="Collected" value={totalPaidInvoices} type="collected" />
        <Card title="Pending" value={totalPendingInvoices} type="pending" />
        <Card title="Total Invoices" value={numberOfInvoices} type="invoices" />
        <Card
          title="Total Customers"
          value={numberOfCustomers}
          type="customers"
        />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
        {/* 월별 매출 그래프 (주석 제거) */}
        <RevenueChart revenue={revenue} />
        {/* 최근 인보이스 5개 (주석 제거) */}
        <LatestInvoices latestInvoices={latestInvoices} />
      </div>
    </main>
  );
}
