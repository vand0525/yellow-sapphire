import { Image } from '../Image/Image';
import type { Booking } from '../../lib/booking';
import styles from './BookingDesktop.module.css';

type BookingDesktopProps = {
  content: Booking;
  close: () => void;
};

export function BookingDesktop({ content, close }: BookingDesktopProps) {
  return (
    <div className={styles.root}>
      <button type="button" onClick={close}>
        Close
      </button>

      {content.steps.map((step) => (
        <article key={step._key}>
          <Image src={step.imageUrl} alt="" />
          <h2>{step.title}</h2>
          <p>{step.description}</p>
        </article>
      ))}

      <section>
        <h2>{content.closingTitle}</h2>
        <p>{content.closingDescription}</p>
        {content.closingNote ? <p>{content.closingNote}</p> : null}
      </section>
    </div>
  );
}
