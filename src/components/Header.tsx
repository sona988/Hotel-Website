import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { HOTEL_INFO, NAV_LINKS, BOOK_PAGE_PATH } from '../config/hotelConfig';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#fbf7f0]/95 backdrop-blur-md border-[#ddd0bc]'
          : 'bg-[#fbf7f0] border-[#e6dccb]'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Single-line brand wordmark */}
        <Link
          to="/"
          className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-[#3e2418] whitespace-nowrap shrink-0 hover:text-[#856527] transition-colors"
        >
          {HOTEL_INFO.name}
        </Link>

        {/* Zone 2: Desktop single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-[13px] font-medium whitespace-nowrap shrink-0 pb-1 border-b transition-colors duration-200 ${
                  isActive
                    ? 'text-[#3e2418] border-[#a7823a]'
                    : 'text-[#614b3e] border-transparent hover:text-[#3e2418] hover:border-[#c9a760]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Primary action + responsive hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to={BOOK_PAGE_PATH}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium text-[#fbf7f0] bg-[#3e2418] hover:bg-[#2a170e] transition-colors duration-200 whitespace-nowrap shrink-0 border border-[#3e2418]"
          >
            Book Your Stay
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 text-[#3e2418] border border-[#ddd0bc] bg-white hover:bg-[#f5eee2] transition-colors shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="xl:hidden border-t border-[#ddd0bc] bg-[#fbf7f0] px-4 sm:px-6 py-4"
        >
          <ul className="flex flex-col divide-y divide-[#ebe1d1]">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block py-3 text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'text-[#3e2418] pl-2'
                        : 'text-[#614b3e] hover:text-[#3e2418]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-4">
              <Link
                to={BOOK_PAGE_PATH}
                className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#fbf7f0] bg-[#3e2418] hover:bg-[#2a170e] transition-colors"
              >
                Book Your Stay
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
