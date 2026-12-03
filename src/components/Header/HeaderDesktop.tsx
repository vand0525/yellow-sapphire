import { NavLink } from "react-router-dom";
import { useBooking } from "../../providers/BookingProvider";
import { Logo } from "../../components/Logo/Logo";
import { FULL_SCREEN_QUERY, useMediaQuery } from "../../hooks/useMediaQuery";
import styles from "./HeaderDesktop.module.css";
import { Button } from "../Button/Button";

type NavigationItemProps = {
  to: string;
  label: string;
  size: string;
};

function NavigationItem({ to, label, size }: NavigationItemProps) {
  return (
    <NavLink
      className={`${size} ${styles["nav-item"]}`}
      to={to}
    >
      <span>{label}</span>
    </NavLink>
  );
}

export function HeaderDesktop() {
  const { openBooking } = useBooking();
  const isFullScreen = useMediaQuery(FULL_SCREEN_QUERY);

  return (
    <header className={styles["header-container"]}>
      <nav
        className={`page-container ${styles["nav-bar"]}`}
        aria-label="Main navigation"
      >
        {isFullScreen ? (
          <Logo variant="headerDesktop" />
        ) : (
          <Logo variant="iconOnly" />
        )}

        <div className={`${styles["nav-links"]} ${isFullScreen && styles["nav-links-full-screen"]}`}>
          {[
            { to: "/", label: "Home" },
            { to: "/about", label: "About" },
            { to: "/services", label: "Services" },
            { to: "/testimonials", label: "Testimonials" },
          ].map((item) => (
            <NavigationItem
              key={item.label}
              to={item.to}
              label={item.label}
              size={
                isFullScreen
                  ? styles["nav-item-size-lg"]
                  : styles["nav-item-size-md"]
              }
            />
          ))}
        </div>

        <Button
          variant="primary"
          size="md"
          action={openBooking}
          label="Book a meeting"
          icon="send"
        />
      </nav>
    </header>
  );
}
