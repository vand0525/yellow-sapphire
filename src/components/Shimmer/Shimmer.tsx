import type { CSSProperties } from 'react';
import styles from './Shimmer.module.css';

export function Shimmer({ active, highlight }: { active: boolean; highlight?: string }) {
  return (
    <span
      aria-hidden="true"
      className={styles.shimmer}
      data-active={active}
      style={{ '--shimmer-highlight': highlight } as CSSProperties}
    />
  );
}
