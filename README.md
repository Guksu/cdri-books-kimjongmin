# CERTICOS BOOKS

카카오 책 검색 API를 기반으로 도서를 검색하고 관심 도서를 찜해 관리할 수 있는 웹 애플리케이션입니다.

## 프로젝트 개요

데스크톱 단일 시안(최소 너비 `1280px`)을 기준으로 두 개의 화면을 구현했습니다.

- **도서 검색 (`/`)**
  - **전체 검색**: 검색어 입력 후 Enter로 검색하며, 최근 전체 검색어를 최대 8개까지 저장합니다. 중복 검색어는 최상단으로 이동하고, 8개를 초과하면 오래된 기록부터 제거됩니다.
  - **상세 검색**: `상세검색` 팝업에서 검색 대상(`제목`, `저자명`, `출판사`)을 선택해 검색합니다. 전체 검색과 상세 검색은 동시에 적용되지 않습니다.
  - **목록 및 상세보기**: 무한 스크롤로 10권씩 이어서 불러오며, 각 행에서 상세보기(책 소개, 원가/할인가), 구매하기 링크, 찜 토글을 지원합니다. 여러 행을 동시에 펼칠 수 있습니다.
  - **검색 결과 유지**: `내가 찜한 책` 화면에 다녀와도 헤더의 `도서 검색` 메뉴나 로고를 누르면 직전에 보던 검색 결과가 그대로 복원됩니다.
- **내가 찜한 책 (`/wishlist`)**
  - 찜한 도서를 최신순으로 조회하고 해제할 수 있습니다.
  - 화면 내에서 찜을 해제해도 행을 즉시 지우지 않아 실수로 눌렀을 때 바로 다시 찜할 수 있으며, 상단 건수는 즉시 반영되고 화면에 다시 진입할 때 해제된 도서가 목록에서 제거됩니다.
  - 찜 목록과 검색 기록은 `localStorage`에 저장되어 새로고침이나 브라우저 재실행 후에도 유지됩니다.

## 실행 방법 및 환경 설정

### 사전 요구 사항

- Node.js 24 ([.nvmrc](.nvmrc) 기준이며 CI도 같은 버전을 사용합니다. Vite 8의 요구 사항에 따라 최소 22.12 이상이 필요합니다.)
- pnpm 10

### 환경 변수 설정

프로젝트 루트에 `.env` 파일을 생성하고 카카오 REST API 키를 설정합니다. (형식은 [.env.example](.env.example) 참고, `.env`는 [.gitignore](.gitignore)에 포함되어 저장소에 커밋되지 않습니다.)

```env
VITE_KAKAO_REST_API_KEY=your_kakao_rest_api_key
```

### 설치 및 실행

```bash
pnpm install
pnpm dev
```

실행 후 브라우저에서 `http://localhost:5173`으로 접속합니다.

### 주요 스크립트

| 명령어              | 설명                                    |
| ------------------- | --------------------------------------- |
| `pnpm dev`          | 개발 서버 실행                          |
| `pnpm build`        | 타입 검사 후 프로덕션 빌드              |
| `pnpm preview`      | 빌드 결과물 미리보기                    |
| `pnpm test`         | Vitest 단위 테스트 실행                 |
| `pnpm lint`         | ESLint 검사 (FSD 레이어 의존 방향 포함) |
| `pnpm typecheck`    | TypeScript 타입 검사                    |
| `pnpm format`       | Prettier 포맷팅 적용                    |
| `pnpm format:check` | Prettier 포맷팅 검사                    |

## 폴더 구조 및 주요 코드 설명

화면이 두 개인 과제 규모에 맞춰 Feature-Sliced Design(FSD)에서 `widgets` 계층을 생략한 5계층 구조를 사용했습니다.

```text
src/
├── app/                 # 앱 진입점, 라우터, 전역 Provider, 레이아웃, 디자인 토큰
│   ├── layout/          # Header, RootLayout
│   ├── providers/       # QueryProvider
│   └── styles/          # Tailwind CSS v4 @theme 토큰 및 전역 포커스 스타일
├── pages/               # 라우트 단위 화면 조합
│   ├── search/          # SearchPage
│   └── wishlist/        # WishlistPage
├── features/            # 사용자 인터랙션 단위 기능
│   ├── search-books/    # 검색 조건(URL), 마지막 검색 유지, 검색 기록, 검색 UI
│   └── toggle-wishlist/ # 찜 토글 로직, 찜 스토어, 찜 버튼
├── entities/
│   └── book/            # 도서 모델, 카카오 API 연동/변환, 도서 목록 UI
└── shared/              # 도메인 비의존 공용 모듈
    ├── api/             # axios 인스턴스
    ├── assets/          # 아이콘 에셋
    ├── config/          # 환경 변수, 라우트 상수
    ├── lib/             # cn, useDismiss, useIntersectionObserver
    └── ui/              # 디자인 시스템 기반 공용 UI 컴포넌트
```

