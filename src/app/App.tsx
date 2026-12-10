import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';

import { SearchPage } from '@/pages/search/SearchPage';
import { ROUTES } from '@/shared/config/routes';

import { RootLayout } from './layout/RootLayout';
import { QueryProvider } from './providers/QueryProvider';

// 첫 화면(검색)에 필요 없는 찜 페이지는 들어갈 때 따로 내려받는다.
const WishlistPage = lazy(() =>
  import('@/pages/wishlist/WishlistPage').then((module) => ({ default: module.WishlistPage })),
);

export function App() {
  return (
    <QueryProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<RootLayout />}>
            <Route path={ROUTES.search} element={<SearchPage />} />
            <Route
              path={ROUTES.wishlist}
              element={
                <Suspense fallback={null}>
                  <WishlistPage />
                </Suspense>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryProvider>
  );
}
