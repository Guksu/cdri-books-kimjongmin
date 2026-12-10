# CERTICOS BOOKS

카카오 책 검색 API로 도서를 검색하고, 마음에 드는 책을 찜해 두는 웹 애플리케이션입니다.

## 프로젝트 개요

| 화면                       | 기능                                                                                         |
| -------------------------- | -------------------------------------------------------------------------------------------- |
| 도서 검색 (`/`)            | 전체 검색, 상세 검색(제목·저자명·출판사), 검색 기록, 무한 스크롤, 상세보기, 구매하기, 찜하기 |
| 내가 찜한 책 (`/wishlist`) | 찜한 책 목록(최근에 찜한 순), 찜 해제                                                        |

- **전체 검색**: 검색창에 입력하고 Enter를 누르면 검색합니다.
- **상세 검색**: "상세검색" 버튼 아래 팝업에서 검색 대상을 골라 검색합니다. 전체 검색과 상세 검색은 동시에 적용되지 않습니다.
- **검색 기록**: 전체 검색어를 최대 8개까지 저장합니다. 같은 검색어는 맨 위로 올라가고, 8개를 넘으면 가장 오래된 기록부터 지웁니다. 브라우저를 다시 열어도 유지됩니다.
- **상세보기**: 행을 누른 자리에서 펼쳐 책 소개와 원가·할인가를 보여 줍니다. 여러 행을 동시에 펼칠 수 있습니다.
- **찜하기**: 표지의 하트를 눌러 찜하거나 해제합니다. 브라우저를 다시 열어도 유지됩니다.
- 데스크톱 화면(최소 폭 1280px)을 기준으로 구현했습니다.

## 실행 방법 및 환경 설정

### 요구 사항

- Node.js 24 (`.nvmrc` 참고)
- pnpm 10

### 환경 변수

프로젝트 루트에 `.env` 파일을 만들고 카카오 REST API 키를 넣습니다. 형식은 `.env.example`과 같습니다.

```bash
VITE_KAKAO_REST_API_KEY=발급받은_REST_API_키
```

### 실행

```bash
pnpm install
```

```bash
pnpm dev
```

브라우저에서 `http://localhost:5173`을 엽니다.

### 그 밖의 명령

| 명령             | 설명                       |
| ---------------- | -------------------------- |
| `pnpm build`     | 타입 검사 후 프로덕션 빌드 |
| `pnpm preview`   | 빌드 결과 미리 보기        |
| `pnpm test`      | 단위 테스트 (Vitest)       |
| `pnpm lint`      | ESLint                     |
| `pnpm typecheck` | TypeScript 타입 검사       |
| `pnpm format`    | Prettier로 정리            |

## 폴더 구조 및 주요 코드 설명

Feature-Sliced Design(FSD)을 과제 규모에 맞게 줄여 썼습니다. 화면이 두 개뿐이라 `widgets` 계층은 두지 않았습니다.

```
src
├── app                  # 앱 진입점: 라우터, 전역 Provider, 레이아웃, 전역 스타일
│   ├── layout           # Header, RootLayout
│   ├── providers        # QueryProvider
│   └── styles           # Tailwind 테마(디자인 토큰)
├── pages                # 라우트 단위 화면. feature와 entity를 조립한다
│   ├── search
│   └── wishlist
├── features             # 사용자 행동 단위
│   ├── search-books     # 전체·상세 검색, 검색 기록
│   └── toggle-wishlist  # 찜하기
├── entities
│   └── book             # 책 모델, 카카오 API 호출·변환, 책 목록 UI
└── shared               # 도메인을 모르는 공용 코드
    ├── api              # axios 클라이언트
    ├── assets           # 아이콘
    ├── config           # 환경 변수, 라우트 경로
    ├── lib              # cn, useDismiss, useIntersectionObserver
    └── ui               # Button, LinkButton, IconButton, Select, Popover, EmptyState ...
```

### 의존 방향

`app → pages → features → entities → shared` 한 방향으로만 import합니다. 아래 계층이 위 계층을 import하면 ESLint(`no-restricted-imports`)가 오류를 냅니다. 규칙은 [eslint.config.js](eslint.config.js)에 있습니다.

### 주요 코드

| 파일                                                                                                   | 역할                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [entities/book/api/toBook.ts](src/entities/book/api/toBook.ts)                                         | 카카오 응답을 화면 모델(`Book`)로 변환합니다. 응답에 고유 id가 없어 ISBN을 식별 키로 쓰고, ISBN이 없으면 상세 URL을 씁니다. 할인가가 정가보다 쌀 때만 할인으로 봅니다. |
| [entities/book/api/bookSearchQuery.ts](src/entities/book/api/bookSearchQuery.ts)                       | 쿼리 키, 다음 페이지 계산, 페이지 묶음을 한 목록으로 펴는 함수입니다. 페이지 사이에 겹쳐 오는 책을 한 번만 남깁니다.                                                   |
| [entities/book/api/useBookSearchQuery.ts](src/entities/book/api/useBookSearchQuery.ts)                 | `useInfiniteQuery`로 책을 10개씩 이어 불러옵니다.                                                                                                                      |
| [entities/book/ui/BookListItem.tsx](src/entities/book/ui/BookListItem.tsx)                             | 책 한 행입니다. 접힌 모양과 펼친 모양을 함께 가집니다. 표지 위에 올릴 컴포넌트(`Overlay`)를 바깥에서 주입받습니다.                                                     |
| [features/search-books/model/searchCondition.ts](src/features/search-books/model/searchCondition.ts)   | URL 쿼리스트링과 검색 조건(`{ query, target }`)을 서로 변환합니다.                                                                                                     |
| [features/search-books/model/searchHistory.ts](src/features/search-books/model/searchHistory.ts)       | 검색 기록 추가·삭제 규칙(최대 8개, 중복은 맨 위로)을 담은 순수 함수입니다.                                                                                             |
| [features/toggle-wishlist/model/wishlistStore.ts](src/features/toggle-wishlist/model/wishlistStore.ts) | 찜 목록 스토어입니다. 찜한 시점의 책 정보를 localStorage에 저장합니다.                                                                                                 |
| [shared/ui](src/shared/ui)                                                                             | 피그마의 Style·Elements를 기준으로 직접 만든 공용 컴포넌트입니다. 색과 글자 크기는 [app/styles/index.css](src/app/styles/index.css)의 `@theme` 토큰을 씁니다.          |

