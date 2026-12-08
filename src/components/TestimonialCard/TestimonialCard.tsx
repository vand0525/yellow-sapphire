import { Icon } from '../Icon/Icon';
import { testimonialServiceLabels, type Testimonial } from '../../lib/testimonials';
import styles from './TestimonialCard.module.css';

type Props = {
  item: Testimonial;
  headingLevel?: 'h2' | 'h3';
};

export function TestimonialCard({ item, headingLevel: Heading = 'h2' }: Props) {
  const { name, description, serviceType, clientName, clientTitle, companyName, companyLocation } = item;

  return (
    <article className={styles.card}>
      <span className={styles.badge}>
        <Icon name="shieldCheck" size="sm" />
        {testimonialServiceLabels.get(serviceType) ?? serviceType}
      </span>
      <Heading className={styles.title}>{name}</Heading>
      <blockquote className={styles.quote}>
        <Icon name="quote" size="sm" />
        <p>{description}</p>
      </blockquote>
      <footer className={styles.attribution}>
        <p className={styles.person}>{clientTitle ? `${clientName}, ${clientTitle}` : clientName}</p>
        <div className={styles.company}>
          <p>{companyName}</p>
          <p>{companyLocation}</p>
        </div>
      </footer>
    </article>
  );
}
