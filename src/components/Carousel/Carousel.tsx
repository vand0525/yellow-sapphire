import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import styles from './Carousel.module.css';
import { useCarousel } from './useCarousel';

type SlideProps = HTMLAttributes<HTMLElement>;

type CarouselProps = {
  children: ReactNode;
  className?: string;
  resetKey?: string | number;
  label?: string;
};

export function Carousel({ children, className, resetKey, label }: CarouselProps) {
  const {
    activeIndex,
    carouselRef,
    goToSlide,
    handleScroll,
    resetCarousel,
  } = useCarousel<HTMLDivElement>();

  const slides = Children.map(children, (child) => {
    if (!isValidElement<SlideProps>(child)) return null;

    const cardClassName = [child.props.className, styles.carouselCard]
      .filter(Boolean)
      .join(' ');

    return cloneElement(child, { className: cardClassName });
  });

  const slideCount = slides?.length ?? 0;
  const hasMultipleSlides = slideCount > 1;

  useEffect(() => {
    resetCarousel();
  }, [resetKey, slideCount, resetCarousel]);

  return (
    <>
      <div
        className={[styles.carouselContent, className].filter(Boolean).join(' ')}
        data-scrollable={hasMultipleSlides}
        role={label ? 'group' : undefined}
        aria-label={label}
        ref={carouselRef}
        onScroll={hasMultipleSlides ? handleScroll : undefined}
      >
        {slides}
      </div>

      {hasMultipleSlides && (
        <div className={styles['carousel-section']}>
          {Array.from({ length: slideCount }, (_, index) => (
            <button
              key={index}
              type="button"
              className={
                activeIndex === index ? styles.activeDot : styles.dot
              }
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeIndex === index}
            />
          ))}
        </div>
      )}
    </>
  );
}
