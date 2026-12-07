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

export function AboutDesktop({ content }: Props) {
  const isFullScreen = useMediaQuery(FULL_SCREEN_QUERY);
  const showSignatureWithBio = useMediaQuery(MEDIUM_DESKTOP_QUERY);
  const { founder } = content;
  const founderHeading = (
    <div className={styles['founder-heading']}>
      <h3>{founder.name}</h3>
      <ul className={styles['founder-roles']}>
        {founder.roles.map((role) => <li key={role}>{role}</li>)}
      </ul>
    </div>
  );
  const founderSignature = founder.signatureUrl ? (
    <Image className={styles['founder-signature']} src={founder.signatureUrl} />
  ) : (
    <span className={styles['signature-fallback']} aria-hidden="true">
      {founder.name}
    </span>
  );

  return (
    <main>
      <PageHero
        title={content.headline}
        description={content.description}
        imageUrl={content.heroImageUrl}
        isDesktop={true}
      />

      <div className={`page-container ${styles['about-content']}`}>
        <PageSection title="The Founder" isDesktop={true}>
          <div className={styles['founder-layout']} data-widescreen={isFullScreen}>
            {!isFullScreen && founderHeading}
            <div className={styles['founder-visual']}>
              <Image
                className={styles['founder-portrait']}
                src={founder.portraitUrl}
                alt={founder.name}
              />
              {!showSignatureWithBio && founderSignature}
            </div>
            <div className={styles['founder-copy']}>
              {isFullScreen && founderHeading}
              <div className={styles['section-copy']}>
                {founder.biography.trim().split(/\n\s*/).map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              {showSignatureWithBio && founderSignature}
            </div>
          </div>
        </PageSection>

        <PageSection title="Our Story" isDesktop={true}>
          <div className={styles['story-layout']}>
            <Image className={styles['story-image']} src={content.storyImageUrl} />
            <h3>{content.storyTitle}</h3>
            {content.story.trim().split(/\n\s*/).map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </PageSection>

        {content.values.length > 0 && (
          <PageSection title="Core Values" isDesktop={true}>
            <div className={styles['values-grid']} data-widescreen={isFullScreen}>
              {content.values.map((value) => (
                <article className={styles['value-card']} key={value._key}>
                  <IconBadge name={value.iconName ?? undefined} imageUrl={value.imageUrl} />
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              ))}
            </div>
          </PageSection>
        )}
      </div>
    </main>
  );
}
