import { useBooking } from "../../providers/BookingProvider";
import { useContent } from "../../providers/ContentProvider";
import { Button } from "../Button/Button";
import { Logo } from "../Logo/Logo";
import styles from "./FooterMobile.module.css";

export function FooterMobile() {
  const { openBooking } = useBooking();
  const { site } = useContent();
  const headline = site.footerHeadline?.trim();
  const introduction = site.footerIntroduction?.trim();

  return (
    <footer>
      <section className={styles["footer-booking-section"]}>
        <div className={`page-container ${styles["footer-booking-row"]}`}>
          {(headline || introduction) && (
            <div className={styles["footer-booking-copy"]}>
              {headline && (
                <h2 className={styles["footer-booking-title"]}>{headline}</h2>
              )}
              {introduction && (
                <p className={styles["footer-booking-description"]}>{introduction}</p>
              )}
            </div>
          )}

          <Button
            variant="primary"
            size="md"
            action={openBooking}
            label="Book a meeting"
            icon="send"
            fullWidth
          />
        </div>
      </section>

      <section className={styles["footer-copyright-section"]}>
        <div className={`page-container ${styles["footer-copyright-row"]}`}>
          <Logo variant="footerDesktop" />
          <p className={styles["footer-copyright"]}>
            © {new Date().getFullYear()} Yellow Sapphire. All rights reserved.
          </p>
        </div>
      </section>
    </footer>
  );
}
