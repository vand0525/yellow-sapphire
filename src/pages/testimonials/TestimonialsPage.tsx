import { PageLoader } from '../../components/PageLoader/PageLoader';
import { useOutletContext } from 'react-router-dom';
import type { PageContext } from '../../app/types';
import { useContent } from '../../providers/ContentProvider';
import { TestimonialsDesktop } from './TestimonialsDesktop';
import { TestimonialsMobile } from './TestimonialsMobile';
import './TestimonialsPage.module.css';

export function TestimonialsPage() {
  const { isDesktop } = useOutletContext<PageContext>();
  const { testimonials, loading, error } = useContent();

  if (loading) {
    return <PageLoader />;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  return isDesktop ? (
    <TestimonialsDesktop content={testimonials} />
  ) : (
    <TestimonialsMobile content={testimonials} />
  );
}
