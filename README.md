# 지능사물인터넷 14장 실습: Next.js 대시보드

Next.js 공식 튜토리얼의 금융 대시보드(Acme)를 따라 만든 실습입니다. 화면 꾸미기, 페이지 나누기, 페이지 이동, 배포, 데이터베이스 연결, 데이터 가져오기까지 진행했습니다.

- **배포 사이트:** https://nextjs-dashboard-beta-five-5ephr87rei.vercel.app
- **대시보드 화면:** https://nextjs-dashboard-beta-five-5ephr87rei.vercel.app/dashboard

## 사용한 기술

| 구분 | 내용 |
|---|---|
| 프레임워크 | Next.js (App Router), React |
| 언어 | TypeScript |
| 스타일 | global.css, Tailwind CSS, CSS Modules, clsx |
| 데이터베이스 | PostgreSQL (Neon, Vercel Storage에서 생성) |
| 배포 | Vercel (GitHub에 push하면 자동 배포) |
| 패키지 관리 | pnpm, Node.js 20 |

## 실습 순서 (커밋 기록)

GitHub의 Commits 목록은 최신 커밋이 맨 위에 나옵니다. 아래 표는 오래된 것부터 적었습니다.

| 순서 | 커밋 | 한 일 |
|---|---|---|
| 1 | 14장 Next.js 대시보드 실습: 스타일링, 레이아웃, 페이지 이동 | 공식 스타터로 프로젝트 생성 → global.css 임포트, Tailwind·CSS Modules·clsx로 꾸미기 → Inter·Lusitana 폰트, `<Image>`로 데스크탑/모바일 이미지 → `/dashboard`, `/dashboard/customers`, `/dashboard/invoices` 페이지와 공통 layout → `<Link>`로 새로고침 없는 이동, `usePathname()`으로 현재 메뉴 표시 |
| 2 | 14장 데이터베이스 연결과 대시보드 데이터 표시 | `/query`로 SQL 쿼리 실행 → 대시보드에 카드 4개, 월별 매출 그래프, 최근 인보이스 5개 표시 (서버 콤포넌트에서 async/await로 데이터베이스 직접 조회) |
| 3 | 14장 실습 설명 README 작성 | 이 문서 |

## 주요 파일

| 파일 | 내용 |
|---|---|
| `app/layout.tsx` | root layout. global.css와 Inter 폰트를 모든 페이지에 적용 |
| `app/page.tsx` | 홈 화면(`/`). Acme 로고, Lusitana 폰트, CSS Modules 삼각형, 반응형 이미지 |
| `app/ui/fonts.ts` | Inter, Lusitana 폰트 설정 |
| `app/ui/home.module.css` | CSS Modules 예시 (`.shape`) |
| `app/dashboard/layout.tsx` | 대시보드 공통 틀. 왼쪽 메뉴(SideNav)는 유지되고 오른쪽 내용만 바뀜 |
| `app/dashboard/page.tsx` | 대시보드 첫 화면. 카드, 매출 그래프, 최근 인보이스 |
| `app/dashboard/customers/page.tsx`, `invoices/page.tsx` | 하위 페이지 |
| `app/ui/dashboard/nav-links.tsx` | 사이드 메뉴. `<Link>`, `usePathname()`, clsx |
| `app/lib/data.ts` | 데이터베이스 쿼리 함수 모음 (`fetchRevenue`, `fetchLatestInvoices`, `fetchCardData`) |
| `app/seed/route.ts` | 표를 만들고 예시 데이터를 넣는 route handler (`/seed`) |
| `app/query/route.ts` | SQL 쿼리 결과를 JSON으로 보여주는 route handler (`/query`) |

## 내 컴퓨터에서 실행하기 (Mac)

1. Node 20과 pnpm을 준비합니다.

   ```bash
   nvm use 20
   npm install -g pnpm
   ```

2. 패키지를 설치합니다.

   ```bash
   pnpm install
   ```

3. 데이터베이스 접속 정보를 넣습니다. Vercel 프로젝트의 **Storage → 데이터베이스 → .env.local** 탭에서 내용을 복사해, 프로젝트 폴더의 `.env` 파일에 붙여넣습니다. `.env`는 비밀번호가 들어 있어서 `.gitignore`로 GitHub에 올라가지 않습니다.

4. 개발 서버를 켜고 브라우저에서 `localhost:3000`에 접속합니다.

   ```bash
   pnpm dev
   ```

5. 데이터베이스가 비어 있을 때만 `localhost:3000/seed`에 **한 번** 접속해 예시 데이터를 넣습니다. 여러 번 하면 같은 데이터가 계속 쌓일 수 있습니다.

## 튜토리얼과 다른 점

- 튜토리얼 설명은 `@vercel/postgres` 패키지를 쓰지만, 지금 공식 스타터는 `postgres` 패키지를 씁니다. 이 저장소는 스타터 코드 그대로 `postgres`를 씁니다.
- 사이드 메뉴의 "Customers"를 "고객"으로 바꿔 보는 실습을 반영했습니다.
- 대시보드의 매출 그래프는 `SELECT * FROM revenue` 결과 순서대로 그려서, 월 순서가 데이터베이스가 돌려준 순서를 따릅니다.
