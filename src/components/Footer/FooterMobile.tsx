import { useBooking } from "../../providers/BookingProvider";
import { Button } from "../Button/Button";
import { Logo } from "../Logo/Logo";
import styles from "./FooterMobile.module.css";

export function FooterMobile() {
  const { openBooking } = useBooking();

  return (
    <footer>
      <section className={styles["footer-booking-section"]}>
        <div className={`page-container ${styles["footer-booking-row"]}`}>
          <div className={styles["footer-booking-copy"]}>
            <h2 className={styles["footer-booking-title"]}>
              Let's Discuss Your Next Steps.
            </h2>
            <p className={styles["footer-booking-description"]}>
              Choose a time that works for you through Google Workspace and
              receive an automatic calendar invitation.
            </p>
          </div>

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