### 레이어 의존 규칙

모든 import는 `app → pages → features → entities → shared` 단방향만 허용합니다. 하위 레이어가 상위 레이어를 참조하면 [eslint.config.js](eslint.config.js)의 `no-restricted-imports` 규칙에서 lint 에러로 차단합니다.

### 주요 모듈

- **API 연동 및 모델 변환**
  - [src/shared/api/kakaoClient.ts](src/shared/api/kakaoClient.ts): 카카오 API 기본 URL, 인증 헤더(`KakaoAK`), 타임아웃을 공통 설정한 axios 인스턴스
  - [src/entities/book/api/searchBooks.ts](src/entities/book/api/searchBooks.ts): 도서 검색 API 호출 및 사용자 표시용 한글 에러 메시지 분기(`MissingApiKeyError`, `getSearchErrorMessage`)
  - [src/entities/book/api/toBook.ts](src/entities/book/api/toBook.ts): 카카오 응답 DTO를 화면 모델(`Book`)로 정규화 (고유 ID 부재 시 `isbn || url` 사용, `sale_price` 유효성 판별)
  - [src/entities/book/api/bookSearchQuery.ts](src/entities/book/api/bookSearchQuery.ts): 쿼리 키, 다음 페이지 계산(API 최대 50페이지 제한 반영), 페이지 경계 중복 도서 제거
  - [src/entities/book/api/useBookSearchQuery.ts](src/entities/book/api/useBookSearchQuery.ts): `useInfiniteQuery` 기반 10건 단위 무한 스크롤 훅
- **검색 및 찜 상태**
  - [src/features/search-books/model/searchCondition.ts](src/features/search-books/model/searchCondition.ts): URL 쿼리스트링(`query`, `target`)과 검색 조건 객체 간 파싱·직렬화
  - [src/features/search-books/model/lastSearchStore.ts](src/features/search-books/model/lastSearchStore.ts): 탭 이동 시 직전 검색 쿼리를 복원하기 위한 메모리 스토어
  - [src/features/search-books/model/searchHistory.ts](src/features/search-books/model/searchHistory.ts): 최대 8개 유지 및 중복 최상단 이동 규칙을 담은 순수 함수
  - [src/features/toggle-wishlist/model/wishlistStore.ts](src/features/toggle-wishlist/model/wishlistStore.ts): `localStorage` 영속화 찜 목록 스토어 (카카오 API에 ID 기반 재조회 엔드포인트가 없어 찜한 시점의 `Book` 스냅샷 저장)
  - [src/pages/wishlist/WishlistPage.tsx](src/pages/wishlist/WishlistPage.tsx): 진입 시점 스냅샷 기반 목록 렌더링(해제 시 즉시 제거 방지)
- **UI 컴포넌트**
  - [src/entities/book/ui/BookListItem.tsx](src/entities/book/ui/BookListItem.tsx): 접힘/펼침 두 가지 레이아웃을 가진 도서 행 컴포넌트. 표지 오버레이를 외부에서 주입받아 `entities`가 `features`를 직접 참조하지 않도록 분리
  - [src/entities/book/ui/BookList.tsx](src/entities/book/ui/BookList.tsx): 화면에 보이는 행만 그리는 가상 스크롤 목록. 행별 펼침 상태 보관
  - [src/shared/ui](src/shared/ui): Figma Style/Elements 규격에 맞춰 직접 구현한 공용 UI (`Button`, `LinkButton`, `IconButton`, `Select`, `Popover`, `CountText`, `EmptyState`, `ErrorState`, `Skeleton`, `InfiniteScrollTrigger`)

## 라이브러리 선택 이유

