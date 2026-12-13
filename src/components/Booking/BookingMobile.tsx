import { useId, useLayoutEffect, useRef, useState } from 'react';
import type { Booking } from '../../lib/booking';
import { Button } from '../Button/Button';
import { Carousel } from '../Carousel/Carousel';
import { IconButton } from '../IconButton/IconButton';
import { Image } from '../Image/Image';
import styles from './BookingMobile.module.css';

type BookingMobileProps = {
  content?: Booking | null;
  status?: string;
  close: () => void;
};

export function BookingMobile({ content, status, close }: BookingMobileProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const titleId = useId();
  const schedulingUrl = content?.schedulingUrl;

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  function finishDismiss() {
    dialogRef.current?.close();
    close();
  }

  function dismiss() {
    if (isClosing) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finishDismiss();
      return;
    }

    setIsClosing(true);
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.sheet}
      data-closing={isClosing}
      aria-labelledby={titleId}
      onAnimationEnd={(event) => {
        if (isClosing && event.target === event.currentTarget) finishDismiss();
      }}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;

        const { top, right, bottom, left } = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < left || event.clientX > right ||
          event.clientY < top || event.clientY > bottom
        ) {
          dismiss();
        }
      }}
    >
      <header
        className={styles.header}
        onPointerDown={(event) => {
          if (event.pointerType !== 'touch' || !event.isPrimary) return;
          if (event.target instanceof Element && event.target.closest('button')) return;

          swipeStart.current = { x: event.clientX, y: event.clientY };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerUp={(event) => {
          const start = swipeStart.current;
          swipeStart.current = null;
          if (!start) return;

          const verticalDistance = event.clientY - start.y;
          const horizontalDistance = Math.abs(event.clientX - start.x);
          if (verticalDistance >= 64 && verticalDistance > horizontalDistance) dismiss();
        }}
        onPointerCancel={() => {
          swipeStart.current = null;
        }}
      >
        <h2 id={titleId}>Booking</h2>
        <IconButton icon="close" variant="outline" label="Close booking" action={dismiss} />
      </header>

      {content ? (
        <>
          {(content.steps ?? []).length > 0 && (
            <div className={styles.steps}>
              <Carousel className={styles.track}>
                {(content.steps ?? []).map((step, index) => (
                  <article className={styles.step} key={step._key}>
                    <div className={styles.illustration}>
                      <span className={styles.number} aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <Image className={styles.image} src={step.imageUrl} />
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </article>
                ))}
              </Carousel>
            </div>
          )}

          <section className={styles.closing}>
            <h2>{content.closingTitle}</h2>
            <p>{content.closingDescription}</p>
            <div className={styles.action}>
              <Button
                variant="primary"
                size="md"
                icon="calendarDays"
                label="Schedule your meeting"
                fullWidth
                disabled={!schedulingUrl}
                action={() => {
                  if (schedulingUrl) window.open(schedulingUrl, '_blank', 'noopener,noreferrer');
                }}
              />
              {content.closingNote && <p>{content.closingNote}</p>}
            </div>
          </section>
        </>
      ) : (
        <p className={styles.status} role="status">{status}</p>
      )}
    </dialog>
  );
}
