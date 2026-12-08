import type { CSSProperties } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import { Image } from '../Image/Image';
import styles from './IconBadge.module.css';

type IconBadgeProps = {
  name?: IconName;
  imageUrl?: string | null;
  size?: number;
  className?: string;
};

export function IconBadge({ name, imageUrl, size = 68, className }: IconBadgeProps) {
  const style = { '--icon-badge-size': `${size}px` } as CSSProperties;
  const classes = [styles.badge, className].filter(Boolean).join(' ');

  if (imageUrl) {
    return (
      <div className={classes} style={style} aria-hidden="true">
        <Image src={imageUrl} />
      </div>
    );
  }

  if (!name) return null;

  return (
    <span className={classes} style={style} aria-hidden="true">
      <Icon name={name} />
    </span>
  );
}
