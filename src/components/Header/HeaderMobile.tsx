import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { useBooking } from "../../providers/BookingProvider";
import { Logo } from "../../components/Logo/Logo";
import { IconButton } from "../IconButton/IconButton";
import styles from "./HeaderMobile.module.css";
import { Button } from "../Button/Button";

const navigationItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/testimonials", label: "Testimonials" },
];

type NavigationItemProps = {
  to: string;
  label: string;
  onClick: () => void;
};

function NavigationItem({ to, label, onClick }: NavigationItemProps) {
  return (
    <NavLink
      className={styles["nav-item"]}
      to={to}
      onClick={onClick}
    >
      <span>{label}</span>
    </NavLink>
  );
}

export function HeaderMobile() {
  const { openBooking } = useBooking();
  const [isOpen, setIsOpen] = useState(false);
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  function toggleMenu() {
    setIsOpen((open) => !open);
  }

  function closeMenu() {
    setIsOpen(false);
  }

  function openBookingFromMenu() {
    headerRef.current?.querySelector('button')?.focus();
    setIsHeaderHidden(false);
    closeMenu();
    openBooking();
  }

  useEffect(() => {
    let previousScroll = window.scrollY;

    function handleScroll() {
      const currentScroll = window.scrollY;
      const headerHeight = headerRef.current?.offsetHeight ?? 0;

      if (currentScroll <= headerHeight) {
        setIsHeaderHidden(false);
      } else if (currentScroll !== previousScroll) {
        setIsHeaderHidden(currentScroll > previousScroll);
      }

      previousScroll = currentScroll;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headerClassName =
    isHeaderHidden && !isOpen
      ? `${styles["header-container"]} ${styles["header-hidden"]}`
      : styles["header-container"];

  const menuClassName = isOpen
    ? `${styles["nav-menu"]} ${styles["nav-menu-open"]}`
    : styles["nav-menu"];

  return (
    <>
      <header ref={headerRef} className={`page-container ${headerClassName}`}>
        <Logo variant="headerMobile" />

        <IconButton
          icon="menu"
          expandedIcon="close"
          action={toggleMenu}
          label={isOpen ? "Close menu" : "Open menu"}
          expanded={isOpen}
        />
      </header>

      <div
        className={
          isOpen
            ? `${styles["menu-overlay"]} ${styles["menu-overlay-open"]}`
            : styles["menu-overlay"]
        }
        onClick={closeMenu}
        aria-hidden="true"
      />

      <nav
        className={menuClassName}
        aria-label="Main navigation"
        inert={!isOpen}
        data-mobile-nav-open={isOpen ? '' : undefined}
      >
        <div className={styles["nav-links"]}>
          {navigationItems.map(({ to, label }) => (
            <NavigationItem
              key={to}
              to={to}
              label={label}
              onClick={closeMenu}
            />
          ))}
        </div>

        <Button
          variant="primary"
          size="md"
          action={openBookingFromMenu}
          label="Book a Meeting"
          icon="send"
          fullWidth
        />
      </nav>
    </>
  );
}
