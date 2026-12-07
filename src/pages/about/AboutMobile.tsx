import { Carousel } from '../../components/Carousel/Carousel';
import { IconBadge } from '../../components/IconBadge/IconBadge';
import { Image } from '../../components/Image/Image';
import { PageHero } from '../../components/PageHero/PageHero';
import { PageSection } from '../../components/PageSection/PageSection';
import { useMediaQuery, WIDE_MOBILE_QUERY } from '../../hooks/useMediaQuery';
import type { About } from '../../lib/about';
import styles from './AboutMobile.module.css';

type Props = {
  content: About;
};

export function AboutMobile({ content }: Props) {
  const wrapStory = useMediaQuery(WIDE_MOBILE_QUERY);
  const { founder } = content;
  const storyImage = <Image className={styles['story-image']} src={content.storyImageUrl} />;

  return (
    <main>
      <PageHero
        title={content.headline}
        description={content.description}
        imageUrl={content.heroImageUrl}
        isDesktop={false}
      />

      <div className={styles['about-content']}>
        <div className={`page-container ${styles['about-sections']}`}>
          <PageSection title="The Founder" isDesktop={false}>
            <div className={styles['founder-layout']}>
              <Image
                className={styles['founder-portrait']}
                src={founder.portraitUrl}
                alt={founder.name}
              />
              <div className={styles['founder-copy']}>
                <div>
                  <h3>{founder.name}</h3>
                  <ul className={styles['founder-roles']}>
                    {founder.roles.map((role) => <li key={role}>{role}</li>)}
                  </ul>
                </div>
                <div className={styles['section-copy']}>
                  {founder.biography.trim().split(/\n\s*/).map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
                {founder.signatureUrl ? (
                  <Image className={styles['founder-signature']} src={founder.signatureUrl} />
                ) : (
                  <span className={styles['signature-fallback']} aria-hidden="true">
                    {founder.name}
                  </span>
                )}
              </div>
            </div>
          </PageSection>

          <PageSection title="Our Story" isDesktop={false}>
            <div className={styles['story-layout']} data-wrap={wrapStory}>
              {wrapStory && storyImage}
              <h3>{content.storyTitle}</h3>
              {content.story.trim().split(/\n\s*/).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              {!wrapStory && storyImage}
            </div>
          </PageSection>
        </div>

        {content.values.length > 0 && (
          <PageSection title="Core Values" isDesktop={false} headingClassName="page-container">
            <Carousel className={styles['values-carousel']}>
              {content.values.map((value) => (
                <article className={styles['value-card']} key={value._key}>
                  <IconBadge name={value.iconName ?? undefined} imageUrl={value.imageUrl} />
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              ))}
            </Carousel>
          </PageSection>
        )}
      </div>
    </main>
  );
}
