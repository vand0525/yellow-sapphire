import { PageLoader } from '../../components/PageLoader/PageLoader';
import { useOutletContext, useParams } from 'react-router-dom';
import type { PageContext } from '../../app/types';
import { useContent } from '../../providers/ContentProvider';
import { ServiceDetailDesktop } from './ServiceDetailDesktop';
import { ServiceDetailMobile } from './ServiceDetailMobile';

export function ServiceDetailPage() {
  const { isDesktop } = useOutletContext<PageContext>();
  const { slug } = useParams<{ slug: string }>();
  const { services, testimonials, loading, error } = useContent();

  if (loading) {
    return <PageLoader />;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  const service = services.find((item) => item.slug === slug) ?? null;

  if (!service) {
    return <p>Service not found.</p>;
  }

  const content = { service, testimonials };

  return isDesktop ? (
    <ServiceDetailDesktop content={content} />
  ) : (
    <ServiceDetailMobile content={content} />
  );
}
