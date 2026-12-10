import { BrowserRouter, Route, Routes } from 'react-router';

import { SearchPage } from '@/pages/search/SearchPage';
import { ROUTES } from '@/shared/config/routes';

import { RootLayout } from './layout/RootLayout';
import { QueryProvider } from './providers/QueryProvider';

export function App() {
  return (
    <QueryProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<RootLayout />}>
            <Route path={ROUTES.search} element={<SearchPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryProvider>
  );
}
