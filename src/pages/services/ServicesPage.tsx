import { PageLoader } from '../../components/PageLoader/PageLoader';
import { useOutletContext } from 'react-router-dom';
import type { PageContext } from '../../app/types';
import { useContent } from '../../providers/ContentProvider';
import { ServicesDesktop } from './ServicesDesktop';
import { ServicesMobile } from './ServicesMobile';

export function ServicesPage() {
  const { isDesktop } = useOutletContext<PageContext>();
  const { services, site, loading, error } = useContent();

  if (loading) {
    return <PageLoader />;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  return isDesktop ? (
    <ServicesDesktop content={services} site={site} />
  ) : (
    <ServicesMobile content={services} site={site} />
  );
}