- **React 19 + TypeScript + Vite**: 과제 필수 기술 스택(React, TypeScript)을 따르며, SSR이 필요 없는 2페이지 규모 SPA로 구성해 빌드와 개발 피드백 속도가 빠른 Vite를 선택했습니다.
- **pnpm**: `package.json`에 선언하지 않은 패키지는 import할 수 없어 유령 의존성을 막아 줍니다. 전역 저장소와 하드 링크로 설치가 빠르고 디스크 사용량이 적으며, `pnpm-lock.yaml`과 `packageManager` 필드로 동일한 설치 환경을 재현합니다.
- **TanStack Query**: 과제 필수 기술 스택이자 무한 스크롤(`useInfiniteQuery`), 요청 취소(`AbortSignal`), 캐싱, 로딩/에러 상태 관리를 일관되게 처리하기 위해 사용했습니다.
- **TanStack Virtual**: 최대 500권까지 쌓이는 목록에서 화면에 보이는 행만 DOM에 두기 위해 사용했습니다. 창 스크롤 기준(`useWindowVirtualizer`)과 행 높이 실측을 지원해 접힌 행(100px)과 펼친 행의 높이가 달라도 위치를 보정합니다.
- **axios**: 공통 `baseURL`, 인증 헤더, 타임아웃 설정을 인스턴스 단위로 관리하고, HTTP 에러를 예외로 던져 TanStack Query의 에러 흐름과 자연스럽게 연결했습니다.
- **Zustand (`persist`)**: 브라우저 영속 상태(찜 목록, 검색 기록)와 화면 간 메모리 상태(마지막 검색 쿼리)를 보일러플레이트 없이 관리하고, 셀렉터 단위로 구독 범위를 제어하기 위해 선택했습니다.
- **React Router**: 두 화면(`/`, `/wishlist`) 라우팅과 `useSearchParams`를 활용한 URL 기반 검색 상태 동기화에 사용했습니다.
- **Tailwind CSS v4**: 별도 UI 라이브러리 없이 Figma 디자인 토큰을 [src/app/styles/index.css](src/app/styles/index.css)의 `@theme`으로 정의하고 공용 컴포넌트를 규격대로 구현했습니다.
- **Vitest / ESLint / Prettier**: Vite 설정을 공유하는 Vitest로 핵심 비즈니스 로직을 단위 테스트하고, ESLint·Prettier와 [GitHub Actions CI](.github/workflows/ci.yml)로 포맷·린트·타입·테스트·빌드를 검증합니다.

## 강조하고 싶은 기능

### 1. URL 기반 검색 상태 관리 및 화면 이동 간 결과 유지

검색 조건을 컴포넌트 상태가 아니라 URL 쿼리스트링(`?query=한강&target=person`)으로 관리합니다([useBookSearchCondition.ts](src/features/search-books/model/useBookSearchCondition.ts)).

- 전체 검색과 상세 검색을 `{ query, target }` 단일 모델로 표현해, `target` 유무만으로 모드가 결정됩니다. "전체 검색과 상세 검색은 동시에 적용되지 않는다"는 규칙이 추가 초기화 로직 없이 구조적으로 보장됩니다.
- 새로고침, 브라우저 뒤로 가기, 링크 공유 시에도 동일한 검색 결과가 유지됩니다.
- 현재 검색 쿼리를 [lastSearchStore.ts](src/features/search-books/model/lastSearchStore.ts)에 메모리 상태로 기록하고 [Header.tsx](src/app/layout/Header.tsx)의 `도서 검색` 링크와 로고 링크에 연결해, `내가 찜한 책` 화면에 다녀와도 React Query 캐시와 함께 직전에 보던 검색 결과로 돌아갑니다.

### 2. 실수를 배려한 찜 해제 UX

[WishlistPage.tsx](src/pages/wishlist/WishlistPage.tsx)는 화면 진입 시점의 찜 목록 스냅샷을 초기 상태로 유지합니다.

- 찜 목록 화면에서 하트를 눌러 찜을 해제해도 행이 즉시 사라지지 않아, 잘못 클릭했을 때 바로 다시 찜할 수 있습니다.
- 상단의 찜 건수는 스토어 길이를 구독해 즉시 반영되며, 해제된 도서는 페이지를 벗어났다가 다시 진입할 때 목록에서 제거됩니다.

### 3. 키보드 조작 및 접근성(a11y)

