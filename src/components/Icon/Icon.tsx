import type { SVGProps } from 'react';
import { iconMap, type IconName } from './iconMap';
import styles from './Icon.module.css';

export type { IconName } from './iconMap';

const sizeMap = {
  sm: 20,
  md: 30,
  lg: 48,
  xl: 64,
} as const;

export type IconSize = keyof typeof sizeMap;

const strokeMap = {
  default: 2,
} as const;

export type IconStroke = keyof typeof strokeMap;

type IconProps = {
  name: IconName;
  size?: IconSize;
  stroke?: IconStroke;
  className?: string;
  'aria-hidden'?: boolean | 'true' | 'false';
  'aria-label'?: string;
} & Omit<SVGProps<SVGSVGElement>, 'name' | 'size' | 'stroke' | 'ref'>;

export function Icon({
  name,
  size = 'md',
  stroke = 'default',
  className,
  'aria-hidden': ariaHidden,
  'aria-label': ariaLabel,
  ...rest
}: IconProps) {
  const LucideGlyph = iconMap[name];
  const classes = className ? `${styles.root} ${className}` : styles.root;

  return (
    <LucideGlyph
      className={classes}
      size={sizeMap[size]}
      strokeWidth={strokeMap[stroke]}
      absoluteStrokeWidth={false}
      aria-hidden={ariaLabel ? ariaHidden : (ariaHidden ?? true)}
      aria-label={ariaLabel}
      {...rest}
    />
  );
}
