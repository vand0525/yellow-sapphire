import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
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

const HIDE_AFTER_PX = 56;
const SHOW_AFTER_PX = 40;

export function HeaderMobile() {
  const { openBooking } = useBooking();
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const persistHeader = pathname === "/";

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
    setIsHeaderHidden(false);
  }, [pathname]);

  useEffect(() => {
    if (persistHeader) return;

    let previousScroll = window.scrollY;
    let accumulated = 0;

    function handleScroll() {
      const currentScroll = window.scrollY;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const headerHeight = headerRef.current?.offsetHeight ?? 0;

      if (currentScroll < 0 || currentScroll > maxScroll) {
        previousScroll = Math.min(Math.max(currentScroll, 0), maxScroll);
        accumulated = 0;
        return;
      }

      if (currentScroll <= headerHeight) {
        setIsHeaderHidden(false);
        accumulated = 0;
        previousScroll = currentScroll;
        return;
      }

      const delta = currentScroll - previousScroll;
      previousScroll = currentScroll;
      if (delta === 0) return;

      if ((delta > 0 && accumulated < 0) || (delta < 0 && accumulated > 0)) {
        accumulated = 0;
      }
      accumulated += delta;

      if (accumulated >= HIDE_AFTER_PX) {
        setIsHeaderHidden(true);
        accumulated = 0;
      } else if (accumulated <= -SHOW_AFTER_PX) {
        setIsHeaderHidden(false);
        accumulated = 0;
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [persistHeader]);

  const headerClassName =
    isHeaderHidden && !isOpen && !persistHeader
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
