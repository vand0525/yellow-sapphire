import { useState } from 'react';
import { Icon } from '../Icon/Icon';
import { Shimmer } from '../Shimmer/Shimmer';
import { loadedImageUrls } from './loadedImageUrls';
import styles from './Image.module.css';

type ImageProps = {
  src?: string | null;
  alt?: string;
  className?: string;
  shimmerColor?: string;
};

function ImageContent({
  src, alt, className, shimmerColor,
}: ImageProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>(() =>
    src && loadedImageUrls.has(src) ? 'loaded' : 'loading'
  );
  const isLoading = status === 'loading';
  const classes = [styles.root, className].filter(Boolean).join(' ');

  if (!src || status === 'error') {
    return (
      <div className={classes} role={alt ? 'img' : undefined} aria-label={alt || undefined}>
        <span className={styles.placeholder}>
          <Icon name="image" size="md" aria-hidden />
        </span>
      </div>
    );
  }

  return (
    <div className={classes} data-image-loading={isLoading}>
      {src && (
        <img
          className={styles.media}
          data-loading={isLoading}
          src={src}
          alt={alt}
          onLoad={() => {
            loadedImageUrls.add(src);
            setStatus('loaded');
          }}
          onError={() => {
            loadedImageUrls.delete(src);
            setStatus('error');
          }}
        />
      )}
      <Shimmer active={isLoading} highlight={`color-mix(in srgb, ${shimmerColor ?? 'var(--image-shimmer-color, var(--color-outline))'} 24%, transparent)`} />
    </div>
  );
}

export function Image(props: ImageProps) {
  return <ImageContent key={props.src} {...props} />;
}