- **커스텀 셀렉트 키보드 조작**: [Select.tsx](src/shared/ui/Select.tsx)에서 `Enter`/`Space`/`↓`로 열기, `↑`/`↓`로 옵션 이동, `Enter`로 선택, `Escape`로 닫기 및 트리거 포커스 복귀를 지원합니다.
- **중첩 오버레이 `Escape` 격리**: 상세 검색 `Popover` 내부에서 `Select`가 열려 있을 때 `Escape`를 누르면 `event.preventDefault()`와 [useDismiss.ts](src/shared/lib/useDismiss.ts)의 `!event.defaultPrevented` 체크를 통해 `Select`만 먼저 닫히도록 했습니다.
- **조건부 포커스 복귀**: [Popover.tsx](src/shared/ui/Popover.tsx)가 닫혀 내부 포커스가 `document.body`로 떨어질 때만 트리거로 포커스를 되돌리고, 바깥 요소를 직접 클릭해 닫은 경우에는 해당 요소의 포커스를 유지합니다. `Tab`으로 포커스가 팝업 밖으로 나가면 팝업을 닫고 포커스는 이동한 요소에 그대로 둡니다.
- **상세보기 토글 포커스 유지**: [BookListItem.tsx](src/entities/book/ui/BookListItem.tsx)는 접힌 행과 펼친 행의 버튼이 서로 다른 요소라, 키보드로 여닫은 뒤에도 포커스가 `상세보기` 버튼에 남도록 되돌립니다.
- **시각·스크린 리더·모션 배려**: 전역 `:focus-visible` 포커스 링([index.css](src/app/styles/index.css), 입력창 제외), 시맨틱 헤딩 계층(`h1` 로고 → `h2` 페이지 제목 → `h3` 도서 제목), 결과 건수 `role="status"`와 로딩 중 `aria-busy`([CountText.tsx](src/shared/ui/CountText.tsx)), 스켈레톤 `motion-reduce:animate-none`([Skeleton.tsx](src/shared/ui/Skeleton.tsx))을 적용했습니다.

### 4. 리렌더링 범위 최소화 및 렌더링 최적화

- **도서 행 격리**: [BookListItem.tsx](src/entities/book/ui/BookListItem.tsx)를 `React.memo`로 감싸고 펼침 여부는 `boolean`, 토글 함수는 고정된 참조로 넘겨, 다음 페이지를 추가 로드하거나 특정 행을 여닫을 때 관련 없는 행이 리렌더링되지 않도록 했습니다. 표지 오버레이는 `ReactNode` 대신 컴포넌트 타입(`Overlay`)으로 전달해 참조 안정성을 유지합니다.
- **구독·입력 상태 분리**: [WishlistToggleButton.tsx](src/features/toggle-wishlist/ui/WishlistToggleButton.tsx)는 해당 도서의 찜 여부(`boolean`)만 구독하고, [SearchInput.tsx](src/features/search-books/ui/SearchInput.tsx)의 입력값은 로컬 상태로 두어 타이핑 중 목록이 리렌더링되지 않습니다.
- **가상 스크롤 및 코드 스플리팅**: [BookList.tsx](src/entities/book/ui/BookList.tsx)는 화면에 보이는 행과 위아래 여유분만 DOM에 그려, 100권을 불러온 상태에서도 행 약 20개만 유지합니다. 화면 밖으로 나간 행은 사라지므로 펼침 상태는 목록이 보관해 다시 돌아왔을 때 유지됩니다. `WishlistPage`는 `React.lazy`로 초기 번들에서 분리했습니다.
- **이미지 및 요청 최적화**: 표지 이미지에 고정 크기를 지정해 레이아웃 시프트를 방지하고 `loading="lazy"`를 적용했습니다. 검색 요청은 5분 캐시(`staleTime`), 창 포커스 재요청 비활성화, 검색어 변경 시 `AbortSignal` 기반 이전 요청 취소를 적용했습니다. 다시 요청해도 결과가 같은 오류(API 키 누락, 4xx 응답)는 재시도하지 않고 바로 안내합니다([queryRetry.ts](src/app/providers/queryRetry.ts)).

### 5. API 엣지 케이스 대응, 레이어 경계 강제 및 단위 테스트

카카오 책 검색 API의 응답 특성(고유 ID 부재, 할인가 미제공 시 `-1` 반환, 페이지 경계 중복 도서, 최대 50페이지 제한)을 변환·쿼리 계층에서 처리하고, API 키 누락 및 네트워크 오류 시 한글 안내 문구와 `다시 시도` 버튼을 제공합니다. 건수가 확정되지 않은 로딩 중에는 숫자 자리에 스켈레톤을 두고, 요청이 실패하면 건수를 표시하지 않으며, 가격이 0원으로 내려오는 도서는 `가격 정보 없음`으로 표시합니다. 핵심 로직은 순수 함수로 분리해 단위 테스트로 검증하며, `entities`가 `features`를 참조하지 못하도록 `Overlay` 주입 구조와 ESLint `no-restricted-imports` 규칙을 적용했습니다.
