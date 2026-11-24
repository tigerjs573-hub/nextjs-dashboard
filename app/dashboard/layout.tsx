// 14장 실습: 여러 페이지에서 공통으로 사용하는 UI
// dashboard 안의 모든 page.tsx가 이 Layout 안에 자동으로 nested 된다.
// 페이지를 이동해도 layout은 다시 렌더링되지 않는다 (partial rendering).
import SideNav from '@/app/ui/dashboard/sidenav';

// Layout 콤포넌트가 children을 prop으로 받는다
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
      <div className="w-full flex-none md:w-64">
        <SideNav />
      </div>
      <div className="flex-grow p-6 md:overflow-y-auto md:p-12">{children}</div>
    </div>
  );
}
