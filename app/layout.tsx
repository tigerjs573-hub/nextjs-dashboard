// 14장 실습: global.css를 최상위 콤포넌트(root layout)에 임포트 → 모든 route에 CSS 적용
import '@/app/ui/global.css';
// 14장 실습: Inter 폰트를 body에 적용
import { inter } from '@/app/ui/fonts';

// root layout: 애플리케이션의 모든 페이지에 공통으로 적용된다
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
