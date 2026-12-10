import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';

import { SearchPage } from '@/pages/search/SearchPage';
import { ROUTES } from '@/shared/config/routes';

import { RootLayout } from './layout/RootLayout';
import { QueryProvider } from './providers/QueryProvider';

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
