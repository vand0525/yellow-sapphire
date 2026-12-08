import { Icon } from '../../components/Icon/Icon';
import type { Testimonial } from '../../lib/testimonials';
import styles from './TestimonialCard.module.css';

type Props = {
  item: Testimonial;
  serviceLabel: string;
};

export function TestimonialCard({ item, serviceLabel }: Props) {
  const { name, description, clientName, clientTitle, companyName, companyLocation } = item;

  return (
    <article className={styles.card}>
      <span className={styles.badge}>
        <Icon name="shieldCheck" size="sm" />
        {serviceLabel}
      </span>
      <h2>{name}</h2>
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
