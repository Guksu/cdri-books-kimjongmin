import { Link, NavLink } from 'react-router';

import { ROUTES } from '@/shared/config/routes';
import { cn } from '@/shared/lib/cn';

const NAV_ITEMS = [
  { to: ROUTES.search, label: '도서 검색' },
  { to: ROUTES.wishlist, label: '내가 찜한 책' },
] as const;

export function Header() {
  return (
    <header className="h-20 bg-white">
      <div className="mx-auto flex h-full max-w-[1920px] items-center px-[8.33%]">
        <Link to={ROUTES.search} className="text-title1 text-content-primary">
          CERTICOS BOOKS
        </Link>
        <nav aria-label="주요 메뉴" className="ml-[20.83%] flex gap-14">
          {NAV_ITEMS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                cn(
                  'border-b pt-[9px] pb-2 text-body1 text-content-primary',
                  isActive ? 'border-primary' : 'border-transparent',
                )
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
