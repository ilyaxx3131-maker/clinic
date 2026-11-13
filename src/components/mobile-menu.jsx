"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./hero.module.css";

export default function MobileMenu({ links }) {
  const [open, setOpen] = useState(false);
  const container = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (event.type === "keydown" && event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      } else if (event.type === "pointerdown" && !container.current?.contains(event.target)) {
        setOpen(false);
      }
    }
    function closeOnDesktop(event) {
      if (event.matches) setOpen(false);
    }
    const desktop = window.matchMedia("(min-width: 1001px)");
    desktop.addEventListener("change", closeOnDesktop);
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", dismiss);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", dismiss);
    };
  }, [open]);

  return (
    <div className={styles.mobileMenu} ref={container} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <button className={styles.menuToggle} ref={trigger} type="button" aria-label={open ? "بستن منو" : "باز کردن منو"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
        <span className={open ? styles.menuOpen : undefined} aria-hidden="true"><i /><i /></span>
      </button>
      <nav className={styles.mobileNavigation} id="mobile-navigation" aria-label="منوی موبایل" hidden={!open}>
        {links.map(({ href, label }) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
    </div>
  );
}
