import { useOutletContext } from 'react-router-dom';
import type { PageContext } from '../../app/types';
import { useContent } from '../../hooks/useContent';
import { AboutDesktop } from './AboutDesktop';
import { AboutMobile } from './AboutMobile';
import './AboutPage.module.css';

export function AboutPage() {
  const { isDesktop } = useOutletContext<PageContext>();
  const { about, loading, error } = useContent();

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  if (!about) {
    return <p>About content not found.</p>;
  }

  return isDesktop ? (
    <AboutDesktop content={about} />
  ) : (
    <AboutMobile content={about} />
  );
}
