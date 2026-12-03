import { Icon } from '../Icon/Icon';
import styles from './Image.module.css';

type ImageProps = {
  src?: string | null;
  alt?: string;
  className?: string;
};

export function Image({ src, alt = '', className }: ImageProps) {
  const classes = className ? `${styles.root} ${className}` : styles.root;

  if (src) {
    return (
      <div className={classes}>
        <img className={styles.media} src={src} alt={alt} />
      </div>
    );
  }

  return (
    <div className={classes} role="img" aria-label={alt || undefined}>
      <div className={styles.placeholder}>
        <Icon name="image" size="md" aria-hidden />
      </div>
    </div>
  );
}
