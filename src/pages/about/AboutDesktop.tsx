import { Image } from '../../components/Image/Image';
import { PageHero } from '../../components/PageHero/PageHero';
import type { About } from '../../lib/about';
import styles from './AboutDesktop.module.css';

type Props = {
  content: About;
};

export function AboutDesktop({ content }: Props) {
  return (
    <main>
      <PageHero 
        title={content.headline} 
        description={content.description}
        imageUrl={content.heroImageUrl}
        isDesktop={true}
      />
      
      <section>
        <Image
          src={content.founder.portraitUrl}
          alt={content.founder.name}
        />
        <h2>{content.founder.name}</h2>
        <p>{content.founder.roles.join(' | ')}</p>
        <p>{content.founder.biography}</p>
        <Image
          src={content.founder.signatureUrl}
          alt=""
        />
      </section>

      <section>
        <h2>{content.storyTitle}</h2>
        <p>{content.story}</p>
        <Image
          src={content.storyImageUrl}
          alt=""
        />
      </section>

      <section>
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
      </section>
    </main>
  );
}
