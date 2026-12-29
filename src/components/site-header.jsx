import Image from "next/image";
import MobileMenu from "./mobile-menu";
import styles from "./hero.module.css";

const links = [
  { href: "#home", label: "خانه" },
  { href: "#about", label: "درباره ما" },
  { href: "#care", label: "خدمات" },
  { href: "#gallery", label: "گالری کلینیک" },
  { href: "#contact", label: "ارتباط با ما" },
];

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="#home" aria-label="کلینیک دکتر کرد، صفحه اصلی">
        <Image src="/images/logo.png" alt="Dr. Kord Dental Clinic" width={985} height={298} unoptimized loading="eager" />
      </a>
      <nav className={styles.navigation} aria-label="منوی اصلی">
        {links.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <div className={styles.headerActions}>
        <MobileMenu links={[...links, { href: "#doctors", label: "دندانپزشکان" }]} />
        <label className={styles.panControl}>
          <input type="checkbox" aria-label="توقف حرکت پس‌زمینه" />
          <svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true">
            <path d="M7 5v10M13 5v10" />
            <path d="m7 5 8 5-8 5Z" />
          </svg>
        </label>
      </div>
    </header>
  );
}
