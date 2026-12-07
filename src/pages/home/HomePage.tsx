import { PageLoader } from '../../components/PageLoader/PageLoader';
import { useOutletContext } from 'react-router-dom';
import type { PageContext } from '../../app/types';
import { useContent } from '../../providers/ContentProvider';
import { HomeDesktop } from './HomeDesktop';
import { HomeMobile } from './HomeMobile';
import './HomePage.module.css';

export function HomePage() {
  const { isDesktop } = useOutletContext<PageContext>();
  const { home, loading, error } = useContent();

  if (loading) {
    return <PageLoader />;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  if (!home) {
    return <p>Home content not found.</p>;
  }

  return isDesktop ? (
    <HomeDesktop content={home} />
  ) : (
    <HomeMobile content={home} />
  );
}
