// 14장 실습 Optimizing Fonts: 구글 폰트를 임포트해서 내보낸다
import { Inter, Lusitana } from 'next/font/google';

// 애플리케이션 전체에 적용할 기본 폰트 (layout.tsx의 body에 적용)
export const inter = Inter({ subsets: ['latin'] });

// 특정 요소에만 쓰는 보조 폰트 (page.tsx의 <p>, AcmeLogo에서 사용)
export const lusitana = Lusitana({
  weight: ['400', '700'],
  subsets: ['latin'],
});