## 라이브러리 선택 이유

| 라이브러리                       | 선택 이유                                                                                                                                                                                                           |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Vite + React 19 + TypeScript** | 서버 렌더링이 필요 없는 화면 두 개짜리 앱이라 SPA로 충분했습니다. 과제 요구 기술(React, TypeScript)에 맞췄습니다.                                                                                                   |
| **pnpm**                         | `package.json`에 적지 않은 패키지를 import할 수 없어 유령 의존성을 막아 줍니다. 전역 저장소와 하드 링크를 써서 설치가 빠르고 디스크를 덜 씁니다. `pnpm-lock.yaml`과 `packageManager` 필드로 같은 버전을 재현합니다. |
| **TanStack Query**               | 과제 요구 기술입니다. 무한 스크롤(`useInfiniteQuery`), 요청 취소, 캐시, 로딩·에러 상태를 직접 만들지 않아도 됩니다.                                                                                                 |
| **axios**                        | 공용 인스턴스에 기본 URL, 인증 헤더, 제한 시간을 한 번만 설정하고, 응답 상태가 실패일 때 자동으로 예외를 던져 React Query의 에러 처리와 바로 맞물립니다.                                                            |
| **Zustand (+ persist)**          | 찜 목록과 검색 기록은 서버 데이터가 아니라 브라우저에 남겨야 하는 상태입니다. `persist` 미들웨어로 localStorage 저장을 맡기고, 선택자로 필요한 값만 구독합니다.                                                     |
| **React Router**                 | 화면 두 개의 라우팅과, 검색 조건을 URL 쿼리스트링에 두기 위해(`useSearchParams`) 썼습니다.                                                                                                                          |
| **Tailwind CSS v4**              | 피그마의 색·타이포 토큰을 `@theme`에 한 번 정의하고 유틸리티 클래스로 씁니다. 별도 설정 파일 없이 CSS에서 관리합니다.                                                                                               |
| **Vitest**                       | Vite 설정을 그대로 써서 추가 설정이 거의 없습니다. 핵심 로직을 순수 함수로 분리해 단위 테스트합니다.                                                                                                                |
| **ESLint, Prettier**             | 코드 규칙과 형식을 통일하고, 계층 간 의존 방향을 검사합니다. GitHub Actions에서 형식·린트·타입·테스트·빌드를 PR마다 실행합니다.                                                                                     |

UI 컴포넌트 라이브러리는 쓰지 않았습니다. 피그마에 디자인 시스템이 정의되어 있어 버튼, 셀렉트, 팝오버를 그 규격대로 직접 만들었습니다.

## 강조하고 싶은 기능

### 1. 검색 조건을 URL 하나로 관리

검색 조건을 컴포넌트 상태가 아니라 URL(`?query=한강&target=person`)에 둡니다.

- 새로고침, 뒤로 가기, 링크 공유에서 검색 결과가 그대로 유지됩니다.
- 전체 검색어와 상세 검색어를 따로 두지 않고 `{ query, target }` 한 벌만 둡니다. `target`이 있으면 상세 검색, 없으면 전체 검색입니다. "전체 검색과 상세 검색은 동시에 할 수 없다"는 요구사항이 초기화 코드 없이 구조로 지켜집니다.

### 2. 다시 그리는 범위 줄이기

- 책 행(`BookListItem`)을 `memo`로 감싸고, 펼침 상태를 행 안에 두었습니다.
- 찜 버튼은 그 책의 찜 여부(boolean)만 구독합니다.
- 검색창 입력값은 검색창 안의 상태라, 글자를 칠 때 결과 목록은 다시 그려지지 않습니다.

개발 서버에서 렌더 로그로 확인한 결과입니다.

| 동작                                    | 다시 그려진 행     |
| --------------------------------------- | ------------------ |
| 다음 10개 불러오기 (10행 → 20행 → 30행) | 새로 추가된 10행만 |
| 한 행의 "상세보기" 클릭                 | 그 행 1개만        |

### 3. 계층 구조와 의존 방향 강제

책 행은 찜 기능을 알지 못합니다. 표지 위에 올릴 컴포넌트를 `Overlay` prop으로 받고, 페이지가 찜 버튼을 넣어 줍니다. 덕분에 `entities`가 `features`를 import하지 않고, 이 방향은 ESLint 규칙으로 검사합니다.

### 4. 핵심 로직은 순수 함수로 분리해 테스트

검색 기록 규칙, 찜 토글, 응답 변환, 다음 페이지 계산, URL 변환을 React와 스토어 밖의 순수 함수로 두고 단위 테스트 31개로 검증합니다.

### 5. 요청과 이미지 최적화

- 같은 검색은 5분 동안 캐시를 쓰고, 창에 다시 포커스해도 재요청하지 않습니다.
- 검색어가 바뀌면 진행 중이던 이전 요청을 취소합니다.
- 표지 이미지는 크기를 고정해 늦게 떠도 레이아웃이 밀리지 않고, 화면 밖 이미지는 `loading="lazy"`로 미룹니다.
- 찜 페이지는 `React.lazy`로 분리했습니다.
