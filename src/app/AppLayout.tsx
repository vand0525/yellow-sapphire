import { Outlet, useLocation, useMatches } from 'react-router-dom';
import { Header } from '../components/Header/Header';
import { Footer } from '../components/Footer/Footer';
import { IconButton } from '../components/IconButton/IconButton';
import { PageLoader } from '../components/PageLoader/PageLoader';
import { useEffect, useRef, useState } from 'react';
import { DESKTOP_QUERY, useMediaQuery } from '../hooks/useMediaQuery';
import { BookingProvider } from '../providers/BookingProvider';
import { ContentProvider } from '../providers/ContentProvider';
import type { PageContext, RouteHandle } from './types';

const PREVIEW_PAGE_LOADER = false;

export function AppLayout() {
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const pageShell = useRef<HTMLDivElement>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const { pathname } = useLocation();
  const matches = useMatches();
  const showFooter = matches.every(
    (match) => (match.handle as RouteHandle | undefined)?.footer !== false,
  );

  useEffect(() => {
      window.scrollTo({
          top: 0,
          left: 0,
          behavior: 'instant'
      });
  }, [pathname]);

  useEffect(() => {
    document.documentElement.dataset.page = pathname === '/' ? 'home' : 'site';
    return () => {
      delete document.documentElement.dataset.page;
    };
  }, [pathname]);

  useEffect(() => {
    if (!isDesktop) return;

    const header = pageShell.current?.querySelector('header');
    if (!header) return;

    function updateBackToTop() {
      setShowBackToTop(window.scrollY >= 4 * (header?.offsetHeight ?? 0));
    }

    updateBackToTop();
    window.addEventListener('scroll', updateBackToTop, { passive: true });
    window.addEventListener('resize', updateBackToTop);
    return () => {
      window.removeEventListener('scroll', updateBackToTop);
      window.removeEventListener('resize', updateBackToTop);
    };
  }, [isDesktop, pathname]);

  return (
    <ContentProvider>
      <BookingProvider isDesktop={isDesktop}>
        <div className="page-shell" ref={pageShell}>
          <div className="page-frame">
            <Header isDesktop={isDesktop} />
            <div className="page-main">
              {PREVIEW_PAGE_LOADER ? (
                <PageLoader />
              ) : (
                <Outlet context={{ isDesktop } satisfies PageContext} />
              )}
            </div>
          </div>
          {showFooter ? <Footer isDesktop={isDesktop} /> : null}
          {isDesktop && (
            <IconButton
              className={showBackToTop ? 'back-to-top back-to-top-visible' : 'back-to-top'}
              variant="primary"
              icon="arrowUp"
              label="Back to top"
              action={() => window.scrollTo({
                top: 0,
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                  ? 'instant'
                  : 'smooth',
              })}
            />
          )}
        </div>
      </BookingProvider>
    </ContentProvider>
  );
}
