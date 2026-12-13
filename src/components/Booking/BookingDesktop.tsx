import { useId, useLayoutEffect, useRef, useState } from 'react';
import { FULL_SCREEN_QUERY, useMediaQuery } from '../../hooks/useMediaQuery';
import type { Booking } from '../../lib/booking';
import { Button } from '../Button/Button';
import { IconButton } from '../IconButton/IconButton';
import { Image } from '../Image/Image';
import styles from './BookingDesktop.module.css';

type BookingDesktopProps = {
  content?: Booking | null;
  status?: string;
  close: () => void;
};

export function BookingDesktop({ content, status, close }: BookingDesktopProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isClosing, setIsClosing] = useState(false);
  const titleId = useId();
  const isWide = useMediaQuery(FULL_SCREEN_QUERY);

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

  const schedulingUrl = content?.schedulingUrl;

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      data-wide={isWide}
      data-closing={isClosing}
      aria-labelledby={titleId}
      onAnimationEnd={(event) => {
        if (isClosing && event.target === event.currentTarget && !event.nativeEvent.pseudoElement) {
          finishDismiss();
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <header className={styles.header}>
        <h2 id={titleId}>Booking</h2>
        <IconButton icon="close" variant="outline" label="Close booking" action={dismiss} />
      </header>

      {content ? (
        <>
          <ol className={styles.steps}>
            {(content.steps ?? []).map((step, index) => (
              <li className={styles.step} key={step._key}>
                <div className={styles.illustration}>
                  <span className={styles.number} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <Image className={styles.image} src={step.imageUrl} />
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>

          <footer className={styles.closing}>
            <div className={styles.copy}>
              <h2>{content.closingTitle}</h2>
              <p>{content.closingDescription}</p>
            </div>
            <div className={styles.action}>
              <Button
                variant="primary"
                size={isWide ? 'lg' : 'md'}
                icon="calendarDays"
                label="Schedule your meeting"
                disabled={!schedulingUrl}
                action={() => {
                  if (schedulingUrl) window.open(schedulingUrl, '_blank', 'noopener,noreferrer');
                }}
              />
              {content.closingNote && <p>{content.closingNote}</p>}
            </div>
          </footer>
        </>
      ) : (
        <p className={styles.status} role="status">{status}</p>
      )}
    </dialog>
  );
}
