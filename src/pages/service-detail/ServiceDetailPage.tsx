import type { ReactElement } from 'react';
import { Link, useOutletContext, useParams } from 'react-router-dom';
import type { PageContext } from '../../app/types';
import { Carousel } from '../../components/Carousel/Carousel';
import { IconBadge } from '../../components/IconBadge/IconBadge';
import { Image } from '../../components/Image/Image';
import { PageHero } from '../../components/PageHero/PageHero';
import { PageLoader } from '../../components/PageLoader/PageLoader';
import { PageSection } from '../../components/PageSection/PageSection';
import { TestimonialCard } from '../../components/TestimonialCard/TestimonialCard';
import { useContent } from '../../providers/ContentProvider';
import styles from './ServiceDetailPage.module.css';

type DetailCardsProps = {
  isDesktop: boolean;
  label: string;
  children: ReactElement[];
};

function DetailCards({ isDesktop, label, children }: DetailCardsProps) {
  if (children.length === 0) return null;

  if (isDesktop || children.length === 1) {
    return <div className={`page-container ${styles['card-grid']}`}>{children}</div>;
  }

  return (
    <Carousel className={styles.carousel} label={label}>
      {children}
    </Carousel>
  );
}

export function ServiceDetailPage() {
  const { isDesktop } = useOutletContext<PageContext>();
  const { slug } = useParams<{ slug: string }>();
  const { services, testimonials, loading, error } = useContent();

  if (loading) return <PageLoader />;
  if (error) return <p role="alert">{error}</p>;

  const service = services.find((item) => item.slug === slug);
  if (!service) {
    return (
      <main className={`page-container ${styles['missing-service']}`}>
        <h1>Service not found.</h1>
        <Link className={styles['outline-link']} to="/services">Back to Services</Link>
      </main>
    );
  }

  const {
    whatWeDo,
    whoWeHelp,
    howWeWork,
    whatWeDoDescription,
    whoWeHelpDescription,
    howWeWorkDescription,
  } = service;
  const offerings = whatWeDo ?? [];
  const audiences = whoWeHelp ?? [];
  const steps = howWeWork ?? [];
  const related = testimonials.filter((item) =>
    item.serviceId ? item.serviceId === service._id : item.serviceType === service.name,
  );

  const hasOfferings = offerings.length > 0 || Boolean(whatWeDoDescription?.trim());
  const hasAudiences = audiences.length > 0 || Boolean(whoWeHelpDescription?.trim());
  const hasSteps = steps.length > 0 || Boolean(howWeWorkDescription?.trim());

  return (
    <main className={styles.page}>
      <PageHero
        className={styles.hero}
        title={service.name}
        description={service.heroDescription?.trim() || service.description}
        imageUrl={service.heroImageUrl}
        isDesktop={isDesktop}
      />

      {(hasOfferings || hasAudiences || hasSteps || related.length > 0) && (
        <div className={styles.sections} key={service._id}>
          {hasOfferings && (
            <PageSection title="What We Do" isDesktop={isDesktop} headingClassName="page-container">
              {whatWeDoDescription?.trim() && (
                <div className="page-container">
                  <p className={styles.description}>{whatWeDoDescription}</p>
                </div>
              )}
              {offerings.length > 0 && (
                <div className={`page-container ${styles.offerings}`}>
                  {offerings.map((item) => (
                    <article className={styles.offering} key={item._key}>
                      <Image src={item.imageUrl} alt="" className={styles['offering-image']} />
                      <div className={styles['card-copy']}>
                        <h3>{item.title}</h3>
                        {item.description?.trim() && <p>{item.description}</p>}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </PageSection>
          )}

          {hasAudiences && (
            <PageSection title="Who We Help" isDesktop={isDesktop} headingClassName="page-container">
              {whoWeHelpDescription?.trim() && (
                <div className="page-container">
                  <p className={styles.description}>{whoWeHelpDescription}</p>
                </div>
              )}
              <DetailCards isDesktop={isDesktop} label="Who We Help carousel">
                {audiences.map((item) => (
                  <div key={item._key}>
                    <article className={styles.audience}>
                      <IconBadge
                        name={item.iconName ?? undefined}
                        imageUrl={item.iconName ? undefined : item.iconUrl}
                        size={96}
                        className={styles['audience-icon']}
                      />
                      <div className={styles['card-copy']}>
                        <h3>{item.title}</h3>
                        {item.description?.trim() && <p>{item.description}</p>}
                      </div>
                    </article>
                  </div>
                ))}
              </DetailCards>
            </PageSection>
          )}

          {hasSteps && (
            <PageSection title="How We Work" isDesktop={isDesktop} headingClassName="page-container">
              {howWeWorkDescription?.trim() && (
                <div className="page-container">
                  <p className={`${styles.description} ${styles['process-description']}`}>
                    {howWeWorkDescription}
                  </p>
                </div>
              )}
              {steps.length > 0 && (
                <div className="page-container">
                  <ol className={styles.steps} role="list">
                    {steps.map((item, index) => (
                      <li className={styles.step} key={item._key}>
                        <span className={styles['step-number']} aria-hidden="true">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <div className={styles['card-copy']}>
                          <h3>{item.title}</h3>
                          {item.description?.trim() && <p>{item.description}</p>}
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </PageSection>
          )}

          {related.length > 0 && (
            <PageSection title="Related Testimonials" isDesktop={isDesktop} headingClassName="page-container">
              <DetailCards isDesktop={isDesktop} label="Related testimonials carousel">
                {related.map((item) => (
                  <div key={item._id}>
                    <TestimonialCard item={item} headingLevel="h3" />
                  </div>
                ))}
              </DetailCards>
              <div className={`page-container ${styles['related-action']}`}>
                <Link className={styles['outline-link']} to="/testimonials">See More</Link>
              </div>
            </PageSection>
          )}
        </div>
      )}
    </main>
  );
}
