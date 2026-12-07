import { Logo } from '../Logo/Logo';
import styles from './PageLoader.module.css';

export function PageLoader() {
  return (
    <main className={styles.loader} data-page-loading>
      <div className={styles.mark} role="status" aria-label="Loading">
        <Logo variant="iconOnly" aria-hidden="true" />
      </div>
    </main>
  );
}
