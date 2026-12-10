import { Outlet } from 'react-router';

import { Header } from './Header';

export function RootLayout() {
  return (
    <>
      <Header />
      <main className="mx-auto w-[960px] pt-20 pb-20">
        <Outlet />
      </main>
    </>
  );
}
