import { Link, NavLink } from 'react-router';

import { useLastSearchStore } from '@/features/search-books/model/lastSearchStore';
import { ROUTES } from '@/shared/config/routes';
import { cn } from '@/shared/lib/cn';

const NAV_LINK_CLASS = 'text-body1 text-content-primary border-b pt-[7px] pb-1.5';

export function Header() {
  const lastSearch = useLastSearchStore((state) => state.search);

  // 로고와 "도서 검색" 탭 모두 직전 검색 쿼리를 유지한 채 검색 화면으로 이동
  const searchTo = { pathname: ROUTES.search, search: lastSearch };

  const navItems = [
    { to: searchTo, label: '도서 검색' },
    { to: { pathname: ROUTES.wishlist, search: '' }, label: '내가 찜한 책' },
  ];

  return (
    <header className="h-20 bg-white">
      <div className="relative mx-auto flex h-full max-w-[1920px] items-center pl-[8.33%]">
        <h1 className="text-title1">
          <Link to={searchTo} className="text-content-primary">
            CERTICOS BOOKS
          </Link>
        </h1>
        <nav
          aria-label="주요 메뉴"
          className="absolute inset-y-0 left-[39.95%] flex items-center gap-14"
        >
          {navItems.map(({ to, label }) => (
            <NavLink
              key={label}
              to={to}
              end
              className={({ isActive }) =>
                cn(NAV_LINK_CLASS, isActive ? 'border-primary' : 'border-transparent')
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
