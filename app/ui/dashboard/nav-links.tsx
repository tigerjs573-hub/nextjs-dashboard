// 14장 실습: usePathname() hook을 쓰려면 클라이언트 콤포넌트여야 한다
'use client';

import {
  UserGroupIcon,
  HomeIcon,
  DocumentDuplicateIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link'; // 페이지 사이를 연결하는 콤포넌트
import { usePathname } from 'next/navigation'; // 현재 경로를 알려주는 hook
import clsx from 'clsx'; // 조건에 따라 클래스를 바꾸는 함수

// Map of links to display in the side navigation.
// Depending on the size of the application, this would be stored in a database.
// dashboard 안의 route별로 Sidebar에서 쓰일 아이콘과 이름을 지정
const links = [
  { name: 'Home', href: '/dashboard', icon: HomeIcon },
  {
    name: 'Invoices',
    href: '/dashboard/invoices',
    icon: DocumentDuplicateIcon,
  },
  // "Customers"를 "고객"으로 변경
  { name: '고객', href: '/dashboard/customers', icon: UserGroupIcon },
];

export default function NavLinks() {
  const pathname = usePathname(); // 현재 페이지의 경로

  return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
        return (
          // <a>를 <Link>로 변경 → 페이지를 이동해도 전체 새로고침이 일어나지 않는다
          <Link
            key={link.name}
            href={link.href}
            // 현재 경로와 링크의 href가 같으면 다른 색으로 표시 (active link)
            className={clsx(
              'flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3',
              {
                'bg-sky-100 text-blue-600': pathname === link.href,
              },
            )}
          >
            <LinkIcon className="w-6" />
            <p className="hidden md:block">{link.name}</p>
          </Link>
        );
      })}
    </>
  );
}
