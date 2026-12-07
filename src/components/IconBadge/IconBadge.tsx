import type { CSSProperties } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import { Image } from '../Image/Image';
import styles from './IconBadge.module.css';

type IconBadgeProps = {
  name?: IconName;
  imageUrl?: string | null;
  size?: number;
};

export function IconBadge({ name, imageUrl, size = 68 }: IconBadgeProps) {
  const style = { '--icon-badge-size': `${size}px` } as CSSProperties;

  if (imageUrl) {
    return (
      <span className={styles.badge} style={style} aria-hidden="true">
        <Image src={imageUrl} />
      </span>
    );
  }

  if (!name) return null;

  return (
    <span className={styles.badge} style={style} aria-hidden="true">
      <Icon name={name} />
    </span>
  );
}
