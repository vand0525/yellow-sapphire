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

function paragraphs(text?: string | null) {
  const trimmed = text?.trim();
  if (!trimmed) return [];
  return trimmed.split(/\n\s*/);
}

export function AboutMobile({ content }: Props) {
  const wrapStory = useMediaQuery(WIDE_MOBILE_QUERY);
  const founder = content.founder;
  const roles = founder?.roles?.filter((role) => role.trim()) ?? [];
  const biography = paragraphs(founder?.biography);
  const story = paragraphs(content.story);
  const values = content.values ?? [];
  const showFounder = Boolean(founder);
  const showStory = Boolean(content.storyTitle?.trim() || story.length > 0 || content.storyImageUrl);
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
          {showFounder && founder && (
            <PageSection title="The Founder" isDesktop={false}>
              <div className={styles['founder-layout']}>
                <Image
                  className={styles['founder-portrait']}
                  src={founder.portraitUrl}
                  alt={founder.name ?? ''}
                />
                <div className={styles['founder-copy']}>
                  <div>
                    {founder.name?.trim() && <h3>{founder.name}</h3>}
                    {roles.length > 0 && (
                      <ul className={styles['founder-roles']}>
                        {roles.map((role) => <li key={role}>{role}</li>)}
                      </ul>
                    )}
                  </div>
                  {biography.length > 0 && (
                    <div className={styles['section-copy']}>
                      {biography.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                    </div>
                  )}
                  {founder.signatureUrl ? (
                    <Image className={styles['founder-signature']} src={founder.signatureUrl} />
                  ) : founder.name?.trim() ? (
                    <span className={styles['signature-fallback']} aria-hidden="true">
                      {founder.name}
                    </span>
                  ) : null}
                </div>
              </div>
            </PageSection>
          )}

          {showStory && (
            <PageSection title="Our Story" isDesktop={false}>
              <div className={styles['story-layout']} data-wrap={wrapStory}>
                {wrapStory && storyImage}
                {content.storyTitle?.trim() && <h3>{content.storyTitle}</h3>}
                {story.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
                {!wrapStory && storyImage}
              </div>
            </PageSection>
          )}
        </div>

        {values.length > 0 && (
          <PageSection title="Core Values" isDesktop={false} headingClassName="page-container">
            <Carousel className={styles['values-carousel']}>
              {values.map((value) => (
                <article className={styles['value-card']} key={value._key}>
                  <IconBadge name={value.iconName ?? undefined} imageUrl={value.imageUrl} />
                  <h3>{value.title}</h3>
                  {value.description?.trim() && <p>{value.description}</p>}
                </article>
              ))}
            </Carousel>
          </PageSection>
        )}
      </div>
    </main>
  );
}
