import { useId, type ReactNode } from 'react';
import styles from './PageSection.module.css';

type PageSectionProps = {
  title: string;
  isDesktop: boolean;
  children: ReactNode;
};

export function PageSection({ title, isDesktop, children }: PageSectionProps) {
  const headingId = useId();

  return (
    <section
      className={styles['section-container']}
      data-layout={isDesktop ? 'desktop' : 'mobile'}
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className={styles['section-heading']}>
        {title}
      </h2>
      {children}
    </section>
  );
}
