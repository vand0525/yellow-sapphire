import { IconBadge } from '../../components/IconBadge/IconBadge';
import { Image } from '../../components/Image/Image';
import { PageHero } from '../../components/PageHero/PageHero';
import { PageSection } from '../../components/PageSection/PageSection';
import {
  FULL_SCREEN_QUERY,
  MEDIUM_DESKTOP_QUERY,
  useMediaQuery,
} from '../../hooks/useMediaQuery';
import type { About } from '../../lib/about';
import styles from './AboutDesktop.module.css';

type Props = {
  content: About;
};

function paragraphs(text?: string | null) {
  const trimmed = text?.trim();
  if (!trimmed) return [];
  return trimmed.split(/\n\s*/);
}

export function AboutDesktop({ content }: Props) {
  const isFullScreen = useMediaQuery(FULL_SCREEN_QUERY);
  const showSignatureWithBio = useMediaQuery(MEDIUM_DESKTOP_QUERY);
  const founder = content.founder;
  const roles = founder?.roles?.filter((role) => role.trim()) ?? [];
  const biography = paragraphs(founder?.biography);
  const story = paragraphs(content.story);
  const values = content.values ?? [];
  const showFounder = Boolean(founder);
  const showStory = Boolean(content.storyTitle?.trim() || story.length > 0 || content.storyImageUrl);

  const founderHeading = founder ? (
    <div className={styles['founder-heading']}>
      {founder.name?.trim() && <h3>{founder.name}</h3>}
      {roles.length > 0 && (
        <ul className={styles['founder-roles']}>
          {roles.map((role) => <li key={role}>{role}</li>)}
        </ul>
      )}
    </div>
  ) : null;

  const founderSignature = founder?.signatureUrl ? (
    <Image className={styles['founder-signature']} src={founder.signatureUrl} />
  ) : founder?.name?.trim() ? (
    <span className={styles['signature-fallback']} aria-hidden="true">
      {founder.name}
    </span>
  ) : null;

  return (
    <main>
      <PageHero
        title={content.headline}
        description={content.description}
        imageUrl={content.heroImageUrl}
        isDesktop={true}
      />

      <div className={`page-container ${styles['about-content']}`}>
        {showFounder && founder && (
          <PageSection title="The Founder" isDesktop={true}>
            <div className={styles['founder-layout']} data-widescreen={isFullScreen}>
              {!isFullScreen && founderHeading}
              <div className={styles['founder-visual']}>
                <Image
                  className={styles['founder-portrait']}
                  src={founder.portraitUrl}
                  alt={founder.name ?? ''}
                />
                {!showSignatureWithBio && founderSignature}
              </div>
              <div className={styles['founder-copy']}>
                {isFullScreen && founderHeading}
                {biography.length > 0 && (
                  <div className={styles['section-copy']}>
                    {biography.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                )}
                {showSignatureWithBio && founderSignature}
              </div>
            </div>
          </PageSection>
        )}

        {showStory && (
          <PageSection title="Our Story" isDesktop={true}>
            <div className={styles['story-layout']}>
              <Image className={styles['story-image']} src={content.storyImageUrl} />
              {content.storyTitle?.trim() && <h3>{content.storyTitle}</h3>}
              {story.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </PageSection>
        )}

        {values.length > 0 && (
          <PageSection title="Core Values" isDesktop={true}>
            <div className={styles['values-grid']} data-widescreen={isFullScreen}>
              {values.map((value) => (
                <article className={styles['value-card']} key={value._key}>
                  <IconBadge name={value.iconName ?? undefined} imageUrl={value.imageUrl} />
                  <h3>{value.title}</h3>
                  {value.description?.trim() && <p>{value.description}</p>}
                </article>
              ))}
            </div>
          </PageSection>
        )}
      </div>
    </main>
  );
}
