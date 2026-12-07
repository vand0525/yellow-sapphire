import { Image } from '../../components/Image/Image';
import { PageHero } from '../../components/PageHero/PageHero';
import { PageSection } from '../../components/PageSection/PageSection';
import type { About } from '../../lib/about';
import styles from './AboutPage.module.css';

type Props = {
  content: About;
};

export function AboutMobile({ content }: Props) {
  return (
    <main>
      <PageHero
        title={content.headline}
        description={content.description}
        imageUrl={content.heroImageUrl}
        isDesktop={false}
      />

      <div className={`page-container ${styles["about-content"]}`}>
        <PageSection title="The Founder" isDesktop={false}>
          <Image
            src={content.founder.portraitUrl}
            alt={content.founder.name}
          />
          <h3>{content.founder.name}</h3>
          <p>{content.founder.roles.join(' | ')}</p>
          <p>{content.founder.biography}</p>
          <Image
            src={content.founder.signatureUrl}
            alt=""
          />
        </PageSection>

        <PageSection title="Our Story" isDesktop={false}>
          <h3>{content.storyTitle}</h3>
          <p>{content.story}</p>
          <Image
            src={content.storyImageUrl}
            alt=""
          />
        </PageSection>

        <PageSection title="Core Values" isDesktop={false}>
          {content.values.map((value) => (
            <article key={value._key}>
              <Image
                src={value.imageUrl}
                alt=""
              />
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </PageSection>
      </div>
    </main>
  );
}
